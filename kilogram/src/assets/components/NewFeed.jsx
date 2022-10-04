import {React, useEffect, useRef} from 'react';
import useStore from "../../store";
import {storage} from "../../firebase"
import styled from "styled-components";
import { useCallback } from 'react';
import { ref } from "firebase/storage";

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
const StyledImgDiv = styled.div`
  height: 100%;
  aspect-ratio: 1/1;
  cursor: pointer;
  text-align: center;
`;
const StyledImg = styled.img.attrs((props) => ({
  src: props.photoUploadURL,
}))`
  max-height: 100%;
  max-width: 100%;
  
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
  const {
    setPhotoUploadFile,
    photoUploadFile,
    setPhotoUploadURL,
    photoUploadURL,
    setIsNewFeedVisible,
    isNewFeedVisible,
    preview,
    setPreview,
  } = useStore();
  useEffect(() => {
      disableScroll();
      return () => enableScroll();
  }, []);
  
  const handleUploadChange = e => {
    const {target:{files, value}} = e;
    const theFile = files[0];
    const reader = new FileReader();
    setPhotoUploadFile(value)
    reader.onloadend = (finishedEvent) => {
      const { currentTarget: {result}} = finishedEvent
      setPhotoUploadURL(result)
      console.log(setPhotoUploa)
    }
    reader.readAsDataURL(theFile);
  };

  //const uploadTask = storage.ref(`/images/${photoUploadFile.name}`).put(photoUploadFile)
  const inputFile = useRef(null)
  const onFileUpload = () => {
    inputFile.current.click();

  };
  return (
      <>
      <Bodyblackout onClick={() => {setIsNewFeedVisible(false);}}/>
      <Write>
        <HeaderDiv>
          새 게시물 만들기
        </HeaderDiv>
        <ContentDiv>
        <StyledImgDiv onClick={onFileUpload} >
        <StyledImg photoUploadURL={photoUploadURL}></StyledImg>
        </StyledImgDiv>
          <TextZoneDiv>
            <TextAreaDiv placeholder="문구 입력...">
            </TextAreaDiv>
            <SubmitButton onClick={() => {console.log("HI");}}>
              공유하기
            </SubmitButton>
          </TextZoneDiv>
        </ContentDiv>
      </Write>
      <input type='file' id='file' ref={inputFile} onChange={handleUploadChange} accept="image/gif, image/jpeg, image/png" style={{display: 'none'}}/>
      </>
      
  )
}