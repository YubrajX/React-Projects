import { NavBar } from "./components/NavBar/NavBar"
import {FiSearch} from 'react-icons/fi'
import {AiFillPlusCircle} from 'react-icons/ai'
import { useEffect, useState } from "react"
import {collection, getDocs} from 'firebase/firestore'
import {db} from './config/firebase'
import {HiOutlineUserCircle} from 'react-icons/hi'

const App = () => {

  const [contacts, setContacts] = useState([]); 

  useEffect ( () => {
    const getContacts = async ()=> {
      try {
        const contactsRef= collection(db, "contacts");

        const contactsSnapshot = await getDocs(contactsRef)
        const contactLists = contactsSnapshot.docs.map((doc) => {
          return {id: doc.id, 
            ...doc.data}
        }); 
        
        setContacts(contactLists);
        return contactLists;         

 
    } catch(error) {
      console.log(error);
      
    }
  
  }; 
  getContacts(); 
  }, [])

  return (

      <div className="max-w-[370px] mx-auto px-4">
          <NavBar />
        <div className="flex gap-2">

        <div className="relative flex items-center"> 
          <FiSearch  className="text-white text-3xl absolute ml-1" /> 
          <input  type="text" placeholder="Search Contact" className="border bg-transparent border-white rounded-md h-10  flex-grow text-white pl-10 "/> 
        </div>

          <AiFillPlusCircle className="text-5xl text-white cursor-pointer " /> 
      
      </div>
      <div> 
        {console.log(contacts.id , contacts.data)}

        {contacts.map((contact) => (
          <div key={contact.id}> 
          
          <HiOutlineUserCircle /> 
          <div className=""> 
            <h2 className=""> {contact.Name}</h2>
            <p className=""> </p>
          </div>
          </div>
        ) )}
      </div>
    </div>  
    
  )
  
}

export default App