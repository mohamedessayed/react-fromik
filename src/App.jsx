
import { Route, Routes } from "react-router"
import ContactsUsingFormik from "./pages/ContactsUsingFormik"
import Home from "./pages/Home"
import Nav from "./components/Layout/Nav"
import UserContextProvider from "./context/UserContext"


function App(){

  

  return <>

  <Nav />

  <Routes>

    <Route index element={<UserContextProvider><Home /></UserContextProvider>} />
    <Route path="/contact" element={<UserContextProvider><ContactsUsingFormik /></UserContextProvider>} />


  </Routes>



  
  
  </>

}

export default App