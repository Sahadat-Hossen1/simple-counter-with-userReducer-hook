import {useReducer} from "react";

const initialState={
    counter1:0,
    counter2:10
}
function CounterReducer(state,action){
    switch(action.type){
        case "INCREMENT":
            return {...state,counter1:state.counter1 +1};
        case "DECREMENT":
            if(state.counter1 === 0 ){
                return {...state,counter1:state.counter2}
            }
            return {...state,counter1:state.counter1 -1}
        default: return state
    }
}
export default function Counter2(){
const[count,dispatch]=useReducer(CounterReducer,initialState)
    return(
         <div className="w-4/5 mx-auto">
      <div>
        <h1>Counter2</h1>
        <h2>Count Value:{count.counter1}</h2>
        <button className="btn" onClick={()=>dispatch({type:"INCREMENT"})}>Increment </button>
        <button className="btn" onClick={()=> dispatch({type:"DECREMENT"})}>Decrement </button>

      </div>
    </div>
    )
}