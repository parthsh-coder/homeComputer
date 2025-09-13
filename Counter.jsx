import { useState } from "react"
function Counter(){
    let[count,setCount]=useState(0);
    let update2=()=>{
        setCount(count+1);
    }

    return(
        <>
        <h2>Count={count}</h2>
        <button onClick={update2}>Click-Me!</button>
        </>
    );
}

export default Counter;