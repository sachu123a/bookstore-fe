
import React, { useState } from 'react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck, faEdit, faUpload } from '@fortawesome/free-solid-svg-icons'
import Header from '../Components/Header'
import { Button } from 'flowbite-react'
import SellBook from '../Components/Sellbook'

import PurchaseHistory from '../Components/PurchaseHistory'
import Bookstatus from '../Components/Bookstatus'
import Editcomponenet from '../Components/Editcomponenet'
import Footer from '../Components/Footer'


const Profile = () => {

  const userData = JSON.parse(localStorage.getItem("user"))

 const[activeTab,setActiveTab]=useState("sell")
  return (
    <>
      <Header />

      <div className='bg-gray-900 h-64 relative'>

        <div className='absolute left-16 -bottom-20'>
          <div className='w-60 h-60 rounded-full border-8 border-white bg-pink-500 flex justify-center items-center overflow-hidden'>

            <img src={userData?.profilePic} alt="" className='w-full h-full object-cover' />

          </div>
        </div>

      </div>

      <div className='px-16 pt-32'>

        <div className='flex justify-between items-center'>

          <h1 className='text-3xl'>
            {userData?.userName}
            <FontAwesomeIcon icon={faCircleCheck} className='text-blue-500 text-lg ml-2' />
          </h1>

          <Editcomponenet/>

        </div>

        <p className='mt-6 text-gray-800 leading-relaxed'>
          {userData?.bio}
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum officiis eligendi, maxime mollitia sed fuga ipsam provident quia alias, doloremque asperiores omnis quae quam incidunt quibusdam ex illo impedit odio.
          Rerum quia assumenda odio tenetur, amet quod aperiam cum. Maxime, praesentium? In atque voluptates rem fugit praesentium! Et animi soluta quisquam voluptatibus eaque labore odio, nisi veniam explicabo unde neque.
          Molestias accusamus nemo quam laborum et, odit modi officiis ut repudiandae porro magni tenetur, neque suscipit reiciendis doloremque quaerat sint harum architecto error nihil, eum incidunt impedit sapiente at! Ducimus?
          Enim qui accusamus labore nesciunt repellat expedita laboriosam fugit iusto unde, ea libero autem quisquam tempore fugiat itaque facere vel dolore possimus tempora, minima ab aliquam explicabo iure quam! Quae.
        </p>

       

        <div className='flex justify-center mt-8'>

          <div className='flex border-b border-gray-200'>

            <Button
            onClick={()=>setActiveTab("sell")}

              color="light"
              className='rounded-t-md! rounded-b-none! border! border-gray-200! border-b-white! bg-white! px-5! py-4! text-blue-500! shadow-none! focus:ring-0!'
            >
              Sell Book
            </Button>

            <Button
              onClick={()=>setActiveTab("status")}
              color="light"
              className='rounded-none! border-0! bg-transparent! px-5! py-4! text-gray-900! shadow-none! hover:bg-gray-50! focus:ring-0!'
            >
              Book status
            </Button>

            <Button
              onClick={()=>setActiveTab("purchase")}
              color="light"
              className='rounded-none! border-0! bg-transparent! px-5! py-4! text-gray-900! shadow-none! hover:bg-gray-50! focus:ring-0!'
            >
              Purchase History
            </Button>

          </div>

        </div>

     {activeTab === "sell" &&  <SellBook/>}
     {activeTab === "status" &&  <Bookstatus/>}
     {activeTab === "purchase" &&  <PurchaseHistory/>}
        </div>
       <div>
       <Footer/>
       </div>

     
    </> 
  )
}

export default Profile
