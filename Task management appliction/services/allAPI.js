import { ServerRouter } from "react-router-dom";
import commonAPI from "./commonAPI";
import SERVER_URL from "./serverURL";


// register API called by auth
export const registerAPI = async (reqBody)=>{
    return await commonAPI("POST",`${SERVER_URL}/register`,reqBody)
}

// loginAPI called by auth when clicked on login button
export const loginAPI = async (reqBody)=>{
    return await commonAPI("POST",`${SERVER_URL}/login`,reqBody)
}

// AddProjectAPI called by Add when clicked on add-project button
export const AddProjectAPI = async (reqBody,reqHeader)=>{   
    return await commonAPI("POST",`${SERVER_URL}/add-projects`,reqBody,reqHeader)
}

// get homeProjectAPI called by Home when page loads
export const getHomeProjectAPI = async ()=>{
    return await commonAPI("get",`${SERVER_URL}/home-project`,{})
}

// get allprojects called by project when page loads
export const AllProjectsAPI = async (searchKey,reqHeader)=>{
    return await commonAPI("get",`${SERVER_URL}/all-projects?search=${searchKey}`,{},reqHeader)
}

// get logined user projects called by view when page load 

export const UserprojectAPI = async (reqHeader)=>{
    return await commonAPI("get",`${SERVER_URL}/user-projects`,{},reqHeader)
}

// put editProjectAPI called by edit when click on edit button

export const editProjectAPI = async (id,reqBody,reqHeader)=>{
    return await commonAPI("PUT",`${SERVER_URL}/projects/${id}/edit`,reqBody,reqHeader)
}

// delete removeProjectAPI called by view when click on delete button

export const removeProjectAPI = async (id,reqHeader)=>{
    return await commonAPI("DELETE",`${SERVER_URL}/projects/${id}/remove`,{},reqHeader)
}

// put updateUserAPI called by profile when click on update button

export const updateUserAPI = async (reqBody,reqHeader)=>{
    return await commonAPI("PUT",`${SERVER_URL}/edit-user`,reqBody,reqHeader)
}