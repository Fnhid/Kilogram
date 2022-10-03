import { React, useEffect } from "react";
import logo from "../logo.svg";
import styled from "styled-components";
import { Navigate, useNavigate } from "react-router-dom";
import useStore from "../../store";
import { Auth } from "../../firebase";
import { Door, NewFeed } from "../icons";

const HeaderImg = styled.img.attrs({
  src: `${logo}`,
})`
  width: 57px;
  height: 37px;
  margin: 10px 10% 10px 25%;
  cursor: pointer;
`;

const StyledHeader = styled.header`
  background: #ffffff;
  width: 120%;
  height: 7%;
  border: 1px solid #dfdfdf;
  display: flex;
  flex-direction: row;
  position: fixed;
  align-items: center;
  top: -5px;
  left: -5px;
`;
const IconDiv = styled.div`
  width: 24px;
  height: 24px;
  margin-left: 1%;
  cursor: pointer;
`;

const StyledInput = styled.input.attrs((props) => ({}))`
  width: 10%;
  height: 60%;

  background: #fafafa;
  border: 1px solid #ececec;
  border-radius: 5px;
  margin-right: 5%;
  ::placeholder {
    color: #aaacb0;
  }
`;

const ProfileImg = styled.img.attrs((props) => ({
  src: props.photoURL,
}))`
  height: 30px;
  width: 30px;
  border: 1px solid #dfdfdf;
  border-radius: 50%;
  cursor: pointer;
`;

export default function NavBar() {
  const { setIsNewFeedVisible, isNewFeedVisible, photoURL } = useStore();
  const navigate = useNavigate();
  const toProfile = () => navigate("/profile");
  async function handleLogOut() {
    try {
      await Auth.signOut();
      setIsLoggedIn(false);
    } catch (error) {
      console.log(error.message);
    }
  }
  return (
    <StyledHeader>
      <HeaderImg />
      <StyledInput placeholder="검색" />
      <IconDiv>
        <ProfileImg photoURL={photoURL} onClick={toProfile} />
      </IconDiv>
      <IconDiv>
        <NewFeed
          onClick={() => {
            setIsNewFeedVisible(true);
          }}
        ></NewFeed>
      </IconDiv>
      <IconDiv>
        <Door onClick={handleLogOut}>로그아웃</Door>
      </IconDiv>
    </StyledHeader>
  );
}
