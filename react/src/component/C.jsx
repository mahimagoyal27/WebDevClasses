import React, { useContext } from 'react'

import { NameContext } from './UseContext'

const C = () => {
    const name = useContext(NameContext)
  return (
    <div>
        <h1>Component C</h1>
        <h2>Inside C Printing Value Get from UseContext {name}</h2>
    </div>
  )
}

export default C