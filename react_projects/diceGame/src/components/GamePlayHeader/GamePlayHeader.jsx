import { useState } from "react";
import DiceNumbersButton from "../DiceNumbersButton/DiceNumbersButton";
import styles from './GamePlayHeader.module.css'

const GamePlay = (props) => {
   var {onload, haserror, sendingScore} = props; 
    
    const [diceNumSelcted, setDiceNumSelected] = useState(null); 

    const handleUserDiceNum = (item) => {

        setDiceNumSelected(item); 
        onload(item)  // sending which button was selected ,data to parent 

        console.log("user selected " , item)


        
    }
    

    return ( 
        <header>
            <div className={styles.total_score_container}> 
                <h1>{sendingScore}</h1>
                <h3>Total Score</h3>

            </div>

        <div className={styles.diceBtn_Ntext}>
        
        {haserror? <p className={styles.haserror}> You have not selected any number </p> : ''}
        
        <div className={styles.top_dice_numbers}> {[1,2,3,4,5,6].map((item,index) => (<DiceNumbersButton key={index} buttonText={item} onClick={()=> handleUserDiceNum(item) } isSelected= {diceNumSelcted ===item} /> )
        )} 
        </div>

        <p>Select Number</p>

        </div>



       
        </header>



    ); 
}


export default GamePlay; 