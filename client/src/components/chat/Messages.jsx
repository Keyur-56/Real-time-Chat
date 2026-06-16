import { Box, styled } from "@mui/material";
import { useContext, useState, useEffect, useRef } from "react";
import { AccountContext } from "../../context/AccountProvider";
import { getMessage, newMessage } from "../../service/api";
import chatBg from "../../image/chatbg.jpeg";
import Footer from "./Footer";
import Message from "./Message";

const Wrapper = styled(Box)`
  background-image: url(${chatBg});
  background-size: 50%;
  background-position: center;

  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const Component = styled(Box)`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
`;

const Container = styled(Box)`
  padding: 1px 20px;
`;

const Messages = ({ person, conversation }) => {

  const [value, setValue] = useState("");
  const [messages, setMessages] = useState([]);
  const [newMessageFlag, setNewMessageFlag] = useState(false);
  const [incomingMess, setIncomingMess] = useState(null);

  const scrollRef = useRef();

  const { account, socket } = useContext(AccountContext);

  // Receive realtime messages
  useEffect(() => {

    if (!socket?.current) return;

    socket.current.on("getMessage", (data) => {

      setIncomingMess({
        ...data,
        createdAt: Date.now()
      });

    });

    return () => {
      socket.current.off("getMessage");
    };

  }, [socket]);

  // Fetch messages
  useEffect(() => {

    const getMessageDetails = async () => {

      if (!conversation?._id) return;

      const data = await getMessage(conversation._id);

      if (data) {
        setMessages(data);
      }
    };

    getMessageDetails();

  }, [conversation?._id, newMessageFlag]);

  // Add incoming socket message
  useEffect(() => {

    if (
      incomingMess &&
      conversation?.members?.includes(incomingMess.senderId)
    ) {

      setMessages(prev => [...prev, incomingMess]);
    }

  }, [incomingMess, conversation]);

  // Auto scroll
  useEffect(() => {

    scrollRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end"
    });

  }, [messages]);

  // Send message
  const sendText = async (e) => {

    const code = e.keyCode || e.which;

    if (code === 13 && value.trim()) {

      const message = {
        senderId: account.sub,
        receiverId: person.sub,
        conversationId: conversation._id,
        type: "text",
        text: value
      };

      // Socket message
      if (socket?.current) {
        socket.current.emit("sendMessage", message);
      }

      // Save to DB
      await newMessage(message);

      setValue("");
      setNewMessageFlag(prev => !prev);
    }
  };

  return (
    <Wrapper>

      <Component>

        {messages?.map((message) => (

          <Container key={message._id}>
            <Message message={message} />
          </Container>

        ))}

        <Box ref={scrollRef}></Box>

      </Component>

      <Footer
        sendText={sendText}
        setValue={setValue}
        value={value}
      />

    </Wrapper>
  );
};

export default Messages;