import { useState } from "react";
import { useCreateTodoMutation } from "./todosApi";
import { Error } from "../../app/components/Error";

const AddTodo = ({listId}) =>{
    const [name, setName] = useState('');
    const [createTodo] = useCreateTodoMutation();
    const [error, setError] = useState(null);

    const handleAddTodo = async (e) => {
        e.preventDefault();
        const todoName = name.trim();
        if (!todoName){
            return;
        }

        const newTodo = {
            name: todoName,
            list_id: parseInt(listId),
            completed: false
        };

        try {
            await createTodo(newTodo).unwrap();
            setName('');
            setError(null);
        } catch (err) {
            console.error('Errore nella creazione del todo:', err);
            setError(err.data?.message || 'Errore nella creazione del todo');
        }
    };

    return (
        <form className="input-group mb-3" onSubmit={handleAddTodo}>
            <input className="form-control" value={name}
                   onChange={(e) => setName(e.target.value)}
                   placeholder="Add todo"/>
            <button className="btn btn-primary" type="submit">
                ADD TODO <i className="bi bi-plus-circle"></i>
            </button>
            {error ? <Error>{error}</Error> : null}
        </form>
    );
}
export default AddTodo;