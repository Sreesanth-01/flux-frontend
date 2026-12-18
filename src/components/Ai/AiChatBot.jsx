import React, { useState } from 'react'
import { sendMessage } from '../../api/AiApi';

const AiChatBot = () => {

    const [message,setMessage] = useState("");
    const [messages,setMessages] = useState([]);
    const [loading,setLoading] = useState(false);
    const [error,setError] = useState("");

    const handleSend = async() =>{
        if(message.trim() || loading) 
            return; 
        const userMessage = message.trim();

        setMessages(prev=>[...prev,{"role":"user","text":userMessage}]);

        setMessage("");
        setError("");
        setLoading(true);

        try{
            const result = await sendMessage(userMessage);

            setMessages(prev =>[...prev,{"role":"ai","text":result.reply}]);

        }
        catch(err){
            setError("Unable to get an AI response. Please try again.");
        }
        finally{
            setLoading(false);
        }
    }
  return (
    <div>
      <h2>FLUX AI Assistant</h2>
      <div>
        {messages.map((msg,index)=>(
            <div key={index} className={msg.role =="user" ? "text-right" : "text-left"}>
                <span>{msg.text}</span>
            </div>
        ))}
        {loading && (
            <p>AI is thinking...</p>
        )}
        {error && (
            <p>{error}</p>
        )}
      </div>

      <div>
        <input type='text' value={message} onChange={e=>setMessage(e.target.value)} placeholder='Ask Something...' />
        <button onClick={handleSend} disabled={loading || !message.trim()} >Send </button>
      </div>
    </div>
  )
}

export default AiChatBot
