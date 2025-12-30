import { useState } from "react";

function Course(props){
        let [explore,setExplore]=useState(false);
        function exploration(){
            setExplore(true);
        }
        return(
        props.name && <div className = "course">
            <img src={props.image} alt=""/>
            <h2>{props.name}</h2><br/>
            <p>{props.content}</p><br/>
            <p>{explore ? "Already Explored" : "Wanna Explore "}</p><br/>
            <button onClick={exploration}>Explore</button>
            <button onClick={()=>props.delete(props.name)}>Delete Course</button>
        </div>
    );
}
export default Course