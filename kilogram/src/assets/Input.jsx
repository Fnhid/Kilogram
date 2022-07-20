import React, { useState } from "react";
import styled from "styled-components";

const StyledInput = styled.input.attrs((props) => ({
  placeholder: props.placeholder,
}))`
  width: 268px;
  height: 36px;

  background: #fafafa;
  border: 1px solid #ececec;
  border-radius: 5px;

  margin-bottom: 9px;

  ::placeholder {
    color: #aaacb0;
  }
`;

function Input({ children, ...rest }) {
  return <StyledInput {...rest}>{children}</StyledInput>;
}
export default Input;
