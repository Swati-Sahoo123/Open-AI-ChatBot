import * as React from 'react';
import { LuBot, LuSendHorizontal } from "react-icons/lu";
import useChatbot from '../hooks/useChatbot';
import Markdown from 'react-markdown';
import useChatbotScroll from '../hooks/useChatbotScroll';

const ChatComponent: React.FunctionComponent = () => {
    const [input, setInput] = React.useState("");
    const { messages, sendMessage } = useChatbot();
    const ref = useChatbotScroll(messages);
    

    const handleSend = () => {
      if (input.trim()) {
        sendMessage(input);
        setInput("");        
      }
    };
  return(
    <div className="flex flex-col h-[80vh] bg-pink-300">
        <h2 className="p-4 font-semibold text-lg text-center bg-blue-200 flex text-blue-800 justify-center items-center gap-2">
        React + Open AI ChatBot <LuBot size={25} />
        </h2>

        <div ref={ref} className='flex-1 overflow-y-auto p-4 space-y-2'>
          {messages.map((msg, index) => (
            <div 
            key={index} 
            className={`p-3 rounded-lg max-w-xs ${
              msg.sender === "user" ? "bg-blue-400 text-black ml-auto" : "bg-amber-200 text-gray-800"
            }`}>

              <Markdown>{msg.text}</Markdown>

            </div>
          ))}
        </div>


        <div className="flex items-center p-4 bg-gray-50">
            <input type="text" className="flex-1 p-2 border rounded-lg focus:outline-none" placeholder='Your Message Here' 
            value={input} 
            onChange={(e) => setInput(e.target.value)}    
            />
            <button onClick={handleSend} className='p-2'>
                <LuSendHorizontal size={25} />
            </button>

        </div>

    </div>
  ) ;
};

export default ChatComponent;
