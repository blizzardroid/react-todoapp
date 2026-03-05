import { useNavigate } from 'react-router-dom';
import { useUpdateListMutation, useDeleteListMutation} from "./listsApi";

import {useState} from "react";

const ListItem = ({ list }) => {

    const [error, setError] = useState(null);
    const [deleteList] = useDeleteListMutation();
    const [updateList] = useUpdateListMutation();
    const [name, setName] = useState(list.name);
    const [isEditing, setIsEditing] = useState(false);
    const navigate = useNavigate();
    const handleNavigate = () => {
        navigate(`/lists/${list.id}?listName=${encodeURIComponent(list.name)}`);
    };


    const handleRemove = async (e) => {
        try {
            await deleteList(list.id).unwrap();
        }catch (err) {
            setError(error.message)
        }
    };
    const handleEdit = (e) => {
        setIsEditing(true);

    };
    const handleCancel = (e) => {
        setName(list.name);
        setIsEditing(false);
    };
    const handleSave = async (e) => {
        try {
            await updateList({id: list.id, name}).unwrap();
        }catch (err) {
            setError(err.message)
        }
        setIsEditing(false);
    };
    return (
        <li className="list-group-item d-flex align-items-center justify-content-between">
            <div>
                {isEditing ? (
                    <input value={name} onChange={ e=> setName(e.target.value)}/>
                    ):(
                        <>
                        <strong>{name}</strong>
                        <small> Created at: {list.created_at}</small>
                        </>
                    )}
            </div>
            <div>
                { !isEditing ? (<>
                <button className="btn me-3 btn-primary" onClick={handleEdit} title="Edit list">
                    <i className="bi bi-pencil"></i>
                </button>
                <button className="btn me-3 btn-success" onClick={handleNavigate} title="View todos">
                    <i className="bi bi-info-square"></i>
                </button>
                <button className="btn btn-danger" onClick={handleRemove} title="Rimuovi list">
                    <i className="bi bi-trash"></i>
                </button>
                </>) : (
                    <>
                    <button className="bnt btn-primary me-2 btn-sm" onClick={handleSave}> Save</button>
                    <button className="bnt btn-secondary btn-sm" onClick={handleCancel}> Cancel</button>
                    </>
                )}
            </div>
        </li>
    )

}
export default ListItem;