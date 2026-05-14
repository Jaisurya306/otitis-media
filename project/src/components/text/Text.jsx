import React from 'react'
import './text.css'
function Text({content}) {
  return (
    <div>
        <h1 className='heading'>{content}</h1>
    </div>
  )
}

export default Text