import React, { useState } from 'react'
import Table from './Table'

const UseMemoInfo = () => {
    const [num,setNum] = useState(2)
    const [color,setColor] = useState("#000000")
    const changeColor = () => {
        let rColor = "#"+Math.floor(Math.random() * 6177772).toString(16);
    }
  return (
    <div style={{height:"80px"}}>
        <h2>Use Memo Example</h2>
        <div>
            <input type="text"  value={num} onChange={(e)=>setNum(e.target.value)}/>
            <button className='btn btn-primary' onClick={changeColor}> Change Color</button>
        </div>
        
        <div>
            <Table num = {num}/>
        </div>
    </div>
  )
}

export default UseMemoInfo