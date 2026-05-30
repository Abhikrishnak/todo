import { useState} from "react";
export const Counter = ()=> {
    const [count,setCount]=useState(0);
     
    const handleIncrement =() =>{
          setCount(count + 1);
    }
    
    const handleDecrement =() =>{
          setCount(count - 1);
    }  
    
    return (
        <div>
           <h2>{count}</h2>
           <button onClick={handleIncrement}>increment</button>
           <button onClick={handleDecrement}>decrement</button>
        </div>
    );
};