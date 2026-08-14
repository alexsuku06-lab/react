import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes } from "react-router-dom"
import Home from './Components/Home';
import About from './Components/About';
import UserList from './Components/UserList';


export default function App() {

  return (
    // <Routes>
    //   <Route path="/" element={<Home/>}/>
    //   <Route path="about" element={<About/>}/>
    // </Routes>
    <>
    <UserList/>
    </>
  )
}

    


