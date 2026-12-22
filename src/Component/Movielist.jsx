import React from "react";
import Movie from "./Movie";

export default function Movielist({p1, p2}) {
  return (
 <div className="box-content">
      <h1>{p1}</h1>
      <hr />

      <div className="grid grid-cols-4 gap-4">
        {
        p2 &&
          p2.map((val) => (
            <Movie
              p1={val.title}
              p2={val.release_date}
              p3={val.poster_path}
              p4={val.id}
            />
          ))}
      </div>
    </div>
  );
}