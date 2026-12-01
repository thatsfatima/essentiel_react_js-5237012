import react, { useState } from "react";

const Countdown = () => {
  const [time, setTime] = useState(15);
  const [color, setColor] = useState("text-dark");

  const start = () => {
    if (time > 0) {
      const timer = setInterval(() => {
        setTime((prevTime) => prevTime - 1);
        setColor(time < 0 ? 'text-danger' : 'text-dark')
      }, 1000);
      return () => clearInterval(timer)
    }
  }

  return (
    <>
      <h1>{time}</h1>
    </>
  )
}

export default Countdown;