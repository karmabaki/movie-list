import { useDispatch } from 'react-redux'
import { useState } from 'react'
import movieSlice from '../movieSlice'


const MovieInput = () => {

    const [newMovie, setNewMovie] = useState("")
    const dispatch = useDispatch()
    const {addMovie} = movieSlice.actions
  return (
    <>
    <input type="text" placeholder={'Enter a movie ...'} onChange={(e) => setNewMovie(e.target.value)} value={newMovie} />
    <button onClick={()=>{dispatch(addMovie(newMovie))}}>Add Movie</button>   
    </> 
  )
}

export default MovieInput