import axios from "axios";

const apiClient = axios.create({
    baseURL:"http://something/",
    headers:{
        "Content-Type":'application/json'
    }
})