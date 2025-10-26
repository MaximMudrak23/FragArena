import s from './style.module.scss'
import { Button } from '../Button/index'

export function Header() {
  return (
    <header>
      <div className={s.leftFolder}>
        <img src={'/FALogo.png'} alt="FA Logo" className={s.FALogo} draggable='false'/>
        <img src={'/FAInsc.png'} alt="FA Inscription" className={s.FAInsc} draggable='false'/>
      </div>
      <div className={s.rightFolder}>
        <img className={s.language} src='/zz.png' alt='Selected Language Flag' draggable='false' />
        <div className={s.line}></div>
        <div className={s.rightFolder__buttons}>
          <Button text='Создать аккаунт' variant={1} />
          <Button text='Войти' variant={2} />
        </div>
        <img className={s.burger} src="/svg/burgerMenu.svg" alt="Burger Menu" draggable='false' />
      </div>
    </header>
  )
}