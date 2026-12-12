import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { FaTimes } from 'react-icons/fa'
import Auth from '../Pages/Auth.jsx'

const AuthModel = ({onClose}) => {

    const {userData} = useSelector((state) => state.user);

    useEffect(()=>{
        if(userData){
            onClose();
        }
    }, [userData, onClose]);

  return (
    <div className='fixed top-0 left-0 w-full h-full bg-gray-200 bg-opacity-50 flex items-center justify-center z-50'>
      <div className=' p-6 rounded-lg  relative w-full max-w-md'>
        <button onClick={onClose} className=' text-black rounded-full  text-3xl hover:text-4xl transition-colors duration-300 absolute  right-8 top-8 p-1 px-2'>
          <FaTimes className=''></FaTimes>
        </button>
        <Auth isModel={true} />
      </div>
    </div>
  )
}

export default AuthModel
