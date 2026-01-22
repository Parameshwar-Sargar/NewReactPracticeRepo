import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { useState } from 'react';

function Task3() {

const [Name , SetName] = useState("");
const [Email , SetEmail]= useState("");

const [PrintName , SetPrintName] = useState("");
const [PrintEmail , SetPrintEmail]= useState("");


const handelChangeName = (e)=>{
    SetName(e.target.value);
}

const handelChangeEmail =(e)=>{
    SetEmail(e.target.value);
}

const HandelSubmit = (e)=>{
    e.preventDefault();
    SetPrintName(Name);
    SetPrintEmail(Email);
    
}

const handelChangeClear = ()=>{
    SetPrintName(" ");
    SetPrintEmail(" "); 
    SetName(" ");
    SetEmail(" "); 
}



    
  return (
    <>
        <h1>Task 3</h1>
    <Form onSubmit={HandelSubmit}>

<Form.Group as={Row} className="mb-3" controlId="formPlaintextPassword">
        <Form.Label column sm="2">
          Name
        </Form.Label>
        <Col sm="10">
          <input type="text" placeholder="Enter Name Here" value={Name}  onChange={handelChangeName}/>
        </Col>
      </Form.Group> 



      <Form.Group as={Row} className="mb-3" controlId="formPlaintextEmail">
        <Form.Label column sm="2">
          Email
        </Form.Label>
        <Col sm="10">
          <input type="email" placeholder='Enter mail here'  required value={Email} onChange={handelChangeEmail}/>
        </Col>
      </Form.Group>

      
      <Form.Group as={Row} className="mb-3" controlId="formPlaintextEmail">
        <Form.Label column sm="2">
     
        </Form.Label>
        <Col sm="1">
          <input type="submit"   />
        </Col>

        <Col sm="1">
          <input type="button"  value="clear" onClick={handelChangeClear} />
        </Col>
      </Form.Group>
    </Form>

<p>This is Name {PrintName}</p>
<p>This is Email {PrintEmail}</p>


    </>
  );
}

export default Task3;