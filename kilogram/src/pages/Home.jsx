import React from "react";
import Button from "../assets/components/Button";

import Feed from "../assets/components/Feed"
import styled from "styled-components";

import Input from "../assets/components/Input";
import NavBar from "../assets/components/NavBar";


const RootDiv = styled.div`
  //height: 1900px;
  //width: 1920px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #fafafa;
  min-height: 483px;
`;



const FeedsDiv = styled.div`
  margin-top: 100px;
  width: 495px;
  height: 6000px;
  border: 1px solid #000000;
  display: flex;
  flex-direction: column;
  align-items: center;
`


export default function Home() {

  return (
    <RootDiv>
      <NavBar>
      </NavBar>
      <FeedsDiv>
        <Feed>

        </Feed>
      </FeedsDiv>
      
    </RootDiv>
      
    
  );
}
