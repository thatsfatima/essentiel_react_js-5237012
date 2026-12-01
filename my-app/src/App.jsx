import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Countdown from './components/Countdown'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const Welcome = ({name}) => {
    return (<h1>Hello {name}</h1>)
  }

  return (
    <>
      <Welcome name="Fatima Ndama Diaw" />

      <Countdown />
    </>
  )
}

export default App
