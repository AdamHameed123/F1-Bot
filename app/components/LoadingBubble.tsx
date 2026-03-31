"use client"

const LoadingBubble = () => {
    return (
        <div className="loading-bubble">
            <span>AI is thinking</span>
            <div className="loading-dots">
                <div className="loading-dot"></div>
                <div className="loading-dot"></div>
                <div className="loading-dot"></div>
            </div>
        </div>
    )
}

export default LoadingBubble