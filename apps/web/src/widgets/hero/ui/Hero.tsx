import { SeePokemonButton } from '@/features/navigate-to-pokedex'

import { HERO_COPY } from '../config/hero-copy'

import { HeroBanner } from './HeroBanner'

import './Hero.css'

/**
 * Герой домашней страницы.
 *
 * Desktop (≥1024px): текст в колонке слева, декоративный баннер
 * абсолютно позиционирован справа (в макете колонки перекрываются).
 * Tablet / Mobile (≤1024px): вертикальный стек, баннер сверху.
 */
export function Hero() {
  return (
    <section className="hero">
      <HeroBanner className="hero__banner" />

      <div className="hero__text">
        <h1 className="hero__title">{HERO_COPY.title}</h1>
        <p className="hero__description">{HERO_COPY.description}</p>
        <SeePokemonButton />
      </div>
    </section>
  )
}
