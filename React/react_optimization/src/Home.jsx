import React, { memo } from 'react'

const Home = () => {
    console.log("i am Home component")
  return (
    <div>
      <h1>This is Home Page</h1>
    </div>
  )
}

export default memo(Home)