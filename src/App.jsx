import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Profile from "./pages/Profile/Profile";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import Contracts from "./pages/Contracts/Contracts";
import Payment from "./pages/Payment/Payment";
import Subscription from "./pages/Profile/Subscription/Subscription";
import ModelDetail from "./pages/ModelDetail/ModelDetail";
import Admin from "./pages/Admin/Admin";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/contracts" element={<Contracts />} />

        <Route path="/payment" element={<Payment />} />

        <Route path="/subscription" element={<Subscription />} />

        <Route path="/admin" element={<Admin />} />

        {/* MODEL DETAIL */}

        <Route path="/model/:id" element={<ModelDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
