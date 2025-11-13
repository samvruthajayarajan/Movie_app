import React, { useState } from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';
import img from './Images/movie-elements.jpg'

const Movies = () => {
    const[data,Setdata]=useState();
    const[search,Setsearch]=useState('');

    const handleChange=(event)=>{
        Setsearch(event.target.value);
    }

    const handleSubmit=async(event)=>{
        event.preventDefault()
        const response= await axios.get(`https://www.omdbapi.com/?s=${search}&apikey=a5ef1268`)
        Setdata(response.data);
        console.log(response.data);
    }
  return (
<div
  className="flex flex-col justify-center items-center min-h-screen text-center p-6 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: `url(${img})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment:'fixed',
    backgroundRepeat: 'no-repeat',
  }}>
      <h1 className="font-semibold text-lg mb-4">Movies</h1>
      <form onSubmit={handleSubmit} className="mb-4">
        <input type="search" placeholder="Search for a movie..." className="p-2 border rounded-md mr-2" onChange={handleChange} value={search}/>
        <button type="submit" className="bg-blue-500 text-white rounded-md px-4 py-2 hover:bg-blue-600">Search</button>
      </form>

    {data?.Search?.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {data.Search.map((movie) => (
            <div key={movie.imdbID} className="text-center">
              <h2 className="font-semibold mb-2">{movie.Title}</h2>
              <Link to={`/details/${movie.imdbID}`}>
                <img src={movie.Poster} alt={movie.Title} className="w-full rounded-md shadow-md hover:scale-105 transition"/>
              </Link>
            </div>
          ))}
        </div>
      ) }
    </div>
  );
};


export default Movies