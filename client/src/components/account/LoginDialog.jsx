import { useContext } from "react";

import { Dialog, Box, Typography, List, ListItem, styled } from "@mui/material";

import { AccountContext } from "../../context/AccountProvider";

import { addUser } from "../../service/api";

import { GoogleLogin } from "@react-oauth/google";

import { jwtDecode } from "jwt-decode";

const DiaSty = styled(Dialog)`
  & .MuiDialog-paper {
    height: 95%;
    width: 60%;
    max-width: 100%;
    max-height: 100%
    box-shadow: none;
    outline: none;
  }
`;

const Container = styled(Box)`
  padding: 50px;
`;

const LoginDialog = () => {
  const { setAccount } = useContext(AccountContext);

  const onLoginSuccess = async (res) => {
    const decode = jwtDecode(res.credential);
    setAccount(decode);
    await addUser(decode);
  };

  const onLoginError = (res) => {
    console.log("Login Failed", res);
  };

  return (
    <DiaSty open={true}>
      <Box>
        <Container>
          <Typography>To use RoomApp on your Computer:</Typography>
          <List>
            <ListItem>1. Open RoomApp on your phone</ListItem>
            <ListItem>2. Tap menu settings and select Linked devices</ListItem>
            <ListItem>
              3. Put your phone to this screen to capture the code
            </ListItem>
          </List>
        </Container>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            width: "100%",
          }}
        >
          <Box sx={{ width: "200px" }}>
            <GoogleLogin onSuccess={onLoginSuccess} onError={onLoginError} />
          </Box>
        </Box>
      </Box>
    </DiaSty>
  );
};

export default LoginDialog;
