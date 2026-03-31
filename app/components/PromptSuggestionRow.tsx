"use client"

import PromptSuggestionButton from "./PromptSuggestionButton"

const PromptSuggestionRow = ({ onPromptClick }) => {
    const prompts = ["What are the car rules of Formula 1?", "Who has won the most World Championships?", "What is the difference between a sprint race and a feature race?"]

    return (
        <div className="prompt-suggestion-row">
            {prompts.map((prompt, index) => <PromptSuggestionButton key={`suggestion-${index}`} text={prompt} onClick={ () => onPromptClick(prompt)}/>)}

        </div>

    )
}

export default PromptSuggestionRow