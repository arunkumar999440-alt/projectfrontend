// import { useState } from "react";

// function App(){
//   // const[email,setEmail]=useState("")
//   // const[password,setPassword]=useState("")
//   const[userData,setUserdata]=useState({
//     email:"",
//     password:""
//   })
//  //function print(){
 
// //   // console.log(email);
// //   // console.log(password);
//   //console.log(userData)
 
//  //}
// function handleChange(e){
// e.preventDefault();
// setUserdata({
//   ...userData,[e.target.name]:e.target.value
// })
// }
// function handleSubmit(e){
//   e.preventDefault();
//   console.log(userData);
// }
//   return(
//     <div>
//       <form onSubmit={handleSubmit}>
//      <input type="email" placeholder="Enter your email" required name="email" onChange={handleChange} />
//      <br/>
//      {/* <input type="password" placeholder="Enter your Password" required value={password} onChange={(e)=>setPassword(e.target.value)}/> */}
//      <input type="password" placeholder="Enter your password" required name="password" onChange={handleChange}/>
//      <br/>
//      <button >Submit</button>
//      </form>
//     </div>
//       )
// }
// export default App;

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import Login from"./pages/Login";
import BookDetails from "./pages/BookDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import Transactions from "./pages/Transactions";
import MyBorrowed from "./pages/MyBorrowed";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />
        <Route path="/books" element={<Books />} />
        <Route path="/books/:id" element={<BookDetails />} />
        <Route path="/transactions" element={<ProtectedRoute><Transactions /></ProtectedRoute>} />
        <Route path="/borrowed" element={<ProtectedRoute><MyBorrowed /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;
