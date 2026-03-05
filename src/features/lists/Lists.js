import ListItem from "./ListItem";
import {useGetListsQuery} from "./listsApi";
import {Error} from "../../app/components/Error";

const Lists = () =>{
    const {data, error, isLoading} = useGetListsQuery();

    if(isLoading) return <p>Loading...</p>
    if(error){
        return <Error> {error.data?.message || 'Errore'} </Error>
    }

    // Gestione risposta: data.data è l'array delle liste
    const lists = data.lists;

    return (
        <div>
            <h2>Your Lists:</h2>
            {lists.length?
            <ul className='list-group'>
                {lists.map(list => <ListItem key={list.id} list={list} />)}
            </ul>
             : (
                <p>You have no lists yet. Create one to get started!</p>
            )}

        </div>
    )
}

export default Lists;