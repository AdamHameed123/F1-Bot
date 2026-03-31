import "./global.css"

export const metadata = {
    title: "F1GPT",
    description: "An AI assistant for Formula 1 fans or newcomers who have questions"
}

const Rootlayout = ({ children }) => {
    return (
        <html lang="en"> 
            <body>
                {children}
            </body>
        </html>
    )
}

export default Rootlayout