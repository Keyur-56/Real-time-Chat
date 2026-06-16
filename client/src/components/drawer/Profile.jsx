import { Box, Typography, styled } from "@mui/material";
import { useContext } from "react";
import { AccountContext } from "../../context/AccountProvider";

const ImageCont = styled(Box)`
    display: flex;
    justify-content: center;
`

const BoxWrapper = styled(Box)`
    background: #ffffff;
    padding: 12px 30px 2px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    & :first-child {
        font-size: 13px;
        color: #2a9d8f;
        font-weight: 200;
    }
    & :last-child {
        margin: 14px 0;
        color: #4a4a4a;
    }
`

const Image = styled('img')({
    width: 200,
    height: 200,
    borderRadius: '50%',
    padding: '20px 0'
})

const Profile = () => {
  const { account } = useContext(AccountContext);

  return (
    <>
      <ImageCont>
        <Image
          src={account.picture}
          alt="profile"
          
        />
      </ImageCont>
      <BoxWrapper>
        <Typography>Your name</Typography>
        <Typography>{account.name}</Typography>
      </BoxWrapper>
    </>
  );
};
export default Profile;
