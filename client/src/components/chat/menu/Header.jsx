import { useContext, useState } from "react";
import { Box, styled } from "@mui/material";
import { Chat as MessageIcon, MoreVert } from "@mui/icons-material";

import { AccountContext } from "../../../context/AccountProvider";

import HeaderMenu from "./HeaderMenu";
import InfoDrawer from "../../drawer/InfoDrawer";

const Component = styled(Box)({
  height: 44,
  background: "#ededed",
  padding: "8px 16px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
});

const IconWrapper = styled(Box)({
  display: "flex",
  gap: "20px",
  color: "#54656f",
  cursor: "pointer",
});

const Header = () => {
  const [openDrawer, setOpenDrawer] = useState(false);

  const { account } = useContext(AccountContext);

  const toggleDrawer = () => {
    setOpenDrawer(true);
  }

  return (
    <>
      <Component>
        <img
          src={account.picture}
          alt="profile"
          onClick={() => toggleDrawer()}
          height={40}
          width={40}
          style={{ borderRadius: "50%" }}
        />

        <IconWrapper>
          <MessageIcon />
          <HeaderMenu setOpenDrawer={setOpenDrawer}/>
        </IconWrapper>
      </Component>
      <InfoDrawer open={openDrawer} setOpen={setOpenDrawer} />
    </>
  );
};

export default Header;
