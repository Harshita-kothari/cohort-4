import {MCPAdapter} from "@langchain/mcp-adapters";
import {createAgent} from "langchain";
const adapter = new MCPAdapter({
    servers: {
        // local server
        calendar: {
            command:"node",
            args:["../mcp-server/server.js"],

        },
        //remote server

        docs:{
            url:"https://docs.langchain.com/mcp",
        },
    },
    });


const tools = await adapter.listTools();

console.log("Available tools:", tools);

