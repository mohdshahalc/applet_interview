import React from 'react'

const Calculator = () => {
      const [num1, setNum1] = React.useState();
      const [num2, setNum2] = React.useState();
      const [result, setResult] = React.useState(0);      
  return (
    <div> 
        <br />
         <label htmlFor="num1">Number 1: </label>
        <input type="number" value={num1} onChange={(e) => setNum1(Number(e.target.value))} />  <br /><br />
        <label htmlFor="num2">Number 2: </label>
        <input type="number" value={num2} onChange={(e) => setNum2(Number(e.target.value))} />  <br /> <br />
        <button onClick={() => setResult(num1 + num2)}>Add </button>
        <button onClick={() => setResult(num1 - num2)}>Subtract</button>
        <button onClick={() => setResult(num1 * num2)}>Multiply</button>
        <button onClick={() => setResult(num1 / num2)}>Divide</button> <br />
        <h3>Result: {result}</h3> 

      
    </div>
  )
}

export default Calculator
