import { useSelector } from 'react-redux'
import { BsRobot ,BsCoin} from 'react-icons/bs'
import { FaUserAstronaut } from 'react-icons/fa'
import { HiOutlineLogout } from 'react-icons/hi'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { setUserData } from '../Redux/userSlice'
import axios from 'axios'
import { ServerUrl } from '../config.js';
import AuthModel from './AuthModel.jsx'



function Navbar() {
    
    const [showCreditPopup, setShowCreditPopup] = useState(false);
    const [showUserPopup, setShowUserPopup] = useState(false);
    const [showAuthModel, setShowAuthModel] = useState(false);
    const dispatch = useDispatch();

    const {userData} = useSelector((state) => state.user);

    const navigate=useNavigate();

    const handleLogout = async () => {
        try{
               await axios.get(`${ServerUrl}/api/user/logout`, { withCredentials: true });
               dispatch(setUserData(null));
               navigate('/');
               setShowUserPopup(false);
               setShowCreditPopup(false)
        } catch (error) {
            console.error('Error logging out:', error);
        }
    }

    return (
      <div className='w-full flex justify-between items-center px-2 py-2 rounded-2xl shadow-md'>

       
       <div className='text-center  flex flex-row items-center justify-center gap-2'>
        <BsRobot className='text-white rounded-sm bg-black size-6 ' />
        <h2 className='font-semibold text-lg'>InterviewIQ.AI</h2>
       </div>
           <div className='flex items-center gap-6 relative'>
            <div className='relative'>
                <button onClick={()=>{
                     
                    setShowCreditPopup(!showCreditPopup); setShowUserPopup(false)
                    if(!userData) {
                        setShowAuthModel(true);
                        setShowCreditPopup(false)
                    }
                    }} className='  bg-gray-200 px-2 py-1 rounded-xl shadow-md hover:bg-gray-300 transition-colors duration-300'>
                <BsCoin className='inline-block mr-2' />
                {userData?.credits || 0} 
                </button>
                {showCreditPopup ? (
                    <div className='absolute top-10 right-0 bg-white p-2 rounded-md shadow-md w-40'>
                        <p className='text-sm'>Need more credits
                            to contineu interview
                        </p>
                        <button onClick={() => navigate('/pricing')} className='bg-black text-sm text-white p-1 px-2 rounded-md shadow-md hover:bg-gray-600 transition-colors duration-300'>
                            Buy More Credits
                        </button>
                    </div>
                ) : null} 
            </div>
            <div>
                <button onClick={()=>{
                    
                    setShowUserPopup(!showUserPopup);setShowCreditPopup(false)
                    if(!userData) {
                        setShowAuthModel(true);
                        setShowUserPopup(false);
                    }}} className='bg-black text-white p-1 px-2 rounded-full  font-semibold shadow-md '>
                {userData? userData.name.slice(0,1).toUpperCase() : <FaUserAstronaut className='inline-block mb-1' />}
                </button>
                {showUserPopup ? (
                    <div className='absolute top-10 right-0 bg-white p-2 rounded-md shadow-md w-40 flex flex-col gap-2'>
                        <p className=' cursor-pointer font-semibold text-center text-blue-500'>{userData?.name || 'User'}</p>
                        <button className='text-sm p-1 px-2 rounded-md  hover:bg-gray-200  duration-300'>
                            Interview History
                        </button>
                        <button onClick={handleLogout} className="  p-1 px-2 rounded-md  hover:bg-red-600  duration-300">
                            <HiOutlineLogout className='inline-block mr-2 size-5' />
                            LogOut</button>
                    </div>
                ) : null}
            </div>
           </div>
      
           {showAuthModel && <AuthModel onClose={()=>setShowAuthModel(false)} />}
      </div>
    )
}
    

export default Navbar