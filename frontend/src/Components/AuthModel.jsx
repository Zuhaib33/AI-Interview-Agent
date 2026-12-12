import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'

const AuthModel = (onClose) => {

    const {userData} = useSelector((state) => state.user);

    useEffect(()=>{
        if(userData){
            onClose();
        }
    }, [userData, onClose]);

  return (
    <div>
      
    </div>
  )
}

export default AuthModel
