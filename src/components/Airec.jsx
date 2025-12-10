// import React from 'react'
import ReactMarkdown from 'react-markdown'
// import ReactDom from 'react-dom'

export default function Airec(props){

    return(
        <section className='suggested-recipe'>
        <ReactMarkdown>{props.recipe}</ReactMarkdown>
        </section>
    )
}