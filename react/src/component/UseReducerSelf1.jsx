import React, { useReducer } from "react";

const UseReducerSelf1 = () => {
  const initialState = {
    color: "#000000",
    size: "40px",
  };
  const reducer = (state, action) => {
    switch (action) {
      case "red":
        return {...state, color: "#ff0000"};
      case "green":
        return {...state, color: "#00ff00"};
      case "blue":
        return {...state, color: "#0000ff"};
      case "50px":
        return { ...state, size: "50px" };
        case "reset":
            return{size: "40px",color:"#000000"}
    }
  };
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <h2 style={{ color: state.color, fontSize: state.size }}>
        Use reducer Example
      </h2>
      <button onClick={() => dispatch("red")}>
        Red
      </button>
      <button className="btn btn-primary" onClick={() => dispatch("green")}>
        Green
      </button>
      <button className="btn btn-primary" onClick={() => dispatch("blue")}>
        Blue
      </button>
      <button className="btn btn-primary" onClick={() => dispatch("50px")}>
        50Px
       </button>
       <button className="btn btn-primary" onClick={() => dispatch("reset")}>
        Reset
       </button>
    </div>
  );
};

export default UseReducerSelf1;
