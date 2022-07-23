import styled from "styled-components";
import logo from "./logo.svg";
const StyledDiv0 = styled.div`
  align-items: center;
  flex-direction: column;
  display: flex;
  /*   justify-content: center; */
`;

const StyledDiv1 = styled.div`
  width: 372px;
  height: 417px;
  display: flex;
  /* justify-content: center; */
  align-items: center;
  flex-direction: column;
  border: 1px solid #f2f2f2;
  background-color: white;
  margin-top: 92px;
`;

const StyledDiv2 = styled.div`
  margin-top: 34px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
`;

const StyledDiv3 = styled.div`
  margin-top: 84px;
  width: 372px;
  height: 61px;
  background-color: white;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StyledDiv4 = styled.div`
  margin-bottom: 30px;
`;

const HeaderImg = styled.img.attrs({
  src: `${logo}`,
})`
  width: 114px;
  height: 73px;
  margin-top: 26px;
`;
