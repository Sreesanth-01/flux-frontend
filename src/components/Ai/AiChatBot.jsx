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
      <div className='border rounded-lg p-4 min-h-120 mb-4 space-y-3'>
        {messages.map((msg,index)=>(
            <div key={index} className={msg.role =="user" ? "text-right " : "text-left"}>
                <span className='inline-block p-3 rounded-lg bg-gray-100 text-gray-900'>{msg.text}</span>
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
        <button onClick={handleSend} disabled={loading || !message.trim()} className='bg-blue-600 text-white px-5 rounded-lg disabled:opacity-50' >Send </button>
      </div>
    </div>
  )
}

export default AiChatBot
