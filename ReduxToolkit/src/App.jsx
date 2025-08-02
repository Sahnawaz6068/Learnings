import { useRecoilValue, useSetRecoilState,RecoilRoot } from "recoil";
import counterAtom from "./store/atoms/counter";

function Parent() {
  return (
    <><RecoilRoot>
      <Incrase />
      <Decrease />
      <Value />
      </RecoilRoot>
    </>
  );
}

function Decrease() {
  const setCount = useSetRecoilState(counterAtom);
  function decrease(){
    setCount(c => c - 1)
  }
  return <button onClick={() => decrease}>Decrease</button>;
}

function Incrase() {
  function increase(){
    setCount(c => c + 1)
  }
  const setCount = useSetRecoilState(counterAtom);
  return <button onClick={() => increase}>Increase</button>;
}

function Value() {
  const count = useRecoilValue(counterAtom);
  return <p>Count:{count}</p>;
}

// App Component
const App = () => {
  return (
    
      <div>
        <Parent />
      </div>
   
  );
};

export default App;
