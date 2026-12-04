import { Dialog } from '@base-ui/react/dialog'
import type { PokemonListItem } from '@pokemon-rest/shared'
import { useEffect } from 'react'
import { useShallow } from 'zustand/shallow'

import { PokemonCard, usePokemonStore } from '@/entities/pokemon'
import { PokemonDetailModal } from '@/features/pokemon-detail'
import { appendTextPart } from '@/shared/helpers/append-text-part'
import { useIntersectionObserver } from '@/shared/hooks/use-intersection-observer'
import { LoadMoreStatus } from '@/shared/ui/load-more-status'
import { LoadStatus } from '@/shared/ui/load-status'

import './PokemonList.css'

const pokemonDetailsHandle = Dialog.createHandle<PokemonListItem>()

export function PokemonList() {
  const { isLoading, isError, loadErrorMessage } = usePokemonStore(
    useShallow((state) => ({
      isLoading: state.loadingStage.isLoading,
      isError: state.loadingStage.isError,
      loadErrorMessage: state.loadingStage.errorMessage,
    })),
  )

  const { isLoadingMore, isErrorMore, loadMoreErrorMessage } = usePokemonStore(
    useShallow((state) => ({
      isLoadingMore: state.loadingMoreStage.isLoading,
      isErrorMore: state.loadingMoreStage.isError,
      loadMoreErrorMessage: state.loadingMoreStage.errorMessage,
    })),
  )

  const items = usePokemonStore((state) => state.items)
  const fetchPokemonList = usePokemonStore((state) => state.fetchPokemonList)
  const fetchNextPage = usePokemonStore((state) => state.fetchNextPage)

  useEffect(() => {
    void fetchPokemonList()
  }, [fetchPokemonList])

  const { setSentinelRef } = useIntersectionObserver({
    fetchMoreFn: fetchNextPage,
    isLoading: isLoading || isLoadingMore,
  })

  const isEmptyList = items.length === 0

  if (isLoading || isError || isEmptyList) {
    return (
      <div className="pokemon-list__centered">
        <LoadStatus
          isLoading={isLoading}
          isError={isError}
          isEmpty={isEmptyList}
          loadMessage="Loading pokemon..."
          errorMessage={appendTextPart(
            'Failed to load pokemon',
            loadErrorMessage,
          )}
          emptyMessage="No pokemon found"
          retry={fetchPokemonList}
        />
      </div>
    )
  }

  return (
    <>
      <div className="pokemon-list__wrapper">
        <ul className="pokemon-list">
          {items.map((pokemon) => (
            <Dialog.Trigger
              key={pokemon.id}
              handle={pokemonDetailsHandle}
              payload={pokemon}
              nativeButton={false}
              render={<li />}
            >
              <PokemonCard pokemon={pokemon} />
            </Dialog.Trigger>
          ))}
        </ul>

        <LoadMoreStatus
          isLoading={isLoadingMore}
          isError={isErrorMore}
          errorMessage={appendTextPart(
            'Failed to load more pokemon',
            loadMoreErrorMessage,
          )}
          retry={fetchNextPage}
        />

        {!isErrorMore && (
          <div ref={setSentinelRef} className="pokemon-list__sentinel" />
        )}
      </div>

      <PokemonDetailModal handle={pokemonDetailsHandle} />
    </>
  )
}
