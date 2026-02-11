import { useState } from 'react'
import './App.css'
import Title from './title/title'
import Cards from './cards/cards'

function App() {
  const [client,setClient] = useState({
    buy:0
  })

  return (
    <>
    <Title />
    <Cards client={client} buy={client.buy} setClient={setClient}/>
    <h2>you buy: {client.buy}</h2>
    </>
  )
}

export default App
