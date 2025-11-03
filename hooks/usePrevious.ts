import { useEffect, useState } from "react"

const usePrevious = <T,> (init1: T, init2: T, delay: number): [T, T, (e: React.ChangeEvent <HTMLInputElement>) => void] => {
    const [prev, setPrev] = useState <T> (init1);
    const [debounce, setDebounce] = useState <T> (init2);

    useEffect(() => {
        const myTimeout = setTimeout(() => {
            setDebounce(prev);
        }, delay);

        return () => clearTimeout(myTimeout) ;
    }, [prev]);

    const handlePrev = (e: React.ChangeEvent <HTMLInputElement>) => {
        setPrev(e.target.value as T);
    };

    return [ prev, debounce, handlePrev ];
}

export default usePrevious