import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import movieSlice from '../movieSlice'


const MovieList = () => {
  const movies = useSelector((state) => state.movies)

  const dispatch = useDispatch()
  const {removeMovie} = movieSlice.actions
  return (
    <div>
      <h1>MovieList</h1>
      {movies.map((movie) => (
          <h3 key={movie.id}>{movie.name}<button onClick={() =>dispatch(removeMovie(movie.id))}>Remove</button></h3>
      ))}
        
      </div>
  )
}

export default MovieList