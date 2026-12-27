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
  it('returns anecdotes sorted by votes', async () => {
    const mockAnecdotes = [
      { id: '1', content: 'Test A', votes: 5 },
      { id: '2', content: 'Test B', votes: 10 },
      { id: '3', content: 'Test C', votes: 3 }
    ]
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    const { result } = renderHook(() => useAnecdoteActions())
    await act(async () => {
      await result.current.initialize()
    })

    const { result: anecdotes } = renderHook(() => useAnecdotes())
    const votes = anecdotes.current.map(a => a.votes)
    expect(votes).toEqual([10, 5, 3])
  })
  it('returns only the anecdotes that match the filter', async () => {
    const mockAnecdotes = [
      { id: '1', content: 'clean code', votes: 1 },
      { id: '2', content: 'testing is good', votes: 2 },
      { id: '3', content: 'code review', votes: 3 }
    ]
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    const { result } = renderHook(() => useAnecdoteActions())
    await act(async () => {
      await result.current.initialize()
      result.current.setFilter('code')
    })

    const { result: anecdotes } = renderHook(() => useAnecdotes())
    const contents = anecdotes.current.map(a => a.content)
    expect(contents).toEqual(['code review', 'clean code'])
  })
  it('voting increases the number of votes', async () => {
    const anecdote = { id: '1', content: 'Test', votes: 0 }
    anecdoteService.getAll.mockResolvedValue([anecdote])
    anecdoteService.update.mockResolvedValue({ ...anecdote, votes: 1 })

    const { result } = renderHook(() => useAnecdoteActions())
    await act(async () => {
      result.current.setFilter('') 
      await result.current.initialize()
      await result.current.vote(anecdote.id)
    })

    const { result: anecdotes } = renderHook(() => useAnecdotes())
    expect(anecdotes.current[0].votes).toBe(1)
  })
})