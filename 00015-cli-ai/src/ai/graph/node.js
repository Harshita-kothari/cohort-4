import { ChatGroq } from "@langchain/groq"
import { ToolMessage } from "langchain"
import { getApiKey } from "../../utils/file.utils.js"
import { upsertFiles, readFiles, listFiles } from "../tools/files.tool.js"
import * as fileTools from "../tools/files.tool.js"
import rl from "../../utils/readline.js"
import { performance } from "node:perf_hooks"



/**
 * Handles the LLM node logic for the state graph.
 * @param {Object} state - The current state of the graph.
 * @returns {Promise<Object>} - The updated state after processing.
 */


export async function LLMNode(state, config) {

    const model = new ChatGroq({
        model: "openai/gpt-oss-120b",
        apiKey: (await getApiKey()).apiKey,
    })

    const modelWithTool = model.bindTools([ upsertFiles, readFiles, listFiles ])

    const startedAt = performance.now()
    const stream = await modelWithTool.stream(state.messages)



    let aiMessage = null
    for await (const chunk of stream) {
        process.stdout.write(chunk.text)
        if(!aiMessage) aiMessage = chunk
        else aiMessage = aiMessage.concat(chunk)
    }

    process.stdout.write("\n")

    const usage = aiMessage?.usage_metadata
    if (usage) {
        process.stdout.write(
            `[Usage]: ${usage.input_tokens} input, ${usage.output_tokens} output, ${usage.total_tokens} total tokens\n`
        )
    } else {
        process.stdout.write("[Usage]: Token usage unavailable\n")
    }
    process.stdout.write(`[Timing]: ${((performance.now() - startedAt) / 1000).toFixed(2)}s\n`)


    return {
        messages: [
            ...state.messages,
            aiMessage
        ]
    }
}

/**
 * Execute tool calls returned by the AI node and attach each result to its call.
 * @param {Object} state - The current state of the graph.
 * @returns {Promise<Object>} - The updated state after handling tool calls.
 */
export async function ToolNode(state, config) {
    const lastMessage = state.messages[state.messages.length - 1]
    const toolResults = []

    for (const toolCall of lastMessage.tool_calls ?? []) {
        switch (toolCall.name) {
            case "upsertFiles": {
                process.stdout.write(`[Tool]: Updating/creating files ${JSON.stringify(toolCall.args.files.map(file => file.path).join(", "))}\n`)
                const userInput = await rl.question("Do you want to proceed? (yes/no): ")
                if (userInput.toLowerCase() !== "yes") {
                    process.stdout.write("Aborting file update.\n")
                    toolResults.push(new ToolMessage({
                        content: "User aborted file update/create.",
                        tool_call_id: toolCall.id
                    }))
                    break
                }

                const result = await fileTools.upsertFiles.invoke(toolCall.args)
                toolResults.push(new ToolMessage({
                    content: result,
                    tool_call_id: toolCall.id
                }))
                break
            }
            case "readFiles": {
                process.stdout.write(`[Tool]: Reading files ${JSON.stringify(toolCall.args.files.map(file => file.path).join(", "))}\n`)
                const result = await fileTools.readFiles.invoke(toolCall.args)
                toolResults.push(new ToolMessage({
                    content: result,
                    tool_call_id: toolCall.id
                }))
                break
            }
            case "listFiles": {
                process.stdout.write("[Tool]: Listing files\n")
                const result = await fileTools.listFiles.invoke(toolCall.args)
                toolResults.push(new ToolMessage({
                    content: result,
                    tool_call_id: toolCall.id
                }))
                break
            }
            default:
                process.stdout.write(`[Tool]: Unknown tool ${toolCall.name}\n`)
                toolResults.push(new ToolMessage({
                    content: `Unknown tool: ${toolCall.name}`,
                    tool_call_id: toolCall.id
                }))
        }
    }

    return {
        messages: [
            ...state.messages,
            ...toolResults
        ]
    }
}