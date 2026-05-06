import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import image from './assets/html_logo.png'


/*
function App() {
  return (
    <div>
      <h1>Hello React👋</h1>
      <p>Welcome to my first React app!</p>
    </div>
  );
}
*/
/*
function App(){
  const name = "Senthil";
  return(
    <div className='App'>
      <h1>👋Welcome to React</h1>
      <p>Hello,{name}! This is your first React app.</p>
    </div>
  )
}
*/
/*
function App() {
  return (
    <>
      <div>
        <h1>Welcome to AI</h1>
        <p>Your AI-powered assistant</p>
      </div>

      <div>
        <button style={{ color: "blue" }}>Get Started</button>
      </div>

      <br />

      <div>
        <img src={image} width="500px" height="400px" />
      </div>
    </>
  );
}
*/
/*
function App(){
  const[count,setCount]=useState(0);
  return(
    <div style={{
       display: "flex",
       flexDirection: "column",
       justifyContent: "center",
       alignItems: "center",
       height: "100vh",
       width: "100vw",
       backgroundColor: "#69e3eeff"
    }}>
      <h1 style={{marginBottom:"10px"}}>Click counter App🧮</h1>
      <h2 style={{marginBottom:"20px"}}>Count:{count}</h2>
      <button onClick={()=>setCount(count+1)} 
      style={{
          padding:"12px 24px",
          fontSize:"18px",
          backgroundColor:"#007bff",
          color:"#fff",
          border:"none",
          borderRadius:"8px",
          cursor:"pointer"
      }}>Click Me</button>
      </div>
  );
}
*/
/*
const App = () => {
  // declaring state
  const url =
    'https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg'

  const [image, setImage] = useState(url)

  const changeAnimal = () => {
    let dogURL =
      'https://static.onecms.io/wp-content/uploads/sites/12/2015/04/dogs-pembroke-welsh-corgi-400x400.jpg'
    let catURL =
      'https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg'
    let result = image === catURL ? dogURL : catURL
    setImage(result)
  }

  return (
    <div className='App'>
      <h1>Image Changes React</h1>
      <div className='animal'>
        <img src={image} alt='animal' />
      </div>

      <button onClick={changeAnimal} class='btn btn-add'>
        Change
      </button>
    </div>
  )
}
*/
/*
function App() {
  const [color, setColor] = useState("white");

  const changeColor = () => {
    const colors = ["#ffadad", "#caffbf", "#9bf6ff", "#ffd6a5", "#bdb2ff"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setColor(randomColor);
  };

  return (
    <div
      style={{
        backgroundColor: color,
        height: "100vh",
        textAlign: "center",
        paddingTop: "100px",
        transition: "0.5s",
      }}
    >
      <h1>🎨 Color Changer App</h1>
      <button onClick={changeColor}>Change Color</button>
    </div>
  );
}
*/
/*
import React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Scatter,
  ScatterChart,
  LineChart,
  PieChart,
  Pie,
  PolarAngleAxis,
  Radar,
  RadarChart,
  PolarGrid,
  PolarRadiusAxis,
} from "recharts";
import "./App.css";

// Add some mock data

const data = [
  {
    month: 'January',
    savings: 5000,
    loss: 500
  },
  {
    month: 'February',
    savings: 8000,
    loss: 300
  },
  {
    month: 'March',
    savings: 3000,
    loss: 800
  },
  {
    month: 'April',
    savings: 6000,
    loss: 100
  },
  {
    month: 'May',
    savings: 4000,
    loss: 700
  },
  {
    month: 'June',
    savings: 9000,
    loss: 1200
  },
];

function App() {
  return (
    <div className="App">
      <h1>Simple Line chart</h1>
      <LineChart width={1000} height={300} data={data}>
        <CartesianGrid></CartesianGrid>
        <XAxis dataKey="month"></XAxis>
        <YAxis></YAxis>
        <Tooltip> </Tooltip>
        <Legend></Legend>
        <Line type="monotone" dataKey="loss" stroke="green" />
        <Line type="monotone" dataKey="savings" stroke="red" />
      </LineChart>

      <h1>Simple Area Chart</h1>
      <AreaChart width={1000} height={300} data={data}>
        <CartesianGrid></CartesianGrid>
        <XAxis dataKey="month"></XAxis>
        <YAxis></YAxis>
        <Tooltip> </Tooltip>
        <Legend></Legend>
        <Area type="monotone" dataKey="savings" stroke="blue" fill="blue" />
        <Area type="monotone" dataKey="loss" stroke="green" fill="green" />
      </AreaChart>

      <h1>Simple Bar Chart</h1>
      <BarChart width={1000} height={300} data={data}>
        <CartesianGrid></CartesianGrid>
        <XAxis dataKey="month"></XAxis>
        <YAxis></YAxis>
        <Tooltip> </Tooltip>
        <Legend></Legend>
        <Bar type="monotone" dataKey="savings" fill="blue" />
        <Bar type="monotone" dataKey="loss" fill="green" />
      </BarChart>

      <h1>Stacked Bar Charts</h1>
      <BarChart width={1000} height={300} data={data}>
        <CartesianGrid></CartesianGrid>
        <XAxis dataKey="month"></XAxis>
        <YAxis></YAxis>
        <Tooltip> </Tooltip>
        <Legend></Legend>
        <Bar type="monotone" dataKey="savings" stackId="a" fill="green" />
        <Bar type="monotone" dataKey="loss" stackId="a" fill="red" />
      </BarChart>

<h1>Simple Scatterplot</h1>
     <ScatterChart
        width={750}
        height={250}
        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
      >
        <CartesianGrid />
        <XAxis name="month" unit="month" />
        <YAxis
          yAxisId="left"
          type="number"
          dataKey="savings"
          name="savings"
          stroke="#8884d8"
        />
        <YAxis
          yAxisId="right"
          type="number"
          dataKey="loss"
          name="loss"
          orientation="right"
          stroke="#82ca9d"
        />
        <Tooltip cursor={{ strokeDasharray: "3 3" }} />
        <Scatter yAxisId="left" name="Savings" data={data} fill="#8884d8" />
        <Scatter yAxisId="right" name="loss" data={data} fill="#82ca9d" />
      </ScatterChart>

      <h1>Pie Chart</h1>
      <PieChart width={1000} height={300}>
        <Pie
          data={data}
          dataKey="savings"
          nameKey="month"
          name="savings"
          cx="50%"
          cy="50%"
          outerRadius={50}
          fill="#8884d8"
        />
        <Pie
          data={data}
          dataKey="loss"
          nameKey="month"
          name="loss"
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          fill="#82ca9d"
          label
        />
      </PieChart>

      <h1>RadarChart</h1>
      <RadarChart outerRadius={90} width={1000} height={300} data={data}>
        <PolarGrid />
        <PolarAngleAxis dataKey="month" />
        <PolarRadiusAxis angle={30} domain={[0, 150]} />
        <Legend />
        <Radar
          name="savings"
          dataKey="savings"
          stroke="#8884d8"
          fill="#8884d8"
          fillOpacity={0.6}
        />
        <Radar
          name="loss"
          dataKey="loss"
          stroke="#82ca9d"
          fill="#82ca9d"
          fillOpacity={0.6}
        />
      </RadarChart>
    </div>
  );
}
*/

function Square({ value, onClick }) {
  return (
    <button className="square" onClick={onClick}>
      {value}
    </button>
  );
}

function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const winner = calculateWinner(squares);

  function handleClick(i) {
    if (squares[i] || winner) return;

    const nextSquares = squares.slice();
    nextSquares[i] = isXNext ? "X" : "O";

    setSquares(nextSquares);
    setIsXNext(!isXNext);
  }

  function renderSquare(i) {
    return (
      <Square value={squares[i]} onClick={() => handleClick(i)} />
    );
  }

  function restartGame() {
    setSquares(Array(9).fill(null));
    setIsXNext(true);
  }

  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else if (squares.every(Boolean)) {
    status = "It's a draw!";
  } else {
    status = "Next player: " + (isXNext ? "X" : "O");
  }

  return (
    <div className="game">
      <h1>Tic-Tac-Toe</h1>
      <div className="status">{status}</div>

      <div className="board-row">
        {renderSquare(0)}
        {renderSquare(1)}
        {renderSquare(2)}
      </div>
      <div className="board-row">
        {renderSquare(3)}
        {renderSquare(4)}
        {renderSquare(5)}
      </div>
      <div className="board-row">
        {renderSquare(6)}
        {renderSquare(7)}
        {renderSquare(8)}
      </div>

      <button className="restart" onClick={restartGame}>
        Restart Game
      </button>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

export default function App() {
  return <Board />;
}
//export default App
