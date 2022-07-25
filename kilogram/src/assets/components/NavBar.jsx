import logo from "../logo.svg";
import styled from "styled-components";

const HeaderImg = styled.img.attrs({
  src: `${logo}`,
})`
  width: 57px;
  height: 37px;
  margin: 10px 15% 10px 25%;
`;

const StyledHeader = styled.header`
  background: #ffffff;
  width: 120%;
  height: 7%;
  border: 1px solid #dfdfdf;
  display: flex;
  flex-direction: row;
  position: fixed;
  align-items: center;
  top: -5px;
  left: -5px;
`;


const StyledInput = styled.input.attrs((props) => ({
  
}))`
  width: 10%;
  height: 60%;

  background: #fafafa;
  border: 1px solid #ececec;
  border-radius: 5px;

  margin-left: 5%;

  ::placeholder {
    color: #aaacb0;
  }
`;

export default function NavBar() {
    return (
        <StyledHeader>
            <HeaderImg />
            <StyledInput placeholder="검색" />
        </StyledHeader>
    )
}