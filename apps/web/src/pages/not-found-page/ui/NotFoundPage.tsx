import { useLocation, useNavigate } from 'react-router-dom'

import { routes } from '@/shared/config/routes'

import teamRocket from '../assets/team-rocket.png'

import './NotFoundPage.css'

export default function NotFoundPage() {
  const { key } = useLocation()
  const navigate = useNavigate()

  const handleReturn = () => {
    // key === 'default' — первая запись истории (прямой заход)
    if (key === 'default') {
      navigate(routes.home)

      return
    }

    navigate(-1)
  }

  return (
    <section className="not-found-page">
      <div className="not-found-page__inner">
        <div className="not-found-page__hero">
          <h1 className="not-found-page__code">404</h1>
          <img
            aria-hidden="true"
            alt=""
            className="not-found-page__rocket"
            src={teamRocket}
          />
        </div>

        <p className="not-found-page__text">
          <span className="not-found-page__text-accent">The rocket team</span>
          {' has won this time.'}
        </p>

        <button
          className="not-found-page__button"
          type="button"
          onClick={handleReturn}
        >
          Return
        </button>
      </div>
    </section>
  )
}
