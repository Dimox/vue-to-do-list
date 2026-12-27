import type { ToDoItem } from '@/types'

export const sortToDos = (items: ToDoItem[]) => {
  return items.sort((a, b) => {
    if (a.checked && !b.checked) return 1
    if (!a.checked && b.checked) return -1

    if (!a.checked && a.pinned && !b.pinned) return -1
    if (!a.checked && !a.pinned && b.pinned) return 1

    return 0
  })
}

export const makeSelectedTextBold = (text: string) => {
  const selectedText = window.getSelection()?.toString()

  if (!selectedText) return text

  return text.replace(selectedText, `**${selectedText}**`)
}

export const debounce = <T extends unknown[], U>(
  callback: (...args: T) => PromiseLike<U> | U,
  milliseconds: number = 700,
) => {
  let timer: ReturnType<typeof setTimeout> | undefined

  return (...args: T): Promise<U> => {
    if (timer) clearTimeout(timer)

    return new Promise(resolve => {
      timer = setTimeout(() => resolve(callback(...args)), milliseconds)
    })
  }
}
