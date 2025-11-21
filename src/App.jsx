import { useState } from "react";
import data from "./data";
import "./App.css";
import Tours from "../src/Componenet/Tours"

const App =() =>{
  const [tours,setTours]= useState(data)
  function removeTour (id){
    const newTours = tours.filter(tour => tour.id !==id);
    setTours(newTours);
    console.log(`Removing tour with id: ${id}`);

  }
  if (tours.length ===0){
    return(
      <div className=" w-[100vw] h-[100vh] flex justify-center items-center flex-col ">
        <h2 className="text-2xl ">No Tours Left</h2>
       
        <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full" onClick={()=>setTours(data)}>Refresh</button>
      </div>
    )
  }
  return(
    <>
      <Tours tours={tours} removeTour={removeTour}/>
      
    </>
  )
}

export default App;
