import {
    createBrowserRouter,
    Route
   
} from 'react-router-dom';
import App from '../App';
import TodoList from '../features/todos/TodoList';
import Lists from '../features/lists/Lists';
import AddList from '../features/lists/AddList';
import ListDetail from '../features/lists/ListDetail';
import {Login} from "../features/auth/Login";
import {Register} from "../features/auth/Register";
import ProtectedRoute from "../app/components/ProtectedRoute";


const router = createBrowserRouter([
    {
        path: '/',
        element: <App/>,
    children:[
    {
        path: 'todos',
        element: <ProtectedRoute><TodoList/></ProtectedRoute>
    },
    {
        path: 'lists',
        element: <div>   <ProtectedRoute><AddList/><Lists/></ProtectedRoute> </div>,
    },
    {
        path: 'lists/:listId',
        element: <ProtectedRoute> <ListDetail/>, </ProtectedRoute>
    },
    {
        path: 'login',
        element: <Login/>,
    },
    {
        path: 'register',
        element: <Register/>,
    }
]
    }
]);
export default router;