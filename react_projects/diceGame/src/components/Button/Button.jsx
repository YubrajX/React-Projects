import styles from '../Button/Button.module.css'

const Button = (props) => {
    const {btnText, stylingClassName, onClick} = props; 
    console.log
    return(
        <div>
            <button className={stylingClassName} onClick={onClick}> 
                {btnText} 
            </button>
        </div>
    )
}

export default Button; 
