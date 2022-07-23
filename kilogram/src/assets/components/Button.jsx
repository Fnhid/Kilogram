import React from "react";
import styled from "styled-components";

const StyledButton = styled.button`
  width: 267px;
  height: 32px;

  background: #1c7ed6;
  border-radius: 5px;
  border: none;
  color: white;

  &:hover {
    background: #339af0;
  }

  &:active {
    background: #a5d8ff;
  }
`;

function Button({ children, ...rest }) {
  return <StyledButton {...rest}>{children}</StyledButton>;
}
export default Button;
