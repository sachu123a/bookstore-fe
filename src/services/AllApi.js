import axiosConfig from "./AxiosConfig";
import { baseURL } from "./baseURL";

const appendTokenWithMult = () => {
  let token = localStorage.getItem("token");
  let headers = {
    authorization: `Bearer ${token}`,
    "content-Type": "multipart/form-data",
  };
  return headers;
};

const appendToken = () => {
  let token = localStorage.getItem("token");
  let headers = {
    authorization: `Bearer ${token}`,
  };
  return headers;
};
export const register = async (reqBody) => {
  return await axiosConfig("post", `${baseURL}/register`, reqBody);
};
export const loginUser = async (reqBody) => {
  return await axiosConfig("post", `${baseURL}/login`, reqBody);
};
export const googleLoginApi = async (reqBody) => {
  return await axiosConfig("post", `${baseURL}/googleLogin`, reqBody);
};

export const updateProfile = async (reqBody) => {
  return await axiosConfig(
    "patch",
    `${baseURL}/updateProfile`,
    reqBody,
    appendTokenWithMult(),
  );
};

export const addBook = async (reqBody) => {
  return await axiosConfig(
    "post",
    `${baseURL}/addBook`,
    reqBody,
    appendTokenWithMult(),
  );
};
export const getAllBooks = async (search) => {
  return await axiosConfig(
    "get",
    `${baseURL}/getAllBooks/?search=${search}`,
    "",
    appendToken(),
  );
};

export const getSingleBook = async (id) => {
  return await axiosConfig(
    "get",
    `${baseURL}/${id}/getBook`,
    "",
    appendToken(),
  );
};

export const getLimitedBooks = async (id) => {
  return await axiosConfig(
    "get",
    `${baseURL}/${id}/getBook`,
    "",
    appendToken(),
  );
};

export const buyBook = async (id) => {
  return await axiosConfig(
    "patch",
    `${baseURL}/${id}/buyBook`,
    "",
    appendToken()
  );
};
export const getUserBoughtBooks = async()=>{
  return await axiosConfig('get',`${baseURL}/getUserBoughtBooks`,"",appendToken())
}

export const getBookStatus = async()=>{
  return await axiosConfig('get',`${baseURL}/getBookStatus`,"",appendToken())
}

export const deleteBook = async(id)=>{
  return await axiosConfig('delete',`${baseURL}/${id}/deleteBook`,{},appendToken())
}

export const getPurchasedBooks = async () => {
  return await axiosConfig(
    "get",
    `${baseURL}/purchased-books`,
    "",
    appendToken()
  );
};

export const getAllUsers = async () => {
  return await axiosConfig(
    "get",
    `${baseURL}/getAllUsers`,
    "",
    appendToken()
  );
};
export const deleteUser = async (id) => {
  return await axiosConfig(
    "delete",
    `${baseURL}/${id}/deleteUser`,
    {},
    appendToken()
  );
};
