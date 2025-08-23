import React from 'react'

const Card = ({children,color}) => {
  return (
    <div className={`py-6 px-4  ${color}  h-25 w-100 rounded`}>      
    {children}
    </div>
  )
}
export default Card