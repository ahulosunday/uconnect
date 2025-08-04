import {useState } from 'react';
import {useIdleTimer} from 'react-idle-timer'

export default function useIdle({
    
    onIdle,
    idleTime = 1
}){
    const [isIdle, setIsIdle] = useState();

    const handleOnIdle = event => {
        setIsIdle(true);
        const idletime = event
        const activetime = getLastActiveTime()
        onIdle()
    }

    const {getRemainingTime, getLastActiveTime} = useIdleTimer({
        timeout: 5000 * 60 * idleTime,
        onIdle: handleOnIdle,
        debounce: 500
    })

    return {
        getRemainingTime,
        getLastActiveTime,
        isIdle
    }
}