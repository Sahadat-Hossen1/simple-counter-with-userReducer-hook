import { useReducer } from "react";
const initialState = 0;
function countReducer(state, action) {
  switch (action) {
    case "Increment":
      return state + 1;
    case "Decrement":
       if(state <= 0){
        // debugger
        alert("you already 0")
        return state
      }else{
        return state -1
      }
    default:
      return state;
  }
}
export default function Counter1() {
  const [count, dispatch] = useReducer(countReducer, initialState);
  return (
    <div className="w-4/5 mx-auto">
      <div>
        <h1>Counter1</h1>
        <h2>Count Value:{count}</h2>
        <button className="btn" onClick={()=>dispatch("Increment")}>Increment </button>
        <button className="btn" onClick={()=> dispatch("Decrement")}>Decrement </button>

      </div>
    </div>
  );
}
