function List (){

let fruits=["Apple","Mango","Banana","Strawberry","Melon"];

let fruit=fruits.map((F)=>(<li>{F}</li>));

 return(
    <>
    <ol>{fruit}</ol>
    </>
 );
}

export default List;