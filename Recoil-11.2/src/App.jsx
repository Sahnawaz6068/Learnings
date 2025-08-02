import React from 'react'
import { RecoilRoot, useRecoilValue, useSetRecoilState } from 'recoil'
import counterAtom, { evenSelector } from './store/atoms/counter'

function App() {
  return (
    <RecoilRoot>
      <div>
        <Button/>
        <br />
        <Counter/>
        <br /> 
        <IsEven/>
      </div>
    </RecoilRoot>
  )
}

export default App

function Counter(){
  const count=useRecoilValue(counterAtom);
  return(<>
  Count:{count}
  </>)
}

function IsEven(){
  const even=useRecoilValue(evenSelector);
  console.log(even)
  return(<>
  {even?"EVEN":"odd "}
  </>)
}

function Button(){
 const setCount=useSetRecoilState(counterAtom);
  function increase(){
    setCount(c=>c+1)
  }
  function decrease(){
    setCount(c=>c-1)
  }

  return(<>
    <button onClick={increase}>Increase</button>
    <button onClick={decrease}>Decrease</button>
  </>)
}