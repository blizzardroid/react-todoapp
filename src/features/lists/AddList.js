import { useState } from "react";
import {useCreateListMutation } from "./listsApi";
import {Error} from "../../app/components/Error";// id incrementale per evitare Math.random()

const AddList = () =>{
    const [name, setName] = useState('');
    const [createList] = useCreateListMutation();
    const [error, setError] = useState(null);

    const handleAddList = async (e) => {
        e.preventDefault();
        const listName = name.trim();
        if (!listName){
            return;
        }
        const newList = { name: listName };
        try {
            await createList(newList).unwrap();
            setError(null);
        }catch (err) {
            console.error('Errore nella creazione della lista:', err);
            setError(err.data?.message || 'Errore nella creazione della lista');
        }
        setName('');
    };

    return (
        <form className="input-group mb-3" onSubmit={handleAddList}>
            <input className="form-control" value={name}
                   onChange={(e) => setName(e.target.value)}
            placeholder="Add list"/>
            <button className="btn btn-primary" type="submit" >
                ADD LIST
                <i className="bi bi-plus-circle"></i>
            </button>
            {error ? <Error>{error}</Error> : null}
        </form>
    );
}
export default AddList;