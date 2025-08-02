import React from 'react'
import { useRouteError } from 'react-router-dom'

const Errors=()=>{
  const err=useRouteError();
  console.log(err)
}

function Error() {
  return (
    <>
      <div>Oops!!!</div>
      <h3>Page not found!!!</h3>
      <h1>&{err.status}</h1>
      <h3>Error 404:Route not Found</h3>
    </>
  )
}

export default Error