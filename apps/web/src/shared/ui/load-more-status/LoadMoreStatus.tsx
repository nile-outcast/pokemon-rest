import { isDefined } from 'typescript-extended-types'

import { Button } from '@/shared/ui/button'

import './LoadMoreStatus.css'

type LoadMoreStatusProps = {
  tag?: 'li' | 'div'
  isLoading: boolean
  isError: boolean
  loadingMessage?: string
  errorMessage: string
  retry?: VoidFunction
}

/**
 * Состояние дозагрузки в конце списка: текст загрузки либо ошибка
 * с кнопкой повтора.
 */
export function LoadMoreStatus({
  tag: Tag = 'div',
  isLoading,
  isError,
  loadingMessage = 'Loading...',
  errorMessage,
  retry,
}: LoadMoreStatusProps) {
  if (isLoading) {
    return <Tag className="load-more-status__text">{loadingMessage}</Tag>
  }

  if (isError) {
    return (
      <Tag className="load-more-status__error">
        <p className="load-more-status__text">{errorMessage}</p>
        {isDefined(retry) && <Button onClick={retry}>Load more</Button>}
      </Tag>
    )
  }

  return null
}
