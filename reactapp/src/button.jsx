import styles from "./button.module.css"
 function Button({ children, variant = "primary", onClick }){
    return (
       <button className={`${styles.button} ${styles[variant]}`}
       onclick={onclick}>{children}</button>
    )
 }

 export default Button;