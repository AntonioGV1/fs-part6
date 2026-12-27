import { createContext, useState, useRef } from 'react'

const NotificationContext = createContext()

export default NotificationContext

export const NotificationContextProvider = (props) => {
    const [message, setMessage] = useState('')
    const timeoutId = useRef()

    const showNotification = (text) => {
        clearTimeout(timeoutId.current)
        setMessage(text)
        timeoutId.current = setTimeout(() => {
            setMessage('')
        }, 5000)
    }

    return (
        <NotificationContext.Provider value={{ message, showNotification }}>
            {props.children}
        </NotificationContext.Provider>
    )
}