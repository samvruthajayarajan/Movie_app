import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from'axios'
import img1 from './Images/pastel.jpg'

const Moviedetails = () => {
    const {id}=useParams()
    console.log(id);
    
    const[data,Setdata]=useState({})
    useEffect(()=>{
        const fetchdata=async()=>{
        const response= await axios.get(`https://www.omdbapi.com/?i=${id}&apikey=a5ef1268`)
        Setdata(response.data);
        console.log(response);
        }
        fetchdata()
    },[id])
    console.log(data);
    
  return (
    <div className="flex flex-col items-center text-center p-6"  style={{
        backgroundImage: `url(${img1})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}>
        <h1 className='font-bold text-4xl'>{data.Title}</h1>
        <h5 className='font-light text-sm'>{data.Year}</h5>
        <h4 className='font-normal text-lg'>{data.Type}</h4>
        <img src={data.Poster} alt="" className='rounded-lg shadow-md w-64 sm:w-80 mb-6'/>
        <p className="text-lg italic mb-6 px-4">{data.Plot}</p>

      <div className="text-left justify-center space-y-2 w-full sm:w-3/4">
        <p><span className="font-semibold">Director:</span> {data.Director}</p>
        <p><span className="font-semibold">Writer:</span> {data.Writer}</p>
        <p><span className="font-semibold">Actors:</span> {data.Actors}</p>
        <p><span className="font-semibold">Language:</span> {data.Language}</p>
        <p><span className="font-semibold">Country:</span> {data.Country}</p>
        <p><span className="font-semibold">Awards:</span> {data.Awards}</p>

        {data.Ratings && data.Ratings.length > 0 && (
          <div className="mt-4">
            <h3 className="font-semibold mb-2">Ratings:</h3>
            <ul className="list-disc list-inside text-sm">
              {data.Ratings.map((rating, index) => (
                <li key={index}>
                  {rating.Source}: <span className="font-medium">{rating.Value}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {data.Website && data.Website !== "N/A" && (
        <a href={data.Website} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block bg-blue-500 text-white px-4 py-2 rounded-md shadow hover:bg-blue-600 transition">
        </a>
      )}
        
    </div>
  )
}
export default Moviedetails