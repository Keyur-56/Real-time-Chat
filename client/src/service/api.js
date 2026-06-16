import axios from 'axios';

const url = 'http://localhost:8000';

export const addUser = async (data) => {
    try {
        await axios.post(`${url}/add`, data);
    } catch (error) {
        console.log("Error while addUser API", error.message);
    }
}

export const getUsers = async () => {
    try {
        let response = await axios.get(`${url}/users`);
        return response.data;
    } catch (error) {
        console.log("Error while getUser API", error.message);
    }
}

export const setConvers = async (data) => {
    try {
        await axios.post(`${url}/conversation/add`, data);
    } catch (error) {
        console.log("Error while setConvers API", error.message);
    }
}

export const getConvers = async (data) => {
    try {
        let response = await axios.post(`${url}/conversation/get`, data);
        return response.data;
    } catch (error) {
        console.log("Error while getConvers API", error.message);
    }
}

export const newMessage = async (data) => {
    try {
        let response = await axios.post(`${url}/message/add`, data);
        return response.data;
    } catch (error) {
        console.log("Error while newMessage API", error.message);
    }
}

export const getMessage = async (Id) => {
    try {
        const response = await axios.get(
            `${url}/message/get/${Id}`
        );

        return response.data;

    } catch (error) {
        console.log("Error while getMessage API", error.message);
        return [];
    }
}

