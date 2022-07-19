import React from "react";
import styled from "styled-components";

const StyledInput = styled.input.attrs({
  placeholder: "hello"
})
`
  width: 268px;
  height: 36px;
  top: 240px;

  background: #fafafa;
  border: 1px solid #ececec;
  border-radius: 5px;

  margin-bottom: 10px;

  ::placeholder {
    color: black;
  }
`;

export default function Input({ children }) {
  return <StyledInput>{children}</StyledInput>;
}
