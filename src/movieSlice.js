import {createSlice}  from "@reduxjs/toolkit";

const initialState = [{id:1 , name: "The Godfather"}, {id:2, name: "The Shawshank Redemption"}]

const movieSlice = createSlice({
    name: 'movies',
    initialState,
    reducers: {
        addMovie(state, action) {
            const newMovie = {
                // id: state.movies[state.movies.length - 1].id + 1,
                id: Date.now(),
                name: action.payload
            }
            state.push(newMovie)
        },
        removeMovie(state, action) {
            return state = state.filter((movie) => movie.id !== action.payload)
        }
    }
})


export default movieSlice