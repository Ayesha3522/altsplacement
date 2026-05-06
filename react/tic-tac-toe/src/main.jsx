import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { useState } from 'react'

//const myElement = <h1>Hello</h1>
const myElement = <h1>React is {5 + 5} times better with JSX</h1>
createRoot(document.getElementById('root')).render(myElement)
/*
const myElement = (
  <ul>
    <li>Apples</li>
    <li>Bananas</li>
    <li>Cherries</li>
  </ul>
);
*/
/*
const myElement = (
  <div>
    <h1>I am a header.</h1>
    <h1>I am a paragraph too.</h1>
  </div>
);
*/
//const myElement = <input type='text'></input>
//const myElement = <h1 className='myclass'>Hello World!</h1>;
//createRoot(document.getElementById('root')).render(myElement)
//Function components
//<> </> is equivalent to <dib=v< </div>
//<> </> fragment tag
/*
function Car(){
  return(
    <>
    <h2>My Car</h2>
    <p>It is a Ford Mustang.</p>
    </>
  );
}
createRoot(document.getElementById('root')).render(<Car/>)
*/
/*
function formatName(user){
  return user.firstName+' '+user.lastName
}
const user = {
  firstName : 'Senthil',
  lastName : 'Subramanyan'
};
const myElement = <h1>Hello, {formatName(user)}!</h1>;
createRoot(document.getElementById('root')).render(myElement)
*/
/*
const x =5;
let text = "GoodBye";
if (x<10) {
  text ="Hello";
}
const myElement = <h1>{text}</h1>
createRoot(document.getElementById('root')).render(myElement)
*/
/*
function FavoriteColor(){
  const [color,setColor] = useState("blue");
  return <h1>My favorite color is {color}!</h1>
}
createRoot(document.getElementById('root')).render(<FavoriteColor/>)
*/
/*
function FavoriteColor(){
  const [color,setColor] = useState("red");
  return (
  <>
  <h1>My favorite color is {color}!</h1>
  <button type='button' onClick={()=> setColor("blue")}>Blue</button>
  <button type='button' onClick={()=> setColor("red")}>Red</button>
  <button type='button' onClick={()=> setColor("pink")}>Pink</button>
  <button type='button' onClick={()=> setColor("green")}>Green</button>
  </>
  )
}
createRoot(document.getElementById('root')).render(<FavoriteColor/>)
*/
/*
function MyCar(){
  const [brand,setBrand] = useState("Ford");
  const [model,setModel] = useState("Mustang");
  const [year,setYear] = useState("1964");
  const [color,setColor] = useState("red");
  return(
    <>
    <h1>My {brand}</h1>
    <p>It is a {color} from {year}.</p>
    </>
  )
}
createRoot(document.getElementById('root')).render(<MyCar/>);
*/
/*
function MyCar(){
  const [car,setCar] = useState({
    brand: "Ford",
    model: "Mustang",
    year: "1964",
    color: "red"
  });
  return(
    <>
    <h1>My {car.brand}</h1>
    <p>It is a {car.color} {car.model} from {car.year}.</p>
    </>
  )
}
createRoot(document.getElementById('root')).render(<MyCar/>)
*/
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)