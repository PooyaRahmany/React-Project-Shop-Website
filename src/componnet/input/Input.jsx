import styled from "./Input.module.css";
import { useState } from "react";
function Input(props) {

 
  return (
    <div className={styled.inputWrapper}>
      <label htmlFor="" className={styled.label}>
        {props.label}
      </label>
      <input
        type={props.type}
        className={styled.input}
        name={props.name}
        onChange={props.function}
      />
    </div>
  );
}
export default Input;
