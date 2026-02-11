import React from 'react'


const Card = (props) => {
  return (
    <div id='card'>
      <h5>{props.name}</h5>
      <div id='operators'>
        <h2 onClick={()=>{
            if(!props.isSoldOut){
            props.setCard(pre =>({...pre,limitBools:pre["limitBools"]-1}))
            props.setCard(pre =>({...pre,selectedBools:pre["selectedBools"]+1}))
            props.setClient(pre => ({...pre,buy:pre["buy"]+1}))
            }
            console.log(props.card);
            if(props.limitBools <= 1){
                props.setCard(pre =>({...pre,isSoldOut:pre["isSoldOut"] = true}))
            }else{
                props.setCard(pre =>({...pre,isSoldOut:pre["isSoldOut"] = false}))
            }
        }}>+</h2>
        <h2 onClick={()=>{
            if(props.selectedBools > 0){
            props.setCard({...props.card,selectedBools:[props.selectedBools]-1})
            props.setCard(pre =>({...pre,limitBools:pre["limitBools"]+1}))
            props.setClient(pre => ({...pre,buy:pre["buy"]-1}))
            }
        }}>-</h2>
      </div>
      <p>huu many have:</p>
      <p>{props.limitBools}</p>
      <p>hou many selected:</p>
      <p>{props.selectedBools}</p>
    </div>
  )
}

export default Card
