import styled from "./button.module.css"


function Button (props) {
    return (
        <>
            <button className={styled.button} onClick={props.function}>{props.name}</button>
        </>
    )
}

export default Button ;