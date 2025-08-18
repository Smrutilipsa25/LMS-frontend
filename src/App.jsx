import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Register from "./components/Register"
import Header from './components/Header'
import Login from './components/Login'
import AdminDashBoard from './components/AdminDashBoard'
import UserDashBoard from './components/UserDashBoard'
import { useState } from 'react'
import AddCategory from './components/AddCategory'
import AddSubject from './components/AddSubject'
import AllSubjects from './components/AllSubjects'
import AddChapter from './components/AddChapter'
import AllChapters from './components/AllChapters'
import PurchaseVideo from './components/PurchaseVideo'
import ApprovePayment from './components/ApprovePayment'
import WatchVideo from './components/WatchVideos'
import PurchasedVideos from './components/PurchasedVideos'
// import ThemeSwitch from './components/ThemeSwitch'
import HomePage from './components/HomePage'
import ChatBot from './components/ChatBot'
function App() {
  const [role,setRole]=useState(localStorage.getItem('role')||'');
  return (
    <>
      <BrowserRouter>
        <Header role={role} setRole={setRole}/>
        {/* <ThemeSwitch /> */}
        <ChatBot/>
        <Routes>
          <Route path='/' element={<HomePage setRole={setRole}/>} />
          <Route path='/Home' element={<HomePage />} />
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login setRole={setRole}/>} />
          <Route path='/admin' element={<AdminDashBoard />} />
          <Route path='/user' element={<UserDashBoard />} />
          <Route path='/addCategory' element={<AddCategory />} />
          <Route path='/addSubject' element={<AddSubject />} />
          <Route path='/allSubjects' element={<AllSubjects />} />
          <Route path='/addChapter' element={<AddChapter />} />
          <Route path='/fetchChapter/:id' element={<AllChapters />} />
          <Route path="/purchase/:subjectId" element={<PurchaseVideo />} />
          <Route path="/approvePayment" element={<ApprovePayment />} />
          <Route path="/watchVideo/:subjectId" element={<WatchVideo />} />
          <Route path="/purchasedVideos" element={<PurchasedVideos />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
