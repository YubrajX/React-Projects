import styles from './ContactForm.module.css' 
import Button from '../Button/Button'
import {MdMessage} from 'react-icons/md'
import {FaPhoneAlt} from 'react-icons/fa'; 
import {HiMail} from 'react-icons/hi'; 
import { useState } from 'react';




const ContactForm = () => {

    const [name, setname] = useState(""); 
    const [email, setemail] = useState(""); 
    const [text, settext] = useState(""); 
    
    const onSubmit = (event) => {
        event.preventDefault()

        setname( event.target[0].value)
        setemail (event.target[1].value)
        settext (event.target[2].value)


    }
    return (
    <section className={`${styles.container} container`}> 


        <div className={`${styles.contact_form}`}>

            <div className={styles.top_btn}>


            <Button text="VIA SUPPORT CHAT" icon = {<MdMessage/>} /> 
            <Button text='VIA CALL' icon = {<FaPhoneAlt/>} /> 
            </div>

        <Button isOutline={true} text='VIA EMAIL FORM' icon = {<HiMail/>} /> 
            {/* isOutline text icon 3 are the props that is being passed to Button component */}
        
        <form onSubmit={onSubmit}>

           <div className={styles.form_control}>
            <label htmlFor='name'>Name</label>
            <input type='text' name='name' /> 
           </div>

             <div className={styles.form_control}>
            <label htmlFor='email'>Email</label>
            <input type='email' name='email' /> 
            </div>

              <div className={styles.form_control}>
            <label htmlFor='text'>Text</label>
            <textarea rows={5} name='text' /> 
            </div>

             <div style={{display:"flex", 
                justifyContent:"end"
             }}>
              
            <Button text='SUBMIT'/>
             </div>
                <div> 
            {name } { email} {text}

        </div>
        

        </form>
        </div>
       

        <div className={styles.contact_image}>
            <img src='/images/24-7service.png' alt='contact_image'/> 
        </div>
    </section> 
    ) 

}

export default ContactForm; 
