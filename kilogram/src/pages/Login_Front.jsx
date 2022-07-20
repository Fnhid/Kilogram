import React from "react";
import styled from "styled-components";
import PhoneFrameSrc from "../assets/img/phone_frame.png";
import PhoneSrc1 from "../assets/img/phone1.png";
import PhoneSrc2 from "../assets/img/phone2.png";
import logo from "../assets/logo.svg";

const StyledDiv0 = styled.div`
  height: 1080px;
  width: 1920px;
  display: flex;
  align-items: center;
  flex-direction: column;
`
const StyledDiv1 = styled.div`
  height: 1080px;
  width: 867px;
  margin-left: 30%;
  margin-right: 30%;
  display: flex;
  align-items: center;
  flex-direction: row;

`
const StyledDiv2 = styled.div`
  display: relative;
  height: 100%;
  width: 50%;
  
  
`
const StyledDiv3 = styled.div`
  height: 100%;
  width: 50%;
  display: flex;
  align-items: center;
  flex-direction: column;
`
const StyledDiv4 = styled.div`
  height: 45%;
  width: 90%;
  display: flex
  margin-bottom: 5%;
  margin-top: 25%;
  background: #FFFFFF;
  border: 1px solid #F2F2F2;
  display: flex;
  align-items: center;
  flex-direction: column;
`
const StyledDiv5 = styled.div`
  height: 
`


const PhoneFrame = styled.img.attrs({
  src: `${PhoneFrameSrc}`,
})`
  display: absolute;
  top: 25%;
  left: 5%;
  right: 0%;
  bottom: 20%;
  z-index: 1;
`;

const Phone1 = styled.img.attrs({
  src: `${PhoneSrc1}`,
})`
  display: absolute;
  top: 50%;
  left: 7%;
  right: 0%;
  bottom: 15%;
  z-index: 2;
`;

const HeaderImg = styled.img.attrs({
  src: `${logo}`,
})`
  width: 114px;
  height: 73px;
  margin-top: 26px;
`;


export default function Login_Front() {
  return( 
    <StyledDiv0>
      <StyledDiv1>
        <StyledDiv2>
          <PhoneFrame />
          <Phone1 />
        </StyledDiv2>
        <StyledDiv3>
          <StyledDiv4>
            <HeaderImg />
          </StyledDiv4>
        </StyledDiv3>
      </StyledDiv1>
    </StyledDiv0>
  );
}
