import React, { useReducer } from 'react'
import Color from './Color'

const UseReducerSelf2 = () => {

    const initialState = {
        color:"#000000",
        size:"30px"
    };

    const reducer = (state,action) => {{
        const key = `${action.color}_${action.size}`;
        switch(key){
            case "red_32px": return { color : "#ff0000", size: action.size};

        }
    }};
    const [state,dispatch] = useReducer(reducer,initialState);
  return (
    <div>
        <h2 style={{color: state.color, fontSize:state.size}}>Use Reducer Example
        </h2>
    </div>
  )
}

export default UseReducerSelf2