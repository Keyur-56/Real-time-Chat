import { useContext, useEffect, useState } from "react";
import { Box } from "@mui/material";

import { AccountContext } from "../../context/AccountProvider";
import { getConvers } from "../../service/api";

import ChatHeader from "./ChatHeader";
import Messages from "./Messages";

const ChatBox = () => {

    const { person, account } = useContext(AccountContext);
    const [conversation, setConversation] = useState({});

    useEffect(() => {

        const fetchConversation = async () => {

            const data = await getConvers({
                senderId: account.sub,
                receiverId: person.sub
            });

            setConversation(data);
        };

        if (person?.sub) {
            fetchConversation();
        }

    }, [person, account]);

    return (
        <Box
            sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column"
            }}
        >
            <ChatHeader person={person} />

            <Box
                sx={{
                    flex: 1,
                    overflow: "hidden"
                }}
            >
                <Messages
                    person={person}
                    conversation={conversation}
                />
            </Box>
        </Box>
    );
};

export default ChatBox;