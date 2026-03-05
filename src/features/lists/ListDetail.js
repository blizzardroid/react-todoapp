import AddTodo from "../todos/AddTodo";
import TodoList from "../todos/TodoList";
import { useParams, useSearchParams } from "react-router-dom";

export default function ListDetails(){
    const { listId } = useParams();
    const [searchParams] = useSearchParams();
    const listName = searchParams.get('listName');

    return (
        <div>
            <h2>List Details</h2>
            <p>This is the list details page for {listId} AND {listName}</p>

            <AddTodo  listId =  {listId}/>
            <TodoList listId =  {listId}/>
        </div>
)
}