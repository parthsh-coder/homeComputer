function Sample({value,setValue}){

    return(
        <input placeholder="enter Something" value={value} onChange={setValue}></input>

    );

}

export default Sample;