import React from 'react';
import AppStoreSrc from "./img/appstore.png";
import PlayStoreSrc from "./img/playstore.png";
import styled from "styled-components";

const StyledAppStore = styled.img.attrs({
  src: `${AppStoreSrc}`, 
})`
  margin-top: 26px;
  margin-right: 10px;
`

const StyledPlayStore = styled.img.attrs({
  src: `${PlayStoreSrc}`,
})`
  margin-top: 26px;
  margin-right: 10px;
`

const AppStore = () => {
  return <StyledAppStore onClick={() => window.location = 'https://apps.apple.com/kr/app/instagram/id389801252'} />
}

const PlayStore = () => {
  return <StyledPlayStore onClick={() => window.location = 'https://play.google.com/store/apps/details?id=com.instagram.android'} />
}

export {
  AppStore, PlayStore
}