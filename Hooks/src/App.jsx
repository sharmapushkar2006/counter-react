import { useState } from 'react'


function App() {
  let [counter,setcount]=useState(15);

  const addValue=()=>{
    setcount(counter+1);
  }
  const removeValue=()=>{
    if(!counter<1){
      setcount(counter-1);
    }
    
  }
  return (
    <>
     <h3>Counter React</h3>
     <h1>Count : {counter}</h1>
     <button onClick={addValue}>Increment</button>
     <button onClick={removeValue}>Decrement</button>
    </>
  );
}

export default App
