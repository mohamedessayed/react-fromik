
import { Route, Routes } from "react-router"
import ContactsUsingFormik from "./pages/ContactsUsingFormik"
import Home from "./pages/Home"
import Nav from "./components/Layout/Nav"


function App(){

  

  return <>

  <Nav />

  <Routes>

    <Route index element={<Home />} />
    <Route path="/contact" element={<ContactsUsingFormik />} />


  </Routes>



  
  
  </>

}

export default App