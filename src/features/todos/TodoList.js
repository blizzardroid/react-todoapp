import TodoItem from "./TodoItem";
import { useGetTodosQuery } from "./todosApi";
import { Error } from "../../app/components/Error";

const TodoList = ({listId}) =>{
    const {data, error, isLoading} = useGetTodosQuery(listId);

    if(isLoading) return <p>Loading todos...</p>
    if(error){
        return <Error> {error.data?.message || 'Errore nel caricamento dei todos'} </Error>
    }

    const todos = data?.todos || [];

    return (
        <div>
            {todos.length ? (
                <ul className='list-group'>
                    {todos.map(todo => <TodoItem key={todo.id} todo={todo} />)}
                </ul>
            ) : (
                <p>No todos yet. Add one to get started!</p>
            )}
        </div>
    )
}
export default TodoList;