function Component({title,price,features}){
    return (
        <div>
            <h2>{title}</h2>
            <h2>{price}</h2>
            <h3>{features.map((feature)=>(<li>{feature}</li>)) }</h3>
        </div>
    );
}
export default Component;