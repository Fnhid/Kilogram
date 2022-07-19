import React from "react";
import styled from "styled-components";

const StyledButton = styled.button`
  width: 267px;
  height: 32px;
  top: 444px;

  background: #0095f6;
  border-radius: 5px;
  border: none;
  color: white;
`;

function Button({children, ...rest}){
  return <StyledButton {...rest}>{children}</StyledButton>
}
export default Button;
