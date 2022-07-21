import React from "react";
import styled from "styled-components";
import PhoneFrameSrc from "../assets/img/phone_frame.png";
import PhoneSrc1 from "../assets/img/phone1.png";
import PhoneSrc2 from "../assets/img/phone2.png";
import logo from "../assets/logo.svg";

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
  height: 1080px;
  width: 1920px;
  display: flex;
  flex-direction: column;
  background: #fafafa;
`;

const StyledMain = styled.main`
  height: 70%;
  width: 100%;
`;

const StyledFooter = styled.footer`
  height: 30%;
  width: 100%;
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
  height: 100%;
  width: 50%;
  display: flex;
  align-items: center;
  flex-direction: column;
`;
const StyledDiv2 = styled.div`
  height: 40%;
  width: 70%;
  display: flex
  margin: 40% 0px 5% 0px;
  background: #FFFFFF;
  border: 1px solid #DBDBDB;
  border-radius: 1px;
  align-items: center;
  flex-direction: column;

  display: flex;
  
`;
const StyledDiv3 = styled.div`
  height: ;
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
  width: 114px;
  height: 73px;
  margin-top: 26px;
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

  margin-top: 23px;
`;

export default function Login_Front() {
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
                  onChange={null}
                  value={null}
                />
                <Input
                  name="passwd"
                  type="password"
                  placeholder="비밀번호"
                  onChange={null}
                  value={null}
                />
              </InputContainer>
              <ButtonsContainer>
                <Button name="LogIn">로그인</Button>
                <Button name="Register">회원가입</Button>
              </ButtonsContainer>
            </StyledDiv2>
            <p style={{ margin: "20px" }}>앱을 다운로드하세요</p>
          </StyledDiv1>
        </StyledArt>
      </StyledMain>
      <StyledFooter></StyledFooter>
    </RootDiv>
  );
}
