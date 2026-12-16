import { useState } from 'react'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='main'>
      <h1>Sqaure & Circle</h1>
      <div className='square'>
        <div  className="circle"></div>
      </div>
    </div>
  )
}

export default App
