import React from "react";
import Button from "../assets/components/Button";
import Feed from "../assets/components/Feed";
import styled from "styled-components";
import useStore from "../store"
import Input from "../assets/components/Input";
import NavBar from "../assets/components/NavBar";
import NewFeed from "../assets/components/NewFeed";

const RootDiv = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #fafafa;
  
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
  const {
    setIsNewFeedVisible,
    isNewFeedVisible
  } = useStore();
  return (
    
    <RootDiv>
      {
    isNewFeedVisible && 
    <NewFeed>

    </NewFeed>
    }
      <NavBar>
      </NavBar>
      <FeedsDiv>
        <Feed>

        </Feed>
        <Feed>

        </Feed>
      </FeedsDiv>
      
    </RootDiv>

  );
}
