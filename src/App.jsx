import {useState,useEffect} from 'react';

import { BrowserRouter as Router, Routes, Route } from "react-router";
import Navbar from '@/components/Navbar';
import Home from '@/pages/Home';

import FestivalsIndex from '@/pages/festivals/Index';
import FestivalsShow from '@/pages/festivals/Show';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);     //false because were not logged in when the app runs 

  const onLogin = (auth, token) => {                              //passes in the auth, if true, sets login to true
    setLoggedIn(auth);                                     //function that changes login to true or false

    if(auth){
      localStorage.setItem('token', token)                   //true, take token and put in local storage
    }
    else{
      localStorage.removeItem('token');                             //false, take token from the local storage
    }
  };

  return (
    <>
      <Router>
        <Navbar onLogin={onLogin} loggedIn={loggedIn}/>
        <Routes>
          <Route path='/' element={<Home onLogin={onLogin} loggedIn={loggedIn}/>} />

          <Route path='/festivals' element={<FestivalsIndex />} />
          <Route path='/festivals/:id' element={<FestivalsShow onLogin={onLogin} loggedIn={loggedIn}/>} />

        </Routes>
      </Router>
    </>
  )
}