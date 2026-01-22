import { useState } from 'react';
import styles from './LandingPage.module.css'
import GamePlay from '../GamePlayHeader/GamePlayHeader';
const LandingPage = (props) => {
    const {gameStartCheck} = props

 
   
    return(

 
        <div className={styles.main_window}>

     
            
    <div className={styles.main_container}>
        <div className={styles.image_container}>

        <img src="../Public/images/landingDice.png" alt="landing page dice image" />
        </div>

        <div className={styles.btn_ntext}>

            <h1> Dice Game</h1>
            
            <button onClick={gameStartCheck}>Play Now</button>
        </div>


    </div>

</div>
    )
   
}

export default LandingPage; 




