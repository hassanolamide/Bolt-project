import Body from "./Body";
import { Link } from "react-router-dom";
const Home = () => {
  return (
    <div>
      <nav className="bg-black h-16 text-white">
        <div className="flex justify-between w-full p-5 items-center">
          <div className="flex items-center gap-9 ">
            <ul className="flex flex-row gap-9">
              <li>
                <a href="#" className=" hover:text-yellow-300">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className=" hover:text-yellow-300">
                  About
                </a>
              </li>
              <li>
                <a href="#" className=" hover:text-yellow-300">
                  Contact
                </a>
              </li>
              
            </ul>
           
            </div>
            <div className="flex gap-4 items-center">
              <p className="font-bold"  > <Link to="/login" className="font-bold hover:text-yellow-300">
              Log in
            </Link></p>
              <p className="font-bold "><Link to="/signup" className="font-bold hover:text-yellow-300">Sign up</Link></p>
          </div>
          
        </div>
      </nav>
      <Body/>
    </div>
  );
};

export default Home;
