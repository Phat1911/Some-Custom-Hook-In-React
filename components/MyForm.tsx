import useForm from "../hooks/useForm"

interface FormProps {
    name: string;
    email: string;
}

const MyForm = () => {
    const [values, handleChange, handleSubmit, submitted] = useForm <FormProps> ({ name: "", email: "", });

    const onSubmit = () => {
        console.log(values);
    }

    return !submitted ? (
        <form onSubmit={handleSubmit(onSubmit)}> 
            <input type="text" name="name" placeholder="Name" onChange={handleChange} /> <br />
            <input type="email" name="email" placeholder="Email, @" onChange={handleChange} /> <br />
            <input type="submit" value="Submit" />
        </form>
    ) : (
        <h2>Thank for submitting your information</h2>
    ) 
    
}

export default MyForm