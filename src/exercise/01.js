// useReducer: simple Counter
// http://localhost:3000/isolated/exercise/01.js

// NOTE: countReducer follows the classic (state, action) shape — action.type
// dispatches the operation and action.step carries the increment amount.
import * as React from 'react'

// Reducer function: pure function that takes the current state and an action,
// and returns the next state. Keeping this outside the component means it isn't
// re-created on every render, and it's trivially unit-testable in isolation.
const countReducer = (state, action) => {
  // Pull the action type and the step size (how much to increment by) off the action.
  const {type, step} = action
  switch (type) {
    case 'INCREMENT':
      // Return a NEW state object (never mutate the previous one) so React can
      // detect the change via reference equality and re-render.
      return {
        ...state,
        count: state.count + step,
      }

    default:
      // Fail loud on unknown actions — this catches typos in dispatch calls
      // during development instead of silently no-op'ing.
      throw new Error(`Unsupported action type: ${type}`)
  }
}

// Counter component
// - `initialCount` sets the starting count (default 0)
// - `step` controls how much each click adds (default 1)
function Counter({initialCount = 0, step = 1}) {
  // useReducer(reducer, initialState) returns [state, dispatch].
  // We pass an object as state so it's easy to extend later (e.g. add more fields).
  const [state, dispatch] = React.useReducer(countReducer, {
    count: initialCount,
  })
  const {count} = state
  // Dispatch an INCREMENT action carrying the step size to the reducer.
  const increment = () => dispatch({type: 'INCREMENT', step})

  return <button onClick={increment}>{count}</button>
}

function App() {
  return <Counter />
}

export default App
