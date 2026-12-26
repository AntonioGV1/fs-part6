import { useAnecdotes, useAnecdoteActions } from '../store'
import { useNotificationActions } from '../notificationStore'

const AnecdoteList = () => {
    const anecdotes = useAnecdotes()
    const { vote } = useAnecdoteActions()
    const { showNotification } = useNotificationActions()

    const sorted = anecdotes.toSorted((a, b) => b.votes - a.votes)

    const handleVote = (anecdote) => {
        vote(anecdote.id)
        showNotification(`You voted '${anecdote.content}'`)
    }

    return (
        <div>
            {sorted.map((anecdote) => (
                <div key={anecdote.id}>
                    <div>{anecdote.content}</div>
                    <div>
                        has {anecdote.votes}
                        <button onClick={() => handleVote(anecdote)}>vote</button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default AnecdoteList