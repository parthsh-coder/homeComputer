
function UserGreeting(props){
    if(props.isLogin){
        return <h2 className="welcome">welcome {props.username}</h2>;
    }
    else{
        return <h2 className="fail">please login to continue</h2>;
    }

}

export default UserGreeting;