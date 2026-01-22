import styles from './Navigation.module.css'

const Navigation = () => {
    console.log(styles.navigation)
    return(
        <nav className={`${styles.navigation} container`}> 
            <div className="logo">
                <img src="images/logo.png" alt="do some coding logo" />
            </div>

            <ul>
                <li>Home</li>
                <li>ABOUT</li>
                <li>CONTACT</li>
            </ul>
        </nav>


    ); 
}

export default Navigation; 