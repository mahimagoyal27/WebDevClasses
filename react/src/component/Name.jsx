import React, { useState } from 'react'

const Name = () => {
    let [name,setName] = useState("React")
    let is = true;
    const changeName =() => {
        if(is){
            setName(()=>"Kunal")
            is=false;
        }
        else{
            setName(()=>"Daulat")
            is=true;
        }
        
        // console.log("Printing Name")
    }
  return (
    <div>
        <b>{name}</b>
        <button onClick={changeName}>Change Name</button>
    </div>
  );
}

export default Name