import './global.css'

export const metadata = {
  title: 'F1GPT',
  description: 'An AI assistant for Formula 1 fans or newcomers who have questions about the sport.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
