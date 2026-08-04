import { useState } from "react";
import Home from "./Home";
function Test()
{
    const [flag,setFlag]=useState(false)
    function ShowData()
    {
        setFlag(!flag)
    }
    return(
        <div>
            <button onClick={()=>ShowData()}>Submit</button>
           {
            flag===true?<Home />:""
           } 
            
        </div>
    )
}
export default Test;