import { useState } from "react"

const useForm = <T,> (init: T): 
[T, (e: React.ChangeEvent<HTMLInputElement>) => any, (callback: () => void) => (e: React.FormEvent<HTMLFormElement>) => any] => {
    const [values, setVal] = useState <T> (init);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setVal({...values, [name]: value});
    };

    const handleSubmit = (callback: () => void) => (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        callback();
    }

    return [ values, handleChange, handleSubmit ];
}

export default useForm