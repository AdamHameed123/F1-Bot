"use client"
import React from "react"
import Image from "next/image"
import f1 from "./assests/f1.png"
import Bubble from "./components/Bubble"
import PromptSuggestionRow from "./components/PromptSuggestionRow"
import LoadingBubble from "./components/LoadingBubble"


const Home = () => {
    const [messages, setMessages] = React.useState([])
    const [input, setInput] = React.useState("")
    const [isLoading, setIsLoading] = React.useState(false)
    
    const noMessages = !messages || messages.length === 0
   
    const handlePrompt = async (promptText) => {
        const userMsg = {
            id: crypto.randomUUID(),
            content: promptText,
            role: "user"
        }
        const newMessages = [...messages, userMsg]
        setMessages(newMessages)
        setIsLoading(true)
        
        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ messages: newMessages })
            })
            
            const reader = response.body.getReader()
            const decoder = new TextDecoder()
            let assistantContent = ""
            
            while (true) {
                const { done, value } = await reader.read()
                if (done) break
                assistantContent += decoder.decode(value, { stream: true })
            }
            
            const assistantMsg = {
                id: crypto.randomUUID(),
                content: assistantContent,
                role: "assistant"
            }
            setMessages([...newMessages, assistantMsg])
        } catch (error) {
            console.error('Error:', error)
        } finally {
            setIsLoading(false)
        }
    }
    
    const handleInputChange = (e) => {
        setInput(e.target.value)
    }
    
    const handleSubmit = async (e) => {
        e.preventDefault()
        if (input.trim()) {
            await handlePrompt(input)
            setInput("")
        }
    }

    return (
        <main>
            <Image src={f1} width={250} alt="F1 logo" />
            <section className={noMessages ? "" : "populated"}>
                {noMessages ? (

                        <>
                            <p className="starter-text">Ask me anything about Formula 1!
                            </p>
                            <br/>
                            <PromptSuggestionRow onPromptClick={handlePrompt}/>
                        </>
                    ) : (
                        <>
                           {messages.map((message, index) => <Bubble key={`messages/${index}`} message={message}/>)}
                            {isLoading && <LoadingBubble/>}
                        </>
                    )}
                   
            </section>

                     <form onSubmit={handleSubmit}>
                        <input className="question-box" onChange={handleInputChange} value={input} placeholder="Ask me something..." />
                    </form>

        </main>
    )
}

export default Home