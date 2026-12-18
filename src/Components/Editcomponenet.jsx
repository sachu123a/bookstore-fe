
import React, { useEffect, useState } from 'react'
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faPencil } from '@fortawesome/free-solid-svg-icons';
import { toast } from 'react-toastify';
import { updateProfile } from '../services/AllApi';


const Editcomponenet = () => {
    const [openModal, setOpenModal] = useState(false);
    const [userData,setUserData]=useState({
      userName:"",
      profilePic:"",
      bio:""
    })
    const [preview,setPreview] = useState(null)
  
  const [currentPassword, setCurrentPassword] = useState("")
const [Password, setPassword] = useState("")


    useEffect(()=>{
      let user = localStorage.getItem('user')
      setUserData(JSON.parse(user))
      setPreview((JSON.parse(user)).profilePic)
      
    },[])
///To chnage the image object to url to preview the image
    const onImageChange=(file)=>{
        setPreview(URL.createObjectURL(file))
        setUserData({...userData,profilePic:file})
    }

    const onUpdateClick = async()=>{
        try {
           if (currentPassword !== '' && Password !== '') {
    userData.currentPswd = currentPassword
    userData.password = Password
}

            let apiResponse = await updateProfile(userData)
            console.log(apiResponse)

            
        } catch (error) {
            console.log(error)
            toast.error("somethng went wrong in the server")
        }
    }

    return (
        <div>
            <button onClick={() => setOpenModal(true)} className='border border-blue-600 text-blue-600 px-5 py-3 rounded-md hover:bg-blue-600 hover:text-white transition'>
                <FontAwesomeIcon icon={faEdit} className='mr-2' />
                Edit
            </button>

            <Modal dismissible show={openModal} onClose={() => setOpenModal(false)} className='bg-transparent'>
                <div className='bg-white'>
                    <ModalHeader className='bg-blue-950 text-white'>
                        <span className='text-white-950'>Edit User Profile</span>
                    </ModalHeader>

                    <ModalBody className='bg-white'>

                       <label className="text-center" htmlFor="pic" >
                         <div className='flex justify-center mb-10 relative'>
                            <div className='w-60 h-60 rounded-full border-8 border-blue-600 bg-blue-100 flex justify-center items-center overflow-hidden'>
                                <img src={preview? preview :"https://static.vecteezy.com/system/resources/thumbnails/022/014/184/small/user-icon-member-login-isolated-vector.jpg"} alt="" className='w-full h-full object-cover' />
                            </div>

                            
                        </div>
                        <input onChange={(e)=>onImageChange(e.target.files[0])} type="file" accept='image/*' id='pic'/>
                       </label>

                        <div className='flex flex-col gap-6'>

                            <input
                        
                                type="text"
                               onChange={(e)=>setUserData({...userData,userName:e.target.value})}
                               value={userData.userName}
                                className='border border-blue-200 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500'
                            />

                            <input
                                type="Current Password"
                                onChange={(e)=>setCurrentPassword(e.target.value)}
                                placeholder='Current Password'
                                className='border border-blue-200 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500'
                            />

                            <input
                                type="New password"
                                onChange={(e)=>setPassword(e.target.value)}
                                placeholder='New Password'
                                className='border border-blue-200 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500'
                            />

                            <textarea
                               onChange={(e)=>setUserData({...userData,bio:e.target.value})}
                               value={userData.bio}
                                rows="5"
                                className='border border-blue-200 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500'
                            />

                        </div>
                        <div className=' flex justify-end gap-2 px-2 mt-4'>
                            <Button color="blue" outline >
                            Reset
                        </Button>

                        <Button onClick={onUpdateClick} className='bg-blue-600 hover:bg-blue-700' >
                            Update
                        </Button>
                        </div>
              
                    </ModalBody>

                  
                </div>
            </Modal>
        </div>
    )
}

export default Editcomponenet
