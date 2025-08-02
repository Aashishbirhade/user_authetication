import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import "./index.css";
import Login from "./pages/login";
import Register from "./pages/register";
import Profile from "./pages/profile";
import Navbar from "./components/navbar";
import { UserProvider } from "./Usercontext";

function App() {
  return (
    <> <UserProvider >
      <BrowserRouter>
    
        <Routes>
          <Route path="/" element={<Login />} />
           <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
             <Route path="/profile" element={<Profile />} />
        </Routes>
      </BrowserRouter>
      </UserProvider>
    </>
  );
}

export default App;
