import React, { useState } from 'react'
import { sendMessage } from '../../api/AiApi';

const AiChatBot = () => {

    const [message,setMessage] = useState("");
    const [messages,setMessages] = useState([]);
    const [loading,setLoading] = useState(false);
    const [error,setError] = useState("");

    const handleSend = async() =>{
        if(!message.trim() || loading) 
            return; 
        const userMessage = message.trim();
        console.log("Message: ",userMessage);

        const updatedMessage = [
            ...messages,
            {
                role:"user",
                content: userMessage
            }
        ];

        setMessages(updatedMessage);

        const history = messages.map((msg)=>({
            role : msg.role,
            content: msg.content
        }));

        setMessage("");
        setError("");
        setLoading(true);

        try{
            const result = await sendMessage(userMessage,history);

            setMessages(prev =>[...prev,{role:"model",content:result.reply}]);

        }
        catch(err){
            setError("Unable to get an AI response. Please try again.");
        }
        finally{
            setLoading(false);
        }
    }
  return (
    <div className='w-full max-w-6xl mx-auto px-4 py-8 text-[#CCC9DC] min-h-screen'>
      <h2 className='text-2xl font-bold mb-4'>FLUX AI Assistant</h2>
      <div className='border border-[#283845] rounded-2xl p-4 min-h-[480px] mb-4 space-y-5 bg-[#09141C]'>
        {messages.map((msg,index)=>(
            <div key={index} className={`flex items-end gap-2 ${msg.role ==="user" ? "justify-end" : "justify-start"}`}>
                <div 
                    className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-6 break-words ${msg.role==="user" ? 
                        "bg-[#5B8DEF] text-white rounded-br-sm" :
                        "bg-[#172a38] text-[#CCC9DC] border border-[#283845] rounded-bl-sm"
                }`}>{msg.content}</div>
            </div>
        ))}
        {loading && (
            <p className='text-gray-500'>AI is thinking...</p>
        )}
        {error && (
            <p className='text-red-500'>{error}</p>
        )}
      </div>

      <div className='flex gap-2'>
        <input type='text' value={message} onChange={e=>setMessage(e.target.value)} placeholder='Ask Something...' className='border rounded-lg p-3 flex-1' />
        <button onClick={handleSend} disabled={loading || !message.trim()} className='bg-blue-600 text-white px-5 rounded-lg disabled:opacity-50 hover:bg-blue-700 cursor-pointer' >Send </button>
      </div>
    </div>
  )
}

export default AiChatBot
