import React from "react";
import Button from "./assets/Button";
import Input from "./assets/Input";
import styled from "styled-components";
const LoginFormContainer = styled.div`
  width: 372px;
  height: 417px;
  display: flex;
  /* justify-content: center; */
  align-items: center;
  flex-direction: column;
  border: 1px solid #f2f2f2;
`;

function Div({ children }) {
  return <LoginFormContainer>{children}</LoginFormContainer>;
}

export default function CreateUser({
  username,
  name,
  email,
  password,
  onChange,
  onCreate,
}) {
  return (
    <Div>
      <Input
        name="email"
        type="text"
        placeholder="휴대전화 또는 이메일 주소"
        onChange={onChange}
        value={email}
      />
      <Input
        name="name"
        type="text"
        placeholder="사용자 이름"
        onChange={onChange}
        value={name}
      />
      <Input
        name="username"
        type="text"
        placeholder="사용자 이름"
        onChange={onChange}
        value={username}
      />
      <Input
        type="passwd"
        name="password"
        placeholder="비밀번호"
        onChange={onChange}
        value={password}
      />

      <Button name="LogIn" onClick={onCreate}>
        로그인
      </Button>
    </Div>
  );
}
