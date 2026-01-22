import LandingPage from "./components/LandingPage/LandingPage";
import GamePlay from "./components/GamePlayHeader/GamePlayHeader";
import { useState } from "react";
import RollDice from "./components/RollDice/RollDice";

const App= () => {

  const[NumSelected, SetNumSelected] = useState(null); 
  const [iserror, SetIsError] = useState(false); 
  const [score, setScore] = useState(0)


  console.log('parent: user selected ', NumSelected )

  

     const [startGame, setStartGame] = useState(false); 
      const playNow = () => {
          console.log(startGame)
          setStartGame(prevState => !prevState) //when user clicks on play now button ,startgame values changes to true
          console.log(startGame, 'user clicked playnow button')
      }
  
  return(
    <div>
   {
    startGame? <> <GamePlay onload={(val)=>{ SetNumSelected(val) }} haserror={iserror} sendingScore={score} /> <RollDice hasnumbeen_selected={NumSelected} haserror={(error)=>{SetIsError(error)}} whatScore={(val)=>{setScore(val)}} /> </>  :  <LandingPage gameStartCheck={playNow} />  }



    </div>

  ); 
}


export default App; 