import './Card.css'
import React from "react"

const Card = (props) => {
    props.OnDataHandler("Data passed from Card")
    return(
        <h1>{props.data}</h1>
    )
}

export default Card
