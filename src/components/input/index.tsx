import { c } from "@/lib/utils"
import styles from './input.module.scss'
import { ComponentProps, useId } from "react"

interface InputProps extends Omit<ComponentProps<'input'>, "className"> {
  classes?: string[]
  label?: string
}

const Input = ({ type, classes = [], value, label, id, ...props }: InputProps) => {
  const inputId = `${id ? `${id}-` : ''}${useId()}`
  return (
    <>
      {label ? <label className={styles.label} htmlFor={inputId}>{label}</label> : null}
      <input type={type} className={c(styles.input, ...classes.map(c => styles[c]))} value={value} id={inputId}  {...props} />
    </>
  )
}
export default Input
