import s from './style.module.scss'
import { Button } from '../Button'

export function Actions() {
  return (
    <section className={s.actions}>
      <Button text='Создать турнир' variant={1} />
      <Button text='Найти турнир' variant={2} />
      <Button text='Список турниров' variant={2} />
    </section>
  )
}