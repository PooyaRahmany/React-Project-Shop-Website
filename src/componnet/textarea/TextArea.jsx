

import styled from "./TextArea.module.css"


function TextArea (props) {
    return (
        <div className={styled.TextAreaWrapper}>
            <label htmlFor="text" className={styled.label}>{props.label}</label>
            <textarea name={props.name} onChange={props.function} id="text"></textarea>
        </div>
    )
}

export default TextArea;