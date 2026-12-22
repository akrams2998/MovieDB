import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import Movie from "./Movie";
import axios from "axios";
import useFetchApi from "../customHooks/useFetchApi";
import secretKey from "../utilities/helpers";
import Movielist from "./Movielist";

export default function SearchMovie() {
  let params = useParams();

  let record = useFetchApi(`https://api.themoviedb.org/3/search/movie?api_key=${secretKey}&language=en-US&query=${params.moviename}&page=1`, [params.moviename]);



  // const [record, setRecord] = useState([]);

  // useEffect(() => {
  //   const Api_key = "f6866ecb64af726c47ad422d7b08e283";

  //   const APIPATH = `https://api.themoviedb.org/3/search/movie?api_key=${Api_key}&language=en-US&query=${params.moviename}&page=1`;

  //   axios.get(APIPATH).then((res) => {
  //     setRecord(res.data.results);
  //   });
  // }, [params.moviename]);

  return (

    <Movielist p1 ={"Search Movie " + params.moviename} p2= {record} />

    // <div className=" bos-content">
    //   {/* <h1> search Movie = {params.moviename} </h1> */}
    //   <hr />
    //   <div className=" grid grid-cols-4 gap-4">
    //     {record &&
    //       record.map((val) => (
    //         <Movie
    //           p1={val.title}
    //           p2={val.release_date}
    //           p3={val.poster_path}
    //           p4={val.id}
    //         />
    //       ))}
    //   </div>
    // </div>
  );
}
