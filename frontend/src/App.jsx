
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import Auth from './Pages/Auth.jsx'
import { useEffect } from 'react'
import axios from 'axios'
import { ServerUrl } from './config.js'
import { useDispatch } from 'react-redux'
import { setUserData } from './redux/userSlice.js'

const App = () => {

  const dispatch = useDispatch();
  useEffect(() => {
    const getUser = async () => {
      try{
        const result = await axios.get(ServerUrl + "/api/user/currentUser", { withCredentials: true });
        dispatch(setUserData(result.data.user));
      }catch(err){
        if (err.response?.status !== 401) {
          console.error(err);
          dispatch(setUserData(null));
        }
      }
    }
    getUser();
  }, [dispatch]);



  return (
    <Routes>

      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Auth />} />

    </Routes>
  )
}

export default App
