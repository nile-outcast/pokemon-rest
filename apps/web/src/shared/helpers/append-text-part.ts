import { isDefined, type Maybe } from 'typescript-extended-types'

const DEFAULT_SEPARATOR = ': '

/**
 * Присоединяет необязательную текстовую часть к базовому тексту через
 * разделитель (по умолчанию `': '`).
 *
 * Пропускает `null`/`undefined` и пустую строку, чтобы не оставался висячий
 * разделитель:
 *
 * ```ts
 * appendTextPart('Failed to load', 'timeout')
 * // → 'Failed to load: timeout'
 *
 * appendTextPart('Failed to load', '')
 * // → 'Failed to load'
 *
 * appendTextPart('Failed to load', null)
 * // → 'Failed to load'
 * ```
 *
 * Использует `Maybe<string>` на входе: совместим с `Nullable` из стора
 * и с опциональными полями, где встречается `undefined`.
 * Проверка `part.length > 0` отсекает пустую строку — это проверка
 * содержимого, а не отсутствующего значения, поэтому не противоречит
 * правилу про гварды.
 */
export const appendTextPart = (
  base: string,
  part: Maybe<string>,
  separator: string = DEFAULT_SEPARATOR,
): string =>
  isDefined(part) && part.length > 0 ? `${base}${separator}${part}` : base
