import React from 'react'
import './cards.css'
import Card from './card'
import { useState } from 'react';


const Cards = (props) => {
  const arr = []
  const flavors = ["Bananas","Blueberry","Cherry","Superma","vanil","chocolade"]
  const [card,setCard] = useState({
    name:"vanil",
    isSoldOut:false,
    selectedBools:0,
    limitBools:5
  })
  for(let i =0;i< flavors.length;i++){
   
      const [card,setCard] = useState({
        name:flavors[i],
        isSoldOut:false,
        selectedBools:0,
        limitBools:5
      })
     arr.push([card,setCard])
  }

  return (
    <>
    <div id='cards'>
      {arr.map((item)=>{
        return(
        <>
          <Card client={props.client} buy={props.client.buy} setClient={props.setClient} name={item[0].name} card={item[0]} setCard={item[1]} selectedBools={item[0].selectedBools} limitBools={item[0].limitBools} isSoldOut={item[0].isSoldOut}/> 
          </>
        )
      })}
    
    </div>
   
    </>
  )
}

export default Cards
