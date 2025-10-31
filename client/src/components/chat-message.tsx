import React from "react"
import ProjectDetailsView from "./ProjectDetailsView"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
}

interface ChatMessageProps {
  message: Message
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.sender === "user"

  let content: React.ReactNode

  try {
    // Try to parse JSON text
    const json = JSON.parse(message.text)
    content = <ProjectDetailsView project={json} />
  } catch {
    // Fallback if it's normal text
    content = <p className="text-sm whitespace-pre-wrap">{message.text}</p>
  }

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-2xl rounded-lg px-4 py-3 text-sm shadow ${
          isUser
            ? "bg-blue-500 text-white"
            : "bg-gray-50 text-gray-800 dark:bg-slate-800 dark:text-gray-200"
        }`}
      >
        {content}
      </div>
    </div>
  )
}
