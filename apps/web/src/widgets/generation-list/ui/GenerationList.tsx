import { useEffect } from 'react'
import { useShallow } from 'zustand/shallow'

import { useGenerationStore } from '@/entities/generation'
import { appendTextPart } from '@/shared/helpers/append-text-part'
import { useIntersectionObserver } from '@/shared/hooks/use-intersection-observer'
import { LoadMoreStatus } from '@/shared/ui/load-more-status'
import { LoadStatus } from '@/shared/ui/load-status'

import { GenerationCard } from './GenerationCard'

import './GenerationList.css'

export function GenerationList() {
  const { isLoading, isError, loadErrorMessage } = useGenerationStore(
    useShallow((state) => ({
      isLoading: state.loadingStage.isLoading,
      isError: state.loadingStage.isError,
      loadErrorMessage: state.loadingStage.errorMessage,
    })),
  )

  const { isLoadingMore, isErrorMore, loadMoreErrorMessage } =
    useGenerationStore(
      useShallow((state) => ({
        isLoadingMore: state.loadingMoreStage.isLoading,
        isErrorMore: state.loadingMoreStage.isError,
        loadMoreErrorMessage: state.loadingMoreStage.errorMessage,
      })),
    )

  const items = useGenerationStore((state) => state.items)
  const fetchGenerationList = useGenerationStore(
    (state) => state.fetchGenerationList,
  )
  const fetchNextPage = useGenerationStore((state) => state.fetchNextPage)

  useEffect(() => {
    void fetchGenerationList()
  }, [fetchGenerationList])

  const { setSentinelRef } = useIntersectionObserver({
    fetchMoreFn: fetchNextPage,
    isLoading: isLoading || isLoadingMore,
  })

  const isEmptyList = items.length === 0

  if (isLoading || isError || isEmptyList) {
    return (
      <div className="generation-list__centered">
        <LoadStatus
          isLoading={isLoading}
          isError={isError}
          isEmpty={isEmptyList}
          loadMessage="Loading generations..."
          errorMessage={appendTextPart(
            'Failed to load generations',
            loadErrorMessage,
          )}
          emptyMessage="No generations found"
          retry={fetchGenerationList}
        />
      </div>
    )
  }

  return (
    <ul className="generation-list">
      {items.map((generation) => (
        <li key={generation.id}>
          <GenerationCard generation={generation} />
        </li>
      ))}

      <LoadMoreStatus
        tag="li"
        isLoading={isLoadingMore}
        isError={isErrorMore}
        errorMessage={appendTextPart(
          'Failed to load more generations',
          loadMoreErrorMessage,
        )}
        retry={fetchNextPage}
      />

      {!isErrorMore && (
        <li ref={setSentinelRef} className="generation-list__sentinel" />
      )}
    </ul>
  )
}
