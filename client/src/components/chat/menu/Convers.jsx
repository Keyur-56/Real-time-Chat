import { Box, Typography, styled } from "@mui/material";
import { useContext } from "react";
import { AccountContext } from "../../../context/AccountProvider";
import { setConvers } from "../../../service/api";

const Component = styled(Box)`
    display: flex;
    height: 45px;
    padding: 13px 0;
    cursor: pointer;
    `

const Image = styled('img')({
    width: 45,
    height: 45,
    borderRadius: '50%',
    padding: '0 14px',
    objectFit: 'cover'
})

const Convers = ({user}) => {

    const {setPerson, account} = useContext(AccountContext);

    const getUser = async () => {
        setPerson(user)
        await setConvers({senderId: account.sub, receiverId: user.sub});
    }

    return (
        <Component onClick={() => getUser()}>
            <Box>
                <Image src={user.picture} alt="Profile"/>
            </Box>
            <Box>
                <Box>
                    <Typography>{user.name}</Typography>
                </Box>
            </Box>
        </Component>
    )
}
export default Convers;