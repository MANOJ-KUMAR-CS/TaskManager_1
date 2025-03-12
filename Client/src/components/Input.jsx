import React from 'react'

const Input = ({ label, type, placeholder, name,value, handleChange,className }) => {
  return (
      <>
          <label>{ label}</label>
      <input type={type} name={name} placeholder={placeholder} value={value} onChange={handleChange} required className={ className} />
      </>
  )
}

export default Input