import { useEffect, useState } from "react";

function List(){

const [user , Setuser] = useState([]);


useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/users")
    .then((Response)=>Response.json())
    .then((data)=>{Setuser(data)})
    .catch((error)=>console.log(error))
},[]);




    return(

<>
      <h2>User List</h2>

      <ul>
        {user.map((usr)=>(
            <li key={usr.id}>{usr.name} - {usr.email}</li> 
        ))}
      </ul>
    </>
    );

}

export default List;