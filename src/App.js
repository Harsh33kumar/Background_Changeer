import './App.css';
import { useState } from 'react';


function App() {
  const [color,setColor] = useState("gray");
  return (
    <>
    <div className="App" style={{backgroundColor : color}}>
    </div>
    <br />
   {/* <button style={{backgroundColor : 'red'}} onClick={setColor("red")}>red</button> */}
   <br />
   <button style={{backgroundColor : 'blue'}} onClick={()=>setColor("blue")}>blue</button>
   <br />
    <button style={{backgroundColor : 'black'}} onClick={()=>setColor("black")}>black</button>
    <br />
    <button style={{backgroundColor : 'white'}} onClick={()=>setColor("white")}>white</button>
    <br />
    <button style={{backgroundColor : 'green'}} onClick={()=>setColor("green")}>green</button>
    <br />
    <button style={{backgroundColor : 'yellow'}} onClick={()=>setColor("yellow")}>yellow</button>
    </>
  );
}

export default App;
