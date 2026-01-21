import { useState } from "react";


function Task2(){

    const [text ,settext]=useState("");

    const [DisplayText , SetDisplayText]=useState("");

    const handelchange = (e)=>{
        settext(e.target.value);

    }

    const handleSubmit =(e)=>{
        e.preventDefault();
        SetDisplayText(text);

    }




    return(
<>
        <h1>Task 2</h1>
        <h2>Click Button data Print in Paragras</h2>

        <form onSubmit={handleSubmit}>
            <input type="text"  placeholder="Enter Text Here "  onChange={handelchange}/>
            <button type="submit"  > Submitt</button>
   <button type="submit"  > Submitt</button>
            <p>{DisplayText}</p>
        </form>
</>

    )
}

export default Task2;