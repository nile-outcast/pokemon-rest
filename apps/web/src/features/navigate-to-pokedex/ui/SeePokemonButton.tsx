import { Link } from 'react-router-dom'

import { routes } from '@/shared/config/routes'

import './SeePokemonButton.css'

export function SeePokemonButton() {
  return (
    <Link className="see-pokemon-button" to={routes.pokedex}>
      See pokemon
    </Link>
  )
}
