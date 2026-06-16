import { Dialog, Box, styled } from "@mui/material";
import { useContext } from "react";

import { AccountContext } from "../../context/AccountProvider";

import Menu from "./menu/Menu";
import EmptyChat from "./EmptyChat";
import ChatBox from "./ChatBox";

const Component = styled(Box)`
  display: flex;
  height: 100%;
`;

const LeftCompo = styled(Box)`
  min-width: 430px;
  height: 100%;
`;

const RightCompo = styled(Box)`
  width: 73%;
  height: 100%;
  display: flex;
  flex-direction: column;
  border-left: 1px solid rgba(0, 0, 0, 0.15);
`;

const DiaSty = styled(Dialog)`
  & .MuiDialog-paper {
    height: 95vh;
    width: 95vw;
    max-width: 100%;
    max-height: 100%;
    margin: 0;
    box-shadow: none;
    overflow: hidden;
  }
`;

const ChatDialog = () => {

  const { person } = useContext(AccountContext);

  return (
    <DiaSty open={true} maxWidth={false}>
      <Component>
        <LeftCompo>
          <Menu />
        </LeftCompo>

        <RightCompo>
          {
            Object.keys(person).length
              ? <ChatBox />
              : <EmptyChat />
          }
        </RightCompo>
      </Component>
    </DiaSty>
  );
};

export default ChatDialog;