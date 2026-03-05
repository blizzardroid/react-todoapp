import { useState } from 'react';
import { useUpdateTodoMutation, useDeleteTodoMutation } from './todosApi';
import { Error } from '../../app/components/Error';

const TodoItem = ({todo}) =>{
    const [updateTodo] = useUpdateTodoMutation();
    const [deleteTodo] = useDeleteTodoMutation();
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(todo.name);
    const [error, setError] = useState(null);

    const handleToggle = async () => {
        try {
            await updateTodo({
                id: todo.id,
                completed: !todo.completed
            }).unwrap();
            setError(null);
        } catch (err) {
            console.error('Errore nel toggle del todo:', err);
            setError(err.data?.message || 'Errore nell\'aggiornamento');
        }
    }

    const handleRemove = async () => {
        try {
            await deleteTodo(todo.id).unwrap();
            setError(null);
        } catch (err) {
            console.error('Errore nella rimozione del todo:', err);
            setError(err.data?.message || err.message || 'Errore nella rimozione');
        }
    }
    const handleEdit = () => {
        setIsEditing(true);
    }
    const handleCancel = () => {
        setName(todo.name);
        setIsEditing(false);
    }

    const handleSave = async () => {
        try {
            await updateTodo({
                id: todo.id,
                name: name
            }).unwrap();
            setIsEditing(false);
            setError(null);
        } catch (err) {
            console.error('Errore nel salvataggio del todo:', err);
            setError(err.data?.message || 'Errore nel salvataggio');
        }
    }

    const spanStyle = { textDecoration: todo.completed ? 'line-through' : '' };
    const checkboxStyle = todo.completed ? 'bi-check-square' : 'bi-square';

    return (
        <>
            {error && <Error>{error}</Error>}
            <li className="list-group-item d-flex align-items-center justify-content-between"
                key={todo.id}>
                <span style={spanStyle}>
                    <button className="btn" onClick={handleToggle}>
                        <i className={`bi ${checkboxStyle}`}> </i>
                    </button>
                    {isEditing ? (
                        <input value={name} onChange={e => setName(e.target.value)}
                               className="form-control d-inline w-auto mx-2"/>
                    ) : (
                        todo.name
                    )}
                </span>
                <div>
                    {!isEditing ? (
                        <>
                            <button className="btn btn-primary me-2" onClick={handleEdit} title="Edit todo">
                                <i className="bi bi-pencil"></i>
                            </button>
                            <button onClick={handleRemove} className="btn btn-danger" title="Remove todo">
                                <i className="bi h4 bi-trash"></i>
                            </button>
                        </>
                    ) : (
                        <>
                            <button className="btn btn-success btn-sm me-2" onClick={handleSave}>Save</button>
                            <button className="btn btn-secondary btn-sm" onClick={handleCancel}>Cancel</button>
                        </>
                    )}
                </div>
            </li>
        </>
    )
}
export default TodoItem;