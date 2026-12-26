import { describe, it, expect, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'

// servicio falso: la prueba no llama al servidor real
vi.mock('./services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  }
}))

import anecdoteService from './services/anecdotes'
import { useAnecdotes, useAnecdoteActions } from './store'

describe('anecdote store', () => {
  it('initialize loads anecdotes from the backend', async () => {
    const mockAnecdotes = [{ id: '1', content: 'Test', votes: 0 }]
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    const { result } = renderHook(() => useAnecdoteActions())

    await act(async () => {
        await result.current.initialize()
    })

    const { result: anecdotes } = renderHook(() => useAnecdotes())
    expect(anecdotes.current).toEqual(mockAnecdotes)
  })
})