function Card(props){
    return(
        <div className="cards">
            <img className="card-image" src={props.image}></img>
            <h3 style={{color:"blueviolet"}}>{props.title}</h3>
            <p>{props.info}</p>
            
        </div>
    );
}
export default Card