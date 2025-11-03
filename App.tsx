// https://jsonplaceholder.typicode.com/posts

import { useFetch } from "./hooks/useFetch";
import useForm from "./hooks/useForm";
import { useLocalStorage } from "./hooks/useLocalStorage";
import usePrevious from "./hooks/usePrevious";

interface Props {
  name: string;
  email: string;
}

const App = () => {
  const [ data, handleChannge, handleSubmit ] = useForm <Props> ({ name: "", email: "" })
  const [ data1, data2, handlePrev ] = usePrevious <string> ('', '', 500);
  const handleStorage = useLocalStorage();
  const [ data3, isLoading ] = useFetch('https://jsonplaceholder.typicode.com/posts');

  const onSubmit = () => {
    console.log(data);
  }

  return (
    <>
      Custom Hooks in Action <br />
      <h2>Form handling</h2>

      <form onSubmit={handleSubmit(onSubmit)} >
        <input type="text" name="name" placeholder="User Name" onChange={handleChannge} required />
        <input type="email" name="email" placeholder="Email, @" onChange={handleChannge} required /> 
        <input type="submit" value="Submit" />
      </form> <br />

      <h2>Debounced Input Example</h2>
      <input type="text" placeholder="Type to debounce" onChange={handlePrev} />
      <p>Debounced Value: {data2}</p> 
      <p>Previous Value: {data1}</p> 
      
      <h2>LocalStorage</h2>
      <input type="text" onChange={handleStorage} />

      <h2>Fetch Data</h2>
      {isLoading ? (
        <h2>Loading...</h2>
      ) : (
        <div>
          
          {'['}
          <br />
            {data3.map((item: any) => (
              <div className="ml-[20px]">
                {'{'} <br />
                  <div className="ml-[20px]">
                    "userId": {item.userId}, <br />
                    "id": {item.id}, <br />
                    "title": {item.title}, <br />
                    "body": {item.body}, <br />
                  </div>
                {'}'},
              </div> 
            ))}
          {']'}
        </div>
      )}
    </>
  )
}

export default App