import s from './style.module.scss'

type Props = {
  text?: string
  variant?: 1 | 2
}

export function Button({text, variant = 2}: Props) {
  const color = variant === 1 ? '#FF5500' : '#383838'
  return (
    <button style={{backgroundColor: color}}>
        <p>{text}</p>
    </button>
  )
}