import React, { memo } from 'react'

const About = () => {
    console.log("i am About component")
  return (
    <div>
      <h1>This is About Page</h1>
    </div>
  )
}

export default  memo(About)
