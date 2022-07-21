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
`

const RootDiv = styled.div`
  height: 1080px;
  width: 1920px;
  display: flex;
  flex-direction: column;
  background: #FAFAFA;
`


const StyledMain = styled.main`
  height: 70%;
  width: 100%;
`

const StyledFooter = styled.footer`
  height: 30%;
  width: 100%;
`

const StyledDiv0 = styled.div`
  position: relative;
  height: 635px;
  width: 465px;
  top: -20%;
  @media screen and (max-width: 850px) {
    display: none;
  }
`
const StyledDiv1 = styled.div`
  height: 50%;
  width: 38%;
  display: flex;
  align-items: center;
  flex-direction: column;
  border: 1px solid #D8D8D8;
  border-radius: 1px;
  background: #FFFFFF;
  margin: 0% 0px 50% 20px;
  
`
const StyledDiv2 = styled.div`
  height: 
`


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
  top:58px;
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


export default function Login_Front() {
  return( 
    <RootDiv>
      <StyledMain>
        <StyledArt>
            <StyledDiv0>
              <PhoneFrame />
              <Phone1 />
            </StyledDiv0>
            <StyledDiv1>
              <HeaderImg />       
            </StyledDiv1>
        </StyledArt>
      </StyledMain>
      <StyledFooter>

      </StyledFooter>
    </RootDiv>
  );
}
