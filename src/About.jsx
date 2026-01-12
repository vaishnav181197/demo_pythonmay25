import React from 'react'

function About() {

  const handleClick=()=>{
    alert("Button Clicked!!")
  }

  const handleClick2=(p)=>{
    alert(p)
  }

  return (
    <>
      <h1 className="text-center">About</h1>
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eaque veritatis autem quibusdam corporis. Veniam cupiditate aspernatur modi dolorum architecto atque aperiam dolores dolorem neque! Modi eligendi eos necessitatibus quasi ullam.
      </p>
      <button className='btn btn-success' onClick={handleClick}>Click</button>
      <button className="btn btn-info" onClick={()=>{handleClick2('Argument from onClick')}}>Click2</button>
    </>
  )
}

export default About