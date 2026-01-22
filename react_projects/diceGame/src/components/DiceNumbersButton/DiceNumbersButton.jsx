import styles from './DiceNumbersButton.module.css'



const DiceNumbersButton = (props) => {
    const {buttonText, onClick, isSelected} = props; 

    return(
        <>

        <button className={`${styles.dice_number_button} ${isSelected? styles.selected_btn : '' }`} onClick={onClick}> {buttonText} </button>

        </>

    )
}

export default DiceNumbersButton; 