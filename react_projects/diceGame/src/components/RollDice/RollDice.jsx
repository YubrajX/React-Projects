import Button from '../Button/Button';
import styles from '../RollDice/RollDice.module.css'
import btnStyles from '../Button/Button.module.css'
import ShowRules from '../ShowRules/ShowRules';
import { useEffect, useState } from 'react';

const RollDice = (props) => {



    const {hasnumbeen_selected, haserror, whatScore} = props;   // props destructuring 

    console.log('from dice rolling component ' ,hasnumbeen_selected)
    const selectedDiceNum = hasnumbeen_selected ; 
    
    const [showRules, setShowRules] = useState(false); // To handle the button to show rules or not . 
    const [currentDice, setCurrentDice] = useState(1)
    const [error, setError] = useState(null) 
    const [score, setScore] = useState(0)


    // const handleScore = ()=>{
    //     if (selectedDiceNum == currentDice)
    //         {
    //         console.log('inside handlescore func')
    //         setScore(prev => prev+selectedDiceNum) 
    //         console.log('user: ', selectedDiceNum,' computer: ',currentDice)

            
    //         }
    //     else{
    //         setScore(prev => prev -2 ) 
    //     }
    //     console.log('score: ', score)
    //     whatScore(score)


    // }
    


    const handleShowRules = () =>{
            console.log(" rules button clicked")
            setShowRules (prev => !prev)            
    }   

    const generateRandomNumber = (min, max) => {
        return Math.floor(Math.random() * (max - min) + min);
  };

    const img_path = `/images/diceSides/dice${currentDice}.png`


    const rolling_dice = () =>{
        if(hasnumbeen_selected){

            const newDice = generateRandomNumber(1, 7);

            setCurrentDice(newDice)
            haserror(false)

            if (selectedDiceNum == newDice)
                {
            console.log('inside handlescore func')
            setScore(prev => prev+selectedDiceNum) 
            console.log('user: ', selectedDiceNum,' computer: ',currentDice)


            }
            else {
                setScore(prev => prev -2 ) 
            }

            
         }
        else
            {
            haserror (true)
          
        }

    }

        const reset_func = ()=>{
            setScore(0); 
        }

        useEffect(() => {
                whatScore(score);  // this will run AFTER score is updated
            }, [score]);

    return(
        <main className={styles.main_container}>
            <div className={styles.roll_dice_img}> 
                <img src= {img_path} alt="diceSideImage" onClick={rolling_dice} />
            </div>

            <h2> Click on Dice to roll</h2>

            <div className={styles.btn_container}>

            
            <Button btnText= {"Reset Score"} stylingClassName={btnStyles.reset_btn} onClick={reset_func} />
            <Button btnText= {showRules? "Hide Rules" : "Show Rules"} stylingClassName={btnStyles.show_rules} onClick={handleShowRules} />
             
             </div>

             { showRules && <ShowRules /> }  {/* render ShowRules component  when showrules state is true else render nothing  */}
             

        </main>

    ); 

}

export default RollDice; 