import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import Image from './Image'
import ErrorBoundary from '../EB/ErrorBoundary'

export default function Singlemovie() {
  let [info, setInfo] = useState({});
  let [cast, setCast] = useState([]);

  let params = useParams();

  async function apiCall(movieid) {
    const Api_key = "f6866ecb64af726c47ad422d7b08e283";

    return await Promise.allSettled([
      axios.get(
        `https://api.themoviedb.org/3/movie/${movieid}?api_key=${Api_key}&language=en-US`,
      ),
      axios.get(
        `https://api.themoviedb.org/3/movie/${movieid}/credits?api_key=${Api_key}&language=en-US`,
      ),
    ]);
  }

  useEffect(() => {
    apiCall(params.movieid).then((res) => {
      setInfo(res[0].value.data);
      setCast(res[1].value.data.cast);
    });
  }, [params.movieid]);

  return (
    <div>
      <h1>Movie Name :</h1>

      <hr />
      <div className="grid grid-cols-[35%_65%] gap-4">
        <div>
          <img src={"https://image.tmdb.org/t/p/w500" + info.poster_path} />
        </div>

        <div className="m-2 p-2">
          <h2 className="font-bold text-6xl bg-blue-500 border border-gray-500 rounded-lg p-5">{info.title}</h2>
          <p className="text-3xl border border-gray-300 rounded-lg p-5 ">{info.overview}</p>
          <p className="text-3xl border border-gray-300 rounded-lg p-5">{info.release_date}</p>
          <p className="text-3xl border border-gray-300 rounded-lg p-5">{info.status}</p>
          <p className="text-3xl border border-gray-300 rounded-lg p-5">{info.vote_average}</p>
          <p className="text-3xl border border-gray-300 rounded-lg p-5">{info.runtime}</p>
        </div>
      </div>

      <h1>Movie Cast Info : </h1>

      <div className="grid grid-cols-8 gap-4">
        {cast &&
          cast.map((val) => (
            <div className=" border p-3">
              <ErrorBoundary>
                <Image p1 = {val.profile_path} />
</ErrorBoundary>

              {/* <img src={"https://image.tmdb.org/t/p/w500" + val.profile_path} /> */}
              
              <p>{val.name}</p>
            </div>
          ))}
      </div>
    </div>
  );
}
