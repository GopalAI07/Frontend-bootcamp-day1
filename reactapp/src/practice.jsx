// import StartApp from "./starting";
// import Button from "./button";
// import styled from "styled-components";
import Card from "./card"
import Input from "./input";

// const Button = styled.button`
//   background-color: #007bff;
//   color: white;
//   padding: 10px 20px;
//   border: none;
//   border-radius: 5px;
//   cursor: pointer;

//   &:hover {
//     background-color: #0056b3;
//   }
// `;

// const Card = styled.div`
//   background: white;
//   border-radius: 8px;
//   padding: 20px;
//   box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
// `;


function App() {


  return (
    <>
      {/* <StartApp /> */}
      {/* <Card>
        <h2>Hello</h2>
        {/* <Button>Click Me</Button> */}
      {/* </Card>
      <Button variant="primary">Save</Button>
      <Button variant="secondary">Cancel</Button>
      <Button variant="danger">Delete</Button> */} 
      <Card
        title="Product Name"
        description="This is a great product"
        image="/product.jpg"
        buttonText="Buy Now"
        onButtonClick={() => alert("Added to cart!")}
      />
      <Input/>
    </>
  )
}

export default App;
