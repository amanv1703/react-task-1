import React from 'react'

const App = () => {
function recive(val){
console.log(val)
}

  return (
  
<div className='flex justify-center items-center h-screen'>
  <input onChange={ function (elem){
    recive(elem.target.value)
  }} type="text" placeholder='ENTER NAME'  />
</div>

    
  )
}

export default App
