import { useState } from "react";

function Activity(){
    let[count,setCount]=useState(0);
    let[move,setMove]=useState({blue:0,yellow:0,green:0,red:0});
    let update2=()=>{
        move.blue="Blue updated"
        setMove({...move});
    }
    
    let update=()=>{
        setCount(count+=1);
    }

    

return( 
    <>
    <h3>Blue Count={count}</h3>
    <button style={{backgroundColor:"blue", color:"black"}} onClick={update}>+1</button>
    <h3>Yellow Count={count}</h3>
    <button style={{backgroundColor:"yellow", color:"black"}} onClick={update}>+1</button>
    <h3>Green Count={count}</h3>
    <button style={{backgroundColor:"green", color:"black"}} onClick={update}>+1</button>
    <h3>Red Count={count}</h3>
    <button style={{backgroundColor:"red", color:"black"}} onClick={update}>+1</button>
    </>
);


}


export default Activity;