import { useState } from 'react'

import { encodePuzzle, isValidPuzzleWord } from '../../lib/words'
import { BaseModal } from './BaseModal'

type Props = {
  isOpen: boolean
  handleClose: () => void
}

export const SetPuzzleModal = ({ isOpen, handleClose }: Props) => {
  const [word, setWord] = useState('')
  const [error, setError] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValidPuzzleWord(word)) {
      setError('Pick a real 5-letter word')
      return
    }
    window.location.href = window.location.pathname + '?w=' + encodePuzzle(word)
  }

  return (
    <BaseModal title="Set a puzzle" isOpen={isOpen} handleClose={handleClose}>
      <form onSubmit={submit} className="mt-4">
        <p className="text-sm text-gray-500 dark:text-gray-300">
          Type a secret word, then pass the phone over.
        </p>
        <input
          type="password"
          autoFocus
          autoComplete="off"
          maxLength={5}
          value={word}
          // keep the game's keyboard listener from typing into the grid
          onKeyUp={(e) => e.stopPropagation()}
          onChange={(e) => {
            setWord(e.target.value.replace(/[^a-zA-Z]/g, ''))
            setError('')
          }}
          className="mt-3 w-full rounded-md border border-gray-300 px-3 py-2 text-center text-2xl uppercase tracking-widest dark:bg-slate-700 dark:text-white"
        />
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          className="mt-4 w-full rounded-md bg-indigo-600 px-4 py-2 text-base font-medium text-white hover:bg-indigo-700"
        >
          Start
        </button>
      </form>
    </BaseModal>
  )
}
