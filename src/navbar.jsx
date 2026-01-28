import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from 'react-router-dom';

function NavScrollExample() {
  return (
    <>
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand href="#">Navbar scroll</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
<Nav.Link as={Link} to="/">Home</Nav.Link>
<Nav.Link as={Link} to="/Link">Link</Nav.Link>
            <NavDropdown title="Link" id="navbarScrollingDropdown">
              <NavDropdown.Item href="#action3">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action4">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action5">
                Something else here
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#" disabled>
              Link
            </Nav.Link>
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form>
          
        </Navbar.Collapse>
        
      </Container>
    </Navbar>
    <Button variant="outline-dark" className='mx-2' as={Link} to="/Counter" >Counter</Button>
    <Button variant="dark" className='mx-2' as={Link} to="/Task2" >Task2</Button>
    <Button variant='outline-success' className='mx-2'  as={Link} to="/Task3" >Task3</Button>
    <Button variant='outline-success' className='mx-2'  as={Link} to="/Task4" >Task4</Button>
     <Button variant='outline-success' className='mx-2'  as={Link} to="/list" >List</Button>
    
    </>
  );
}

export default NavScrollExample;