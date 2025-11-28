import React, { useCallback, useState } from 'react'
import Title from './Title'
import MyButton from './MyButton';

const UseCallBackInfo = () => {
    console.log("Inside CallBack...");
    const [color,setColor]=useState("#000000");
    const [size,setSize]=useState("30px");

    const changeColor = useCallback(() =>{
        let color = "#"+Math.floor(Math.random() * 167772).toString(16);
        setColor(color);
    },[color]);

    const changeSize = useCallback(() =>{
        let size = Math.floor(Math.random()*60)+30+"px";
        setSize(size);
    },[size]);
  return (
    <div style={{height:"80vh"}}>
        <Title>Sending Data From UseCallBack Example</Title>
        <h3 style={{color:color, fontSize: size}}>Welcome to Callback Hook1</h3>
        <div>
            <MyButton myClick={changeColor}>Chnage Color</MyButton>
            <MyButton myClick={changeSize}>Change Size</MyButton>
        </div>
    </div>
  )
}

export default UseCallBackInfo