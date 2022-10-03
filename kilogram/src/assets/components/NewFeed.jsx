import {React, useEffect} from 'react';
import useStore from "../../store";
import styled from "styled-components";
import defaultFeedImgSrc from "../img/default_image.png";

const Bodyblackout = styled.div`
  width: 110%;
  height: 110%;
  top: -10px;
  left: -10px;
  position: fixed;
  z-index: 1010;
  background-color: rgba(0,0,0,0.65);
  overflow: hidden;
`;
const Write = styled.div`
  width: 1050px;
  height: 753px;
  max-width: 1195px;
  min-width: 688px;
  min-height: 391px;
  max-height: 898px;
  background-color: #ffffff;
  border: 1px solid #ececec;
  border-radius: 5px;
  z-index: 1011;
  margin-top: 5%;
`;
const HeaderDiv = styled.div`
  width: 100%;
  height: 5%;
  border: 1px solid #ececec;
  border-radius: 5px 5px 0px 0px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
`;
const ContentDiv = styled.div`
  width: 100%;
  height: 95%;
  border: 1px solid #ececec;
  border-radius: 0px 0px 5px 5px;
  display: flex;
  flex-direction: row;
  
`; 
const StyledImg = styled.img.attrs({
  src: `${defaultFeedImgSrc}`,
})`
  height: 100%;
  aspect-ratio: 1/1;
  cursor: pointer;
`;

const TextZoneDiv = styled.div`
  height: 100%;
  aspect-ratio: 46/100;
  display: flex;
  flex-direction: column;
`
const TextAreaDiv = styled.textarea.attrs((props) => ({
  placeholder: props.placeholder,
}))`
  width: 100%;
  height: 90%;
  resize: none;
`
const SubmitButton = styled.div`
  width: 100%;
  height: 10%;
  background: #0095F6;
  cursor: pointer;
`

function disableScroll(){
    document.body.style.overflow = "hidden";
  }
function enableScroll(){
    document.body.style.overflow = "unset";
}

export default function NewFeed() {
    useEffect(() => {
        disableScroll();
        return () => enableScroll();
    }, []);

    const {
        setIsNewFeedVisible,
        isNewFeedVisible
    } = useStore();
    console.log(isNewFeedVisible);

    return (
        <>
        <Bodyblackout onClick={() => {setIsNewFeedVisible(false);}}/>
        <Write>
          <HeaderDiv>
            새 게시물 만들기
          </HeaderDiv>
          <ContentDiv>
            <StyledImg>
            </StyledImg>
            <TextZoneDiv>
              <TextAreaDiv placeholder="문구 입력...">
              </TextAreaDiv>
              <SubmitButton>
                공유하기
              </SubmitButton>
            </TextZoneDiv>
          </ContentDiv>
        </Write>
        </>
    )
}