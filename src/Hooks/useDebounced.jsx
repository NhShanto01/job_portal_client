import { useEffect, useState } from 'react';

// waits until the value stops changing, so typing does not send a request per letter
const useDebounced = (value, delay = 400) => {
    const [settled, setSettled] = useState(value);
    useEffect(() => {
        const timer = setTimeout(() => setSettled(value), delay);
        return () => clearTimeout(timer);
    }, [value, delay]);
    return settled;
};

export default useDebounced;
