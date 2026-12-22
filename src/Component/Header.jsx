import { useRef } from "react";
import { Link , useNavigate} from "react-router";

export default function Header() {

  let navigate = useNavigate()
  let x1 = useRef();

  function myfunc(){

    let movieName = x1.current.value;
    if(movieName!= ""){

      navigate("/search/" + movieName)
    }

  }

  return (
    <div className="w-full border rounded-lg p-4 flex items-center justify-between bg-blue-400">

      {/* Left Side */}
      <Link className="text-2xl font-bold text-white" to="/">
        MovieDB
      </Link>

      {/* Right Side */}
      <div className="flex items-center gap-6 ">
        <Link className = "text-white"to="/popular">Popular</Link>
        <Link className = "text-white"to="/top">Top Rated</Link>
        <Link className = "text-white"to="/upcoming">Upcoming</Link>

        <input ref = {x1}
          className="border rounded-lg p-2 text-white"
          type="text"
          placeholder="Search here"
        />

        <button onClick={myfunc} className="border rounded-lg px-4 py-2 text-white">
          Search
        </button>
      </div>

    </div>
  );
}