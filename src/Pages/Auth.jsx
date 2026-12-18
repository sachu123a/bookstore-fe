import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser, register, googleLoginApi } from "../services/allAPI";

//Google authentication function
import { GoogleLogin } from "@react-oauth/google";

import { jwtDecode } from "jwt-decode";

const Auth = ({ isFromRegister }) => {
  const navigate = useNavigate();

  const onHandleLogin = async () => {
    try {
      let apiResponse = await loginUser(userData);
      if (apiResponse.status == 200) {
        let token = apiResponse.data.token;
        let userData = JSON.stringify(apiResponse.data.user);
        localStorage.setItem("user", userData);
        localStorage.setItem("token", token);
        toast.success("login successfull");
        clearValues();

        if(apiResponse.data.user.userType ==="admin"){
          navigate("/admin");
        }else{
          navigate("/");
        }
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("api call failed");
    }
  };
  <GoogleLogin
    onSuccess={(credentialResponse) => {
      console.log(credentialResponse);
    }}
    onError={() => {
      console.log("Login Failed");
    }}
  />;

  const onGoogleLoginClick = async (data) => {
    try {
      let payload = {
        userName: data.name,
        email: data.email,
        profilePic: data.picture,
      };
      let apiResponse = await googleLoginApi(payload);
      if (apiResponse.status == 200) {
        let token = apiResponse.data.token;
        let userData = JSON.stringify(apiResponse.data.user);
        localStorage.setItem("user", userData);
        localStorage.setItem("token", token);
        toast.success("login successfull");
        clearValues();
        navigate("/");
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("api called failed");
    }
  };

  const [userData, setUserData] = useState({
    userName: "",
    email: "",
    password: "",
  });

  const clearValues = () => {
    setUserData({
      userName: "",
      email: "",
      password: "",
    });
  };

  const onRegisterClick = async () => {
    try {
      let apiResponse = await register(userData);

      console.log(apiResponse);
      if (apiResponse.status == 201) {
        toast.success("Register Successfull");
        clearValues();
        navigate("/login");
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to get api");
    }
  };

  return (
    <div
      className="w-full min-h-screen bg-cover bg-center flex flex-col items-center"
      style={{
        backgroundImage:
          "url('https://media.istockphoto.com/id/1480851057/photo/library-shelf-full-of-books-on-different-subjects-education-theme-background.jpg?s=612x612&w=0&k=20&c=UlmlJfQff-9F1CGzOsxUP6ZZQyk9T33Ml7RbxI8jS68=')",
      }}
    >
      <h1 className="text-4xl font-bold mt-3 mb-7">BOOK STORE</h1>

      <div className="bg-gray-900 text-white w-100 p-6 text-center">
        <div className="border border-white rounded-full w-16 h-16 mx-auto flex justify-center items-center text-4xl mb-4">
          <FontAwesomeIcon icon={faUser} />
        </div>

        <h2 className="text-3xl mb-6">
          {isFromRegister ? "REGISTER" : "LOGIN"}
        </h2>

        {isFromRegister && (
          <input
            onChange={(e) =>
              setUserData({ ...userData, userName: e.target.value })
            }
            value={userData.userName}
            type="Username"
            placeholder="Username"
            className="bg-white text-black w-full p-3 rounded-md mb-4 outline-none"
          />
        )}

        <input
          onChange={(e) => setUserData({ ...userData, email: e.target.value })}
          value={userData.email}
          type="email"
          placeholder="Email Id"
          className="bg-white text-black w-full p-3 rounded-md mb-4 outline-none"
        />

        <input
          onChange={(e) =>
            setUserData({ ...userData, password: e.target.value })
          }
          value={userData.password}
          type="password"
          placeholder="password"
          className="bg-white text-black w-full p-3 rounded-md outline-none"
        />

        <div className="flex justify-between text-sm mt-3 mb-5">
          <p className="text-yellow-400">
            *Never share your password with others
          </p>
        </div>

        {isFromRegister ? (
          <button
            onClick={onRegisterClick}
            className="w-full bg-green-700 hover:bg-green-800 py-3 rounded-md text-lg font-serif"
          >
            Register
          </button>
        ) : (
          <button
            onClick={onHandleLogin}
            className="w-full bg-green-700 hover:bg-green-800 py-3 rounded-md text-lg font-serif"
          >
            login
          </button>
        )}

        <div className="flex items-center gap-3 my-3">
          <hr className="w-full border-dashed" />
          <p className="text-xl">or</p>
          <hr className="w-full border-dashed" />
        </div>
        {/* ///google authentication */}
        <GoogleLogin
          onSuccess={(credentialResponse) => {
            console.log(credentialResponse);
            const decoded = jwtDecode(credentialResponse.credential);
            onGoogleLoginClick(decoded);
          }}
          onError={() => {
            console.log("Login Failed");
          }}
          useOneTap
        />

        {isFromRegister ? (
          <p className="mt-5 text-xl">
            Are u already an user?
            <Link className="text-blue-400 underline ml-3" to={"/login"}>
              Login
            </Link>
          </p>
        ) : (
          <p className="mt-5 text-xl">
            Are u a new user?
            <Link className="text-blue-400 underline ml-3" to={"/register"}>
              Register
            </Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default Auth;
