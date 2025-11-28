import React, { useEffect, useState } from "react";

const UseEffectInfo = () => {
  let [count, setCount] = useState(0);



  const onIncrement = () => {
    setCount(count++);
  };

  //It is special kind of hook. In React in which the use word is used is all are hooks. Its a call back function
  //Ek coponent ke mount hone se phele ye function execute ho jate hai one time always

  //If we put array empty then this means only one time it should be execute before mount
  useEffect(() => {
    console.log(`Empty`)
  },[])

  //This is called whenever their is change in count component of count
  useEffect(() => {
    console.log(`Counter=${count}`);
  },[count]);

  //When we did not give any component this means every time whenerver the page got refesh then this will called
  useEffect(() => {
    console.log(`Without Counter`);
    return () =>{
      console.log(`Unmount`);
    }
  });

  return (
    <div className="d-flex flec-column" style={{ height: "80vh" }}>
      <h2>Use Effect Example</h2>
      <h3>Count: {count}</h3>
      <button className="btn btn-primary" onClick={onIncrement}>
        Increment
      </button>
    </div>
  );
};

export default UseEffectInfo;
