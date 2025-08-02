import React, { useState } from 'react'

function NavButton({Function,Img}) {
    const [active,setActive]=useState(false)
  return (
    <div className='mt-3'>
        <button onClick={()=>setActive(!active)} className={`px-5 py-2 ml-2 w-68 flex rounded-md ${active?"bg-gray-200 text-blue-900 font-bold":"bg-white "} `}>{Function}
        {/* <img className='ml-28' src="{Img}" alt="shai" /> */}
        </button>
    </div>
  )
}

export default NavButton