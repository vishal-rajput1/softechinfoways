import { useEffect, useState } from "react";
function Student()
{
    const[data,setData]=useState(0)
    const[count,setCount]=useState(10)
    useEffect(()=>{
        console.log("component rende use effect calledr")
    },[])
       useEffect(()=>{
        console.log("use effect for data")
    },[data])
      useEffect(()=>{
        console.log("use effect for count")
        if(count==20)
        {
            setCount(10)
        }
    },[count])
    console.log("component render")
    return(
        <div>
            <h1>Hello {data} </h1>
              <h1>new Count is {count} </h1>
            <button onClick={()=>setData(data+1)}>
                Increment Data
            </button>

            <button onClick={()=>setCount(count+1)}>
                Increment Count
            </button>
        </div>
    )
}

export default Student;