import { PDFParse} from "pdf-parse"
import fs from 'fs/promises'
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters"
import { CohereEmbeddings } from "@langchain/cohere"
import {Pinecone} from '@pinecone-database/pinecone'
import "dotenv/config"

const parser = new PDFParse({

    data: await fs.readFile("./story.pdf")
})

// extract all the text from pdf file

const text = (await parser.getText({pageJoiner: ""})).text


// split the text into chunks

const textSplitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 100,
});

const chunks = await textSplitter.splitText(text);



//initialize embeddings [ embedding model]

const embeddings = new CohereEmbeddings({
    model: "embed-v5.0-fast",
    apiKey: process.env.COHERE_API_KEY,
    
})

// embed the chunks of text into vectors
const vectors = await embeddings.embedDocuments(chunks)

//initialize pinecone client

const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });

const index = pc.Index({
    name:"cohort-rag",
    host:"https://cohort-rag-v1e4j04.svc.aped-4627-b74a.pinecone.io"
})

await index.documents.upsert({
    documents: vectors.map((vector, index) => ({
        _id: `chunk-${index}`,
        content: chunks[index],
        embedding: vector,
    })),
})



