import React, { useReducer } from 'react'

const UseReducerSelf = () => {
    const initialState="#000000";
    const reducer = (state,action) =>{
        switch(action){
            case "red" : return state="#ff0000";
            case "green" : return state="#00ff00";
            case "blue" : return state="#0000ff";
        }
    }
    const [state,dispatch]=useReducer(reducer,initialState);
  return (
    <div>
        <h2 style={{color:color}}>Use reducer Example</h2>
        <button className='btn btn-primary' onClick={()=>dispatch("red")}>Red</button>
        <button className='btn btn-primary' onClick={()=>dispatch("green")}>Green</button>
        <button className='btn btn-primary' onClick={()=>dispatch("blue")}>Blue</button>
    </div>
  )
}

export default UseReducerSelf