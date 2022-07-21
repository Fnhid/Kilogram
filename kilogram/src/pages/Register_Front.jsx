import {
  Auth,
  createUserWithEmailAndPassword,
  database,
} from "../../firebase.js";
import { async } from "@firebase/util";
import { collection, addDoc } from "firebase/firestore";
import React, { useState } from "react";
import styled from "styled-components";
import logo from "../assets/logo.svg";

import { useNavigate } from "react-router-dom";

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

const Button = styled.button`
  width: 267px;
  height: 32px;

  background: #0095f6;
  border-radius: 5px;
  border: none;
  color: white;

  margin-top: 23px;
`;

const Input = styled.input.attrs((props) => ({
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

const HeaderImg = styled.img.attrs({
  src: `${logo}`,
})`
  width: 114px;
  height: 73px;
  margin-top: 26px;
`;

/* async function writeUserData(username, name, email) {
  try {
    const docRef = await addDoc(collection(database, "users"), {
      username: username,
      name: name,
      email: email,
    });
    console.log(docRef.id);
  } catch (error) {
    console.log(error.message);
    setException(error.message);
  } */

/* const db = getDatabase();
  set(ref(db, "users/" + username), {
    username: username,
    email: email,
    name: name,
  }); 
} */

function Register_Front() {
  const [email, setEmail] = useState("");
  const [password, setpassword] = useState("");
  const [exception, setException] = useState(" ");
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");

  const register = async () => {
    try {
      setException(" ");
      const user = await createUserWithEmailAndPassword(Auth, email, password);
      const docRef = await addDoc(collection(database, "users"), {
        username: username,
        name: name,
        email: email,
      });
      console.log(user);
      console.log(docRef.id);
    } catch (error) {
      /* console.log(error.message); */
      setException(error.message);
    }
  };

  const navigate = useNavigate();
  const toLogin = () => navigate("/login");

  /*   const onSubmit = () => {
    register();
    writeUserData(username, name, email);
  }; */
  return (
    <StyledDiv0>
      <StyledDiv1>
        <HeaderImg />
        <StyledDiv2>
          <Input
            name="email"
            type="text"
            placeholder="휴대전화 또는 이메일 주소"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            value={email}
          />
          <Input
            name="name"
            type="text"
            placeholder="성명"
            onChange={(e) => {
              setName(e.target.value);
            }}
            value={name}
          />
          <Input
            name="username"
            type="text"
            placeholder="사용자 이름"
            onChange={(e) => {
              setUsername(e.target.value);
            }}
            value={username}
          />
          <Input
            type="passwd"
            name="password"
            placeholder="비밀번호"
            onChange={(e) => {
              setpassword(e.target.value);
            }}
            value={password}
          />
        </StyledDiv2>
        <div>
          <Button name="Register" onClick={register}>
            회원가입
          </Button>
        </div>
      </StyledDiv1>
      <span>{exception}</span>
      <StyledDiv3>
        <p>계정이 있으신가요? </p>
        <a onClick={toLogin} style={{ marginLeft: "1rem", color: "#6291ff" }}>
          로그인
        </a>
      </StyledDiv3>
      <p style={{ margin: "20px" }}>앱을 다운로드하세요.</p>
      <p style={{ position: "absolute", bottom: "24px", color: "#ababab" }}>
        2022 Kilogram from fnhid clonecoding
      </p>
    </StyledDiv0>
  );
}

export default Register_Front;
