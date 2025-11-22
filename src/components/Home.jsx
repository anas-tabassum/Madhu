import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from '../store/counterSlice'

const Home = () => {
  const count = useSelector((state) => state.counterStore.value)
  const dispatch = useDispatch() 

  return (
    <div>
      <div className='counter_wrapper'>
        <button
          aria-label="Increment value"
          onClick = {() => dispatch(increment())}
        >
          Increment
        </button>
        <div className='counter'>{count}</div>
        <button
          aria-label="Decrement value"
          onClick={() => dispatch(decrement())}
        >
          Decrement
        </button>
      </div>
    </div>
  )
}

export default Home