import React, { useCallback, useState } from 'react'
import MyButton from './MyButton'

const UseCallBackTask = () => {
    console.log("Inside Use Callback Task....");
    const [name,setName] = useState("Harsh Aggarwal");
    const [color,setColor] = useState("#000000");
    const [size,setSize] = useState("30px");

    const changeColor = useCallback(()=>{
        let color = "#"+Math.floor(Math.random() * 167772).toString(16);
        setColor(color);
    },[color]);
    const changeSize = useCallback(() =>{
        let size = Math.floor(Math.random() * 60) + 30+"px";
        setSize(size);
    });
  return (
    <div style={{height:"80vh"}}>
        <h2>Use Call Back Task</h2>
        <input type="text" 
            value={name}
            onChange={(e) => setName(e.target.value)}
        />
        <div style={{color:color,fontSize:size}}>Welcome to Task </div>
        <MyButton myClick={changeColor}>Change Color</MyButton>
        <MyButton myClick={changeSize}>Change Size</MyButton>
    </div>
  )
}

export default UseCallBackTask