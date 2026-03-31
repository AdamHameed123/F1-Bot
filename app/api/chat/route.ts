import OpenAI from "openai"
import { DataAPIClient } from "@datastax/astra-db-ts"

const { ASTRA_DB_NAMESPACE, ASTRA_DB_COLLECTION, ASTRA_DB_API_ENDPOINT, ASTRA_DB_APPLICATION_TOKEN, OPENAI_API_KEY } = process.env

const openai = new OpenAI({ apiKey: OPENAI_API_KEY })
const client = new DataAPIClient(ASTRA_DB_APPLICATION_TOKEN)
const db = client.db(ASTRA_DB_API_ENDPOINT, { namespace: ASTRA_DB_NAMESPACE})

export async function POST(req: Request) {
    try {
        const { messages } = await req.json()
        const latestMessage = messages[messages.length - 1]?.content

        let docContext = ""

        const embedding = await openai.embeddings.create({
            model: "text-embedding-3-small",
            input: latestMessage,
            encoding_format: "float"
        })

        try {
           const collection =  await db.collection(ASTRA_DB_COLLECTION)
           const cursor = collection.find(null, {
            sort: {
                $vector: embedding.data[0].embedding
            },
            limit: 10
            }) 
            
           const documents =  await cursor.toArray()

           const docsMap = documents?.map(doc => doc.text)

           docContext = JSON.stringify(docsMap)


        } catch (err) {
            console.error("Error querying database:")
            docContext = ""
        }

        const template = {
            role: "system",
            content: `You are a Formula 1 assistant. Use the following retrieved documents to answer the user's question. If you don't know the answer, say you don't know. Always use all available data. ${docContext}`
        }

       const response =  await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [template, ...messages],
            stream: true
        })

        const encoder = new TextEncoder()
        const stream = new ReadableStream({
            async start(controller) {
                for await (const chunk of response) {
                    const text = chunk.choices[0]?.delta?.content || ""
                    controller.enqueue(encoder.encode(text))
                }
                controller.close()
            }
        })

        return new Response(stream, {
            headers: {'Content-Type': 'text/plain'}
        })

    } catch (err) {
        throw err
    }
}