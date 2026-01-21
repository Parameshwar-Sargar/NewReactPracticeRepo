import { useState } from 'react';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';

function TextAreaComponent() {

    const [text , settext]=useState("");

    const handelchange=(e)=>{
        settext(e.target.value);
    }



  return (
    <>
      <Row>
       
        <Col>
          <Form.Control size="lg" type="text" placeholder="Large text" onKeyUp={handelchange} />
        </Col>

        
      </Row>

      <p>{text}</p>
      <button type="button" className="btn btn-primary ms-4 mu-4" >Submit</button>


      <br />
      
     
    </>
  );
}

export default TextAreaComponent;