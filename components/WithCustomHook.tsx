import useFetch from "../hooks/useFetch"

const WithCustomHook = () => {
    const [data, loading, error] = useFetch <[any, boolean, any]> ('https://jsonplaceholder.typicode.com/todos');

    if (loading) {
        return <h1>Loading...</h1>
    } 
    if (error) {
        return <p className="text-red-500">{error}</p>
    }

    return (
        <ul>
            {data?.map((item: any) => (
                <li key={item.id}>  
                    {item.id}: {item.title}
                </li>
            ))}
        </ul>
    )
}

export default WithCustomHook