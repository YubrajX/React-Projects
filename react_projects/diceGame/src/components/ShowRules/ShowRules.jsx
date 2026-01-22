import styles from '../ShowRules/ShowRules.module.css'

const ShowRules = () => {
    const rules = ["Select any number", "Click on dice Image", "after click on  dice  if selected number is equal to dice number you will get same point as dice " , "if you get wrong guess then 2 point will be deducted"]

    return(
        <section className={styles.showing_rules}> 
        
            <h1>How to play dice game</h1>
            <ul> 
               {rules.map((rule, index) => {
                return(<li> {rule}</li>)
               })}
            </ul>

        </section>
    )
}

export default ShowRules; 
