import React, { useState } from 'react'
import Red from './Red';

export const ColorContext = React.createContext(); 

const Color = () => {
    const [rcolor,setColor] = useState("red","Green"); 

  return (
    <div>
        <h1>Color</h1>
        <ColorContext.Provider value={rcolor}>
            <Red/>
        </ColorContext.Provider>
    </div>
  )
}

export default Color