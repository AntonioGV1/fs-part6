import { useAnecdoteActions } from '../store'
import { useNotificationActions } from '../notificationStore'

const AnecdoteForm = () => {
    const { add } = useAnecdoteActions()
    const { showNotification } = useNotificationActions()

    const addAnecdote = (e) => {
        e.preventDefault()
        const content = e.target.anecdote.value
        add(content)
        showNotification(`You created '${content}'`)
        e.target.reset()
    }

    return (
        <div>
            <h2>create new</h2>
            <form onSubmit={addAnecdote}>
                <div>
                    <input data-testid="new" name="anecdote" />
                </div>
                <button>create</button>
            </form>
        </div>
    )
}

export default AnecdoteForm