import clouds from '../assets/clouds.svg'
import pikachu from '../assets/pikachu.png'
import pokeball1 from '../assets/pokeball-1.svg'
import pokeball2 from '../assets/pokeball-2.svg'

import './HeroBanner.css'

type HeroBannerProps = {
  className?: string
}

/**
 * Декоративный баннер героя: Пикачу, две покеболы и облака.
 *
 * Картинки не несут смысла — их уже описывает заголовок рядом, поэтому
 * контейнер скрыт от скринридеров (`aria-hidden`), а у каждой картинки
 * пустой `alt`, чтобы она не читалась как содержимое.
 */
export function HeroBanner({ className }: HeroBannerProps) {
  return (
    <div
      className={`hero-banner${className ? ` ${className}` : ''}`}
      aria-hidden="true"
    >
      <img className="hero-banner__clouds" src={clouds} alt="" />
      <img className="hero-banner__pokeball-1" src={pokeball1} alt="" />
      <img className="hero-banner__pokeball-2" src={pokeball2} alt="" />
      <div className="hero-banner__pikachu">
        <img className="hero-banner__pikachu-img" src={pikachu} alt="" />
        <div className="hero-banner__shadow" />
      </div>
    </div>
  )
}
