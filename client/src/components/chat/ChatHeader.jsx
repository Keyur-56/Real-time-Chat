import { Box, Typography, styled } from "@mui/material";
import { Search, MoreVert } from "@mui/icons-material";
import { useContext } from "react";
import { AccountContext } from "../../context/AccountProvider";

const Header = styled(Box)`
    height: 60px;
    min-height: 60px;
    background-color: #ededed;
    padding: 0 16px;
    display: flex;
    align-items: center;
    box-sizing: border-box;
`;

const Image = styled('img')({
    height: 40,
    width: 40,
    objectFit: 'cover',
    borderRadius: '50%'
});

const UserInfo = styled(Box)`
    margin-left: 12px;
`;

const Name = styled(Typography)`
    font-size: 16px;
`;

const Status = styled(Typography)`
    font-size: 12px;
    color: rgba(0, 0, 0, 0.6);
`;

const RightContainer = styled(Box)`
    margin-left: auto;

    & > svg {
        padding: 8px;
        font-size: 24px;
        color: #54656f;
        cursor: pointer;
    }
`;

const ChatHeader = ({ person }) => {

    const { activeUsers } = useContext(AccountContext);

    const isOnline = activeUsers?.find(
        user => user.sub === person.sub
    );

    return (
        <Header>
            <Image src={person.picture} alt="profile" />

            <UserInfo>
                <Name>{person.name}</Name>
                <Status>
                    {isOnline ? "Online" : "Offline"}
                </Status>
            </UserInfo>

            <RightContainer>
                <Search />
                <MoreVert />
            </RightContainer>
        </Header>
    );
};

export default ChatHeader;