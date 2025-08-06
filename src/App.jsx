import { Routes, Route } from 'react-router-dom';
import './App.css'
import Navbar from './Componenets/Navbar'
import SignupPage from './Pages/SignupPage';
import ImageSlider from './Pages/Home/ImageSlider';
import HomeMain from './Pages/Home/HomeMain';
import Footer from './Componenets/Footer';
import { ServicesMain } from './Pages/Services/ServicesMain';
import LoginPage from './Pages/LoginPage';
import WasherAuth from './Pages/Washer/WasherAuth';
import WasherSignin from './Pages/Washer/WasherSignin';
import WasherSignup from './Pages/Washer/WasherSugnup';
import WasherDashboard from './Pages/Washer/WasherDashboard';

function App() {

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<HomeMain />} /> 

        <Route path="/services" element={<ServicesMain/>} />
        <Route path="/register" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/washer/auth" element={<WasherAuth />} />
        
        <Route path="/washer/signup" element={<WasherSignup />} />
        <Route path="/washer/signin" element={<WasherSignin />} /> 
        <Route path="/washer/dashboard" element={<WasherDashboard />} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App
