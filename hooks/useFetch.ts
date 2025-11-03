import axios from "axios";
import { useEffect, useState } from "react"

export const useFetch = (url: string): [any, boolean] => {
    const [isLoading, setIsLoading] = useState <boolean> (false);
    const [data, setData] = useState <any> (null);

    useEffect(() => {
        (async () => {
            setIsLoading(true);
            try {
                const res = await axios.get(url);
                const d = await res.data;
                setData(d);
            } catch (error) {
                console.log(error);
            } finally {
                setIsLoading(false);
            }
        })();
    }, []);

    return [data, isLoading];
}