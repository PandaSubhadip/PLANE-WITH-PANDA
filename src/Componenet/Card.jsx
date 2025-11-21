import { useState } from "react";
import "../App.css";

const Card = (props) => {
  const [redmore,setReadmore] =useState(false);
  const decription =  redmore ? props.info: ` ${props.info.substring(0,200)}....`
 
   function readmorehandeler() {
    setReadmore(!redmore);
   }
  
  return (
    <>
     <div className='card'>
     <img  className='image' src ={props.image}/>
     <div className="tour-info">
     <div className='tour-details'>
      <h3 className='tour-price'>{props.price}</h3>
      <h3 className='tour-name'>{props.name}</h3>
     </div>
     <div>
      {decription} 
      <span className="read-more cursor-pointer text-blue-700"onClick={readmorehandeler}>
        {redmore ?`Show Less`:`Read more`}
      </span>
     </div>
     </div>
      <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full" onClick ={()=>props.removeTour(props.id)}>Not Intrested</button>
      {console.log(props.removeTour)}
     </div>
    </>
  )
}

export default Card
