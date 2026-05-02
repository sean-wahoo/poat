import { ComponentProps, MouseEventHandler, PropsWithChildren } from 'react'
import styles from './button.module.scss'
import { c } from '@/lib/utils'

interface ButtonProps extends Omit<ComponentProps<'button'>, "className"> {
  classes?: string[]
  disabled?: boolean
  onClick?: MouseEventHandler
  type?: "button" | "submit"
}
const Button = ({ classes = [], disabled = false, onClick = () => { }, type = 'submit', children, ...props }: ButtonProps) => {
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={c(styles.button, ...classes.map(c => styles[c]))} {...props}>{children}</button>
  )
}

export default Button
