import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from '../store/counterSlice'
import { useEffect, useState } from 'react'

const Home = () => {
  const [data, setData] = useState([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {

    try{
      fetch("http://jsonplaceholder.typicode.com/comments")
      .then(response => response.json())
      .then(data => setData(data))
    } catch(error){
      console.log(error)
      setError("Something is wrong!")
    }

  },[])

  return (
    <div className='wrapper'>


      {data.length > 0 ? data.map((item)=>(
        <div className='item'>
          <h1>{item.name}</h1>
          <p>{item.body}</p>
        </div>
      )) : 
      <div className='loader_wrapper'>
        <div class="loader"></div>
      </div>
      }

      <div>{error && error}</div>

    </div>
  )
}

export default Home