import { Link, Links } from "react-router-dom";
import Login from "./login";

function Navbar() {
  return (
    <div>
      {/*/navbar /*/}
      <div className="navbar w-full flex justify-between items-center py-10 bg-amber-50">
        <h1 className="text-4xl  font-bold text-amber-100 bg-orange-500 py-2 px-2 rounded-2xl">
          GYM
        </h1>

        <ul className="w-[40%] flex items-center  justify-between">
          <li className="text-2xl  font-bold text-orange-500 bg-amber-100 py-2 px-2 rounded-2xl">
            <Link to={"/"}>Home</Link>
          </li> 
            
          <li className="text-2xl  font-bold text-orange-500 bg-amber-100 py-2 px-2 rounded-2xl">
            <Link to={"/about"}>About</Link>
          </li>

          <li className="text-2xl  font-bold text-orange-500 bg-amber-100 py-2 px-2 rounded-2xl ">
          <Link to={"/shop"}>shop</Link>
          </li>
          <li className="text-2xl  font-bold text-orange-500 bg-amber-100 py-2 px-2 rounded-2xl">
            <Link to={"/contact"}>contact</Link>
          </li>
        </ul>

        <div className="flex justify-around w-[20%] items-center  ">
          <button className="text-2xl  font-bold text-amber-100 bg-orange-500 py-2 px-2 rounded-2xl">
            <Link to={"/Login"}>login</Link>
          </button>
          <button className="text-2xl  font-bold text-amber-100 bg-orange-500 py-2 px-2 rounded-2xl">
            Sign in
          </button>
        </div>
      </div>
    </div>
  );
}

export default Navbar;