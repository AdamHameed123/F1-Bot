"use client"

import PromptSuggestionButton from "./PromptSuggestionButton"

const PromptSuggestionRow = ({ onPromptClick }) => {
    const prompts = ["What is the fastest lap time in F1 history?", "Who has won the most World Championships?", "What is the difference between a sprint race and a feature race?"]

    return (
        <div className="prompt-suggestion-row">
            {prompts.map((prompt, index) => <PromptSuggestionButton key={`suggestion-${index}`} text={prompt} onClick={ () => onPromptClick(prompt)}/>)}

        </div>

    )
}

export default PromptSuggestionRow