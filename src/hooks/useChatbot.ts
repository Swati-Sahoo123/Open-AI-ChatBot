import { useState } from "react";
import axios from "axios";

interface Message {
    text: string;
    sender: "user" | "bot";
}
const useChatbot = () => {
    const [messages, setMessages] = useState<Message[]>([]);

    const sendMessage = async(message: string) => {
       const newMessages: Message[] = [
        ...messages, 
        { text: message, sender: "user"},
    ]; 
    setMessages(newMessages);

    try {
        const response = await axios.post(
            "https://api.openai.com/v1/chat/completions",
            {
               model: "gpt-4o-mini",
               messages: [
                {
                    role: "user",
                    content: message,
                },
               ],
            },
            {
              headers: {
                Authorization: `Bearer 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`,
                "Content-Type": "application/json",
              }, 
            }
        );
        const botMessage =response.data.choices[0].message.content;
        setMessages([...newMessages, { text: botMessage, sender: "bot"}]) 
    } catch (error) {
        console.error("Error fetching AI response: ", error);
    }
  };
  return { messages, sendMessage};
};

export default useChatbot;