import s from './style.module.scss'

// Изменить имя лога и всего этого + добавить папку где все сайзы будут 1х, 2х, 4х...
// Поработать еще над слайдером, пока мб оставить как есть, не добавлять ничего, но по размерам сделать красиво и мб по верстке можно лучше
export function Slider() {
  return (
    <section className={s.slider}>
      <div className={s.FABlock}>
        <img src="/ct2.png" alt="Insc" />
        <p>ТРЕНИРУЙСЯ - ИГРАЙ - ПОБЕЖДАЙ</p>
      </div>
    </section>
  )
}