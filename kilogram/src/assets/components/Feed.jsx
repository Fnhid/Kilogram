import React from "react";
import Button from "./Button";
import styled from "styled-components";
import Input from "./Input.jsx";
import defaultProfileImgSrc from "../img/default_profile.jpg";
import defaultFeedImgSrc from "../img/default_image.png";
import {Emoji,
  Bookmark,
  Comment,
  Like,
  Share,
  More} from "../icons";

const FeedImg = styled.img.attrs({
  src: `${defaultFeedImgSrc}`,
})`
  width: 470px;
  height: 470px;

`
const ProfileImg = styled.img.attrs({
  src: `${defaultProfileImgSrc}`, 
})`
  width: 32px;
  height: 32px;
  margin-right: 385px;
`

const FeedDiv = styled.div`
  width: 470px;
  height: 723px;
  background: #ffffff;
  border: 1px solid #ececec;
  border-radius: 5px;
  margin-bottom: 7px;
`
const ProfileDiv = styled.section`
  margin-left: 15px;
  height: 56px;
  width: 470px;
  display: flex;
  flex-direction: row;
  align-items: center;
`

const IconsDiv = styled.section`
  width: 470px;
  height: 46px;
  display: flex;
  flex-direction: row;
  align-items: center;
`
const IconDiv = styled.div`
  width: 24px;
  height: 24px;
  margin-left: 10px;
`
const LikeDiv = styled.section`
  width: 470px;
  height: 18px;
  margin-left: 10px;
`
const TimeDiv = styled.section`
  width: 458px;
  height: 18px;
  margin: 0px 0px 15px 10px;
`
const ContentDiv = styled.section`
  width: 470px;
  height: 46px;
`
const CommentDiv = styled.section`
  width: 470px;
  height: 49px;
  border: 1px solid #ececec;
  border-radius : 0px 0px 5px 5px;
  display: flex;
  flex-direction: row;
  align-items: center;
`

export default function Feed() {
    return (
        <FeedDiv>
        <ProfileDiv>
          <ProfileImg>
          </ProfileImg>
          <More />
        </ProfileDiv>
        <FeedImg>
        </FeedImg>
        <IconsDiv>
          <IconDiv>
            <Like />
          </IconDiv>
          <IconDiv>
            <Comment />
          </IconDiv>
          <IconDiv>
            <Share />
          </IconDiv>
        </IconsDiv>
        <LikeDiv>
          좋아요 15개
        </LikeDiv>
        <ContentDiv>

        </ContentDiv>
        <TimeDiv>
          2일 전
        </TimeDiv>
        <CommentDiv>
          <IconDiv>
            <Emoji/>
          </IconDiv>
        </CommentDiv>
      </FeedDiv>
    )

}

