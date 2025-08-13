import axios from "axios";

const instance = axios.create({
    baseURL: "https://your-api-base-url.com",
    timeout: 10000,
});

export default instance;
