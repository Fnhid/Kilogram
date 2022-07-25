import React from "react";
import Button from "../assets/components/Button";
import useStore from "../store";
import { Auth } from "../firebase";
import Feed from "../assets/components/Feed";
import styled from "styled-components";
import logo from "../assets/logo.svg";
import Input from "../assets/components/Input.jsx";

const HeaderImg = styled.img.attrs({
  src: `${logo}`,
})`
  width: 57px;
  height: 37px;
  margin: 10px 15% 10px 25%;
`;

const RootDiv = styled.div`
  //height: 1900px;
  //width: 1920px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #fafafa;
  min-height: 483px;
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

const StyledInput = styled.input.attrs((props) => ({
  placeholder: props.placeholder,
}))`
  width: 10%;
  height: 60%;

  background: #fafafa;
  border: 1px solid #ececec;
  border-radius: 5px;

  margin-left: 5%;

  ::placeholder {
    color: #aaacb0;
  }
`;

const FeedsDiv = styled.div`
  margin-top: 100px;
  width: 495px;
  height: 6000px;
  border: 1px solid #000000;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export default function Home() {
  const {
    displayName,
    uid,
    isLoggedIn,
    setDisplayName,
    setUid,
    setIsLoggedIn,
  } = useStore();
  async function handleLogOut() {
    try {
      await Auth.signOut();
      setIsLoggedIn(false);
      location.reload();
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <RootDiv>
      <StyledHeader>
        <HeaderImg />
        <StyledInput placeholder="검색" />
      </StyledHeader>
      <FeedsDiv>
        <Feed></Feed>
      </FeedsDiv>
      <Button onClick={handleLogOut}>로그아웃</Button>
    </RootDiv>
  );
}
