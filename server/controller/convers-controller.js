import Conversation from "../model/Conversation.js";

export const newConvers = async (request, response) => {
    try {
        const senderId = request.body.senderId;
        const receiverId = request.body.receiverId;

        const exist = await Conversation.findOne({members: {$all: [senderId, receiverId]}});

        if(exist){
            return response.status(200).json('Convo exist!');
        }

        const newConversation = new Conversation({
            members: [senderId, receiverId]
         })

        await newConversation.save();
         return response.status(200).json('convo saved')
    } catch (error) {
         return response.status(500).json(error.message)
    }
}

export const getConvers = async (request, response) => {
    try {
        const senderId = request.body.senderId;
        const receiverId = request.body.receiverId;

        let conversation = await Conversation.findOne({ members: {$all: [senderId, receiverId] }})
        return response.status(200).json(conversation);

    } catch (error) {
         return response.status(500).json(error.message)
    }
}

