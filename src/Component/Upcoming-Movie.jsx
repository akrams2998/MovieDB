import { useEffect, useState } from "react";
import axios from "axios";
import Movie from "./Movie";
import useFetchApi from "../customHooks/useFetchApi";
import Movielist from './Movielist'
import secretKey from '../utilities/helpers'

export default function Upcoming() {
  // console.log("comp render", Math.random());

  
  let record = useFetchApi(`${import.meta.env.VITE_APIPATH}/3/movie/upcoming?api_key=${secretKey}&language=en-US&page=`);


  // const [record, setRecord] = useState([]);

  // useEffect(() => {
  //   console.log("effect called");

  //   const Api_key = "f6866ecb64af726c47ad422d7b08e283";

  //   const APIPATH = `https://api.themoviedb.org/3/movie/upcoming?api_key=${Api_key}&language=en-US&page=1`;

  //   axios.get(APIPATH).then((res) => {
  //     setRecord(res.data.results);
  //   });
  // }, []);

  return (
    
<Movielist p1 ="Upcoming Movie" p2={record} />  
    
    // <div className="box-content">
    //   <hr />

    //   <div className="grid grid-cols-4 gap-4">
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
