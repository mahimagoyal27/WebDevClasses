import React, { useContext } from 'react'
import RedGreen from './RedGreen'
import Color, { ColorContext } from './Color'

const Red = () => {
    const {rcolor} = useContext(ColorContext);
  return (
    <div >
        <h1 >Inside red {rcolor[0]}</h1>
        
        <RedGreen/>
    </div>
  )
}

export default Red