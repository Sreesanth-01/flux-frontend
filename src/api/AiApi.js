import api from "./axios";

export const  sendMessage = async(message, history) =>{
    const response = await api.post("/ai/chat",{"message":message, "history":history});

    return response.data;
} 