import { useDispatch, useSelector } from 'react-redux';
import { setCredentials, logout } from './authSlice';
import { BrowserRouter as Router, Route, Routes } from 'react-router'
const Auth = () => {
 

  return (
    <div className="text-center mt-10">
      
        
          <h2 className="text-xl">Welcome 🎉</h2>
          <button className="btn btn-error m-4" >Logout</button>
        <Router><button className="btn btn-primary" >Login</button></Router>
        
      
    </div>
  );
};

export default Auth;
