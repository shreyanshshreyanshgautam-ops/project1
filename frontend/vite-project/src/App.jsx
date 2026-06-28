import { Routes, Route } from "react-router-dom";

// import { Toaster } from "react-hot-toast";
import Home from "./pages/Home";
import Signup from "./Pages/Signup";
import VerifyEmail from "./Pages/VerifyEmail";
import Dashboard from "./Pages/Dashboard";
import NotFound from "./Pages/NotFound";

function App() {
  return (
    <>
      {/* <Toaster position="top-right" /> */}
      {/* <Home/> */}
       
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes> 
      
    </>
  );
}

export default App;
