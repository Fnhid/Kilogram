import React, { useState } from "react";
import styled from "styled-components";
import PhoneFrameSrc from "../assets/img/phone_frame.png";
import PhoneSrc1 from "../assets/img/phone1.png";
import PhoneSrc2 from "../assets/img/phone2.png";
import AppStoreSrc from "../assets/img/appstore.png";
import PlayStoreSrc from "../assets/img/playstore.png";
import logo from "../assets/logo.svg";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { Auth } from "../../firebase";
import { async } from "@firebase/util";
import { useNavigate } from "react-router-dom";

const StyledArt = styled.article`
  height: 1030px;
  width: 1920px;
  display: flex;
  margin: 95px auto 0 auto;
  align-items: center;
  flex-direction: row;
  flex-grow: 1;
  justify-content: center;
  max-width: 935px;
  width: 100%;
`;

const RootDiv = styled.div`
  // height: 1080px;
  // width: 1920px;
  display: flex;
  flex-direction: column;
  background: #fafafa;
`;

const StyledMain = styled.main`
  height: 70%;
  width: 100%;
`;

const StyledFooter = styled.footer`
  height: 2%;
  width: 100%;
  display: flex;
  flex-direction: row;
  margin-top: 50px;
  justify-content: center;
`;

const StyledDiv0 = styled.div`
  position: relative;
  height: 635px;
  width: 465px;
  top: -20%;
  @media screen and (max-width: 850px) {
    display: none;
  }
`;
const StyledDiv1 = styled.div`
  height: 80%;
  width: 50%;
  display: flex;
  align-items: center;
  flex-direction: column;
`;
const StyledDiv2 = styled.div`
  @media screen and (max-width: 850px) {
    height: 100%;
    width: 90%;
  }
  height: 40%;
  width: 70%;
  display: flex;
  margin: -10% 10px 5% 0px;
  background: #ffffff;
  border: 1px solid #dbdbdb;
  border-radius: 1px;
  align-items: center;
  flex-direction: column;

  display: flex;
`;
const StyledDiv3 = styled.div`
  display: flex;
  flex-direction: row;
`;
const StyledDiv4 = styled.div`
  margin-top: 5%;
  margin-bottom: 1%;
  display: flex;
  flex-direction: row;
  align-items: center;
  height: 10px;
  width: 100%;
`;

const LineDivLeft = styled.div`
  height: 1px;
  width: 100px;
  background: #dbdbdb;
  margin-left: 1%;
  margin-right: 5%;
`;
const LineDivRight = styled.div`
  height: 1px;
  width: 100px;
  background: #dbdbdb;
  margin-left: 5%;
  margin-right: 1%;
`;

const PhoneFrame = styled.img.attrs({
  src: `${PhoneFrameSrc}`,
})`
  position: absolute;
  top: 5%;
  left: 5%;
  right: 0%;
  bottom: 20%;
`;

const Phone1 = styled.img.attrs({
  src: `${PhoneSrc1}`,
})`
  position: absolute;
  top: 58px;
  left: 182px;
  bottom: 15px;
`;

const HeaderImg = styled.img.attrs({
  src: `${logo}`,
})`
  width: 20%;
  height: 12%;
  margin-top: 26px;
`;

const AppStore = styled.img.attrs({
  src: `${AppStoreSrc}`,
})`
  margin-top: 26px;
  margin-right: 10px;
`;

const PlayStore = styled.img.attrs({
  src: `${PlayStoreSrc}`,
})`
  margin-top: 26px;
  margin-left: 10px;
`;

const InputContainer = styled.div`
  margin-top: 33px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
`;

const Input = styled.input.attrs((props) => ({
  placeholder: props.placeholder,
}))`
  width: 268px;
  height: 36px;

  background: #fafafa;
  border: 1px solid #ececec;
  border-radius: 5px;

  margin-bottom: 9px;

  ::placeholder {
    color: #aaacb0;
  }
`;

const ButtonsContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
`;

const Button = styled.button`
  width: 267px;
  height: 32px;

  background: #0095f6;
  border-radius: 5px;
  border: none;
  color: white;

  margin-top: 15px;
`;

export default function Login_Front() {
  const [exception, setException] = "";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState({});
  /*   onAuthStateChanged(Auth, (currentUser) => {
    setUser(currentUser);
  }); */

  const login = async () => {
    try {
      const user = await signInWithEmailAndPassword(Auth, email, password);
      console.log(user);
    } catch (error) {
      console.log(error.message);
      setException(error.message);
    }
  };

  const navigate = useNavigate();
  const toRegister = () => navigate("/register");

  return (
    <RootDiv>
      <StyledMain>
        <StyledArt>
          <StyledDiv0>
            <PhoneFrame />
            <Phone1 />
          </StyledDiv0>
          <StyledDiv1>
            <StyledDiv2>
              <HeaderImg />
              <InputContainer>
                <Input
                  name="email"
                  type="text"
                  placeholder="전화번호, 사용자 이름 또는 이메일"
                  onChange={(e) => {
                    setEmail(e.target.value);
                  }}
                  value={email}
                />
                <Input
                  name="passwd"
                  type="password"
                  placeholder="비밀번호"
                  onChange={(e) => {
                    setPassword(e.target.value);
                  }}
                  value={password}
                />
              </InputContainer>
              <ButtonsContainer>
                <Button name="LogIn" onClick={login}>
                  로그인
                </Button>
                <StyledDiv4>
                  <LineDivLeft></LineDivLeft>
                  <p>또는</p>
                  <LineDivRight></LineDivRight>
                </StyledDiv4>
                <Button name="Register" onClick={toRegister}>
                  회원가입
                </Button>
              </ButtonsContainer>
            </StyledDiv2>

            <p style={{ margin: "1px" }}>앱을 다운로드하세요.</p>
            <StyledDiv3>
              <AppStore />
              <PlayStore />
            </StyledDiv3>
          </StyledDiv1>
          {exception}
        </StyledArt>
      </StyledMain>
      <StyledFooter>
        <p>2022 Kilogram from fnhid clonecoding</p>
      </StyledFooter>
    </RootDiv>
  );
}
