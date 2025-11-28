import React, { useState } from 'react'
import A from './A'

//This is used becuase now we can use the namecontext in any file
export const NameContext = React.createContext();

const UseContext = () => {
    const [name,setName] = useState(`react JS`);
    const [numbers,setNumber] = useState([10,12,13,14,15]);
  return (
    <div>
        <h1>UseContext</h1>
        {/* In this i have to send the value  */}
        <NameContext.Provider value={name}>
            
        </NameContext.Provider>
        {/* This is one of the way to send the name from this file to c file.But in this i have to catch the probs in every sub file like in A then in B and then finally in C. But using this will increase the chance of error and increase the work because i have to catch in every file */}
        <A name={name}/>
    </div>
    
  )
}

export default UseContext