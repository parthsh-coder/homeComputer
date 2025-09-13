import "./Student.css";
function Student(props){

return(
    <div className="Student">
    <h2>NAME:{props.name}</h2>
    <h2>AGE:{props.age}</h2>
    <h2>isStudent:{props.isStudent? "yes": "no"}</h2>
    <h2>Gender:{props.gender}</h2>
    </div>
);

}

export default Student;