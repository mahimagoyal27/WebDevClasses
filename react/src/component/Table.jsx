import React from "react";

const Table = (props) => {
  // here param store the value comes from the path parameter
  // there are two types of paraeter present query parameter and URL parameter
  // we are using path parameter
  let { num } = props;

  if (isNaN(num)) {
    return <h2 style={{height: "80vh"}}>Please enter a valid number.</h2>;
  }

  return (
    <div style={{height: "80vh"}}>
      <h3>Table of {num}</h3>
      {Array.from({ length: 10 }, (_, index) => (
        <li key={index + 1}>
          {`${num} x ${index + 1} = ${num * (index + 1)}`}
        </li>
      ))}
    </div>
  );
};

export default Table;