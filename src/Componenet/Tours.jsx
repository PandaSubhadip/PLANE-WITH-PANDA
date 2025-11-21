import React from 'react'
import Card from './Card'
import "../App.css";
const Tours = (props) => {
  return (
    <div className='container'>
    <h2 className='title'> PLANE WITH PANDA</h2>
    <div className='cards '>
      {
        props.tours.map((tour)=>{
         return <Card{...tour} removeTour={props.removeTour} key={tour.id}/>

        })
      }
    </div>
      
    </div>
  )
}

export default Tours
