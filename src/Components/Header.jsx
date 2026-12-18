import {
  faFacebook,
  faInstagram,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Dropdown, DropdownItem } from "flowbite-react";


const Header = () => {
  const [isToken, setIsToken] = useState(false);
  const [userDP,setUserDP] = useState("")
  const navigte = useNavigate()




  useEffect(() => {
    let token = localStorage.getItem("token");
    let userData=JSON.parse(localStorage.getItem('user'))
    if (token && userData) {
      setIsToken(true);
      setUserDP(userData.profilePic)
      
    } else {  
      setIsToken(false);
      setUserDP("")
    }
  }, [isToken]);

  const handleLogout = ()=>{
    localStorage.clear()
    setIsToken(false)
    setUserDP("")
    navigte('/')
  }
  return (
    <>
      <div className="flex justify-between items-center px-8 py-3">
        <img
          className="w-10"
          src="https://openclipart.org/image/800px/svg_to_png/275692/1489798288.png"
          alt="Book Store"
        />

        <h1 className="text-3xl font-bold text-shadow-lg ml-39">BOOK STORE</h1>

        <div className="flex items-center gap-4">
          <FontAwesomeIcon icon={faInstagram} className="text-xl" />
          <FontAwesomeIcon icon={faXTwitter} className="text-xl" />
          <FontAwesomeIcon icon={faFacebook} className="text-xl" />
          

          {isToken ? (
            <Dropdown inline label={
        userDP.length>0? <img className="w-10 rounded-full" src={userDP}alt=""/>:<img className="w-10 rounded-full" src="https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA0L3BmLWljb240LWppcjIwNjItcG9yLWwtam9iNzg4LnBuZw.png" alt=""/>} dismissOnClick={false}>
              <DropdownItem><Link to={'/profile'}>Profile</Link></DropdownItem>
    
              <DropdownItem onClick={handleLogout}> Sign out</DropdownItem>
            </Dropdown>
          ) : (
            <Link
              to="/login"
              className="border border-gray-400 rounded-md px-4 py-2 flex items-center gap-2"
            >
              <FontAwesomeIcon icon={faUser} />
              Login
            </Link>
          )}
        </div>
      </div>

      <div className="flex justify-center items-center bg-black text-amber-50 gap-10 py-3">
        <Link to="/">Home</Link>
        <Link to="/books">Books</Link>
        <Link to="/careers">Careers</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </>
  );
};

export default Header;
