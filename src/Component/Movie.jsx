import React from "react";
import { Link } from "react-router";

export default function Movie(props) {
  return (
    <div className=" text-center border p-3">
      <img src={import.meta.env.VITE_IMAGEPATH+props.p3} />

      <h2 className="text-xl"> {props.p1}</h2>
      <p className="pt-2 pb-2">{props.p2}</p>

      <p className="m-3">
        <Link
          className="border border rounded-lg bg-blue-500 p-3"
          to={"/single-movie/" + props.p4}
        >
          {" "}
          Show Movie
        </Link>
      </p>
    </div>
  );
}
