import React from 'react'
import Button from './Button'

const Services = ({ src, text, btn, icon, handleSubmit }) => {
  return (
      <div className="servicelist">
          <img src={src} alt="image" />
          <h3>{text}</h3>
      <Button btnname={btn} icon={icon} handleSubmit={handleSubmit} />
      </div>
  )
}

export default Services