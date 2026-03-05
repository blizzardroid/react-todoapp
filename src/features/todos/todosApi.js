import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";

const todosApi = createApi({
    reducerPath: 'todos',
    baseQuery: fetchBaseQuery({
        baseUrl: process.env.REACT_APP_API_BASE_URL + '/todos',
        credentials: 'include',
        prepareHeaders: (headers, { getState }) => {
            const token = getState().auth.token ?? localStorage.getItem('token');
            console.log('Token in updateTodo:', token);
            if (token) {
                headers.set('Authorization', 'Bearer ' + token);
            }
            return headers;
        }
    }),
    tagTypes: ['Todo'],
    endpoints: (builder) => ({
        getTodos: builder.query({
            query: (listId) => (listId ? `?listId=${listId}` : ''),
            transformResponse: (response) => ({
                todos: response.data,
                success: response.success,
                message: response.message,
                error: response.error
            }),
            providesTags: ['Todo']
        }),
        getTodo: builder.query({
            query: (id) => `/${id}`,
            transformResponse: (response) => ({
                todo: response.data,
                success: response.success,
                message: response.message
            }),
            providesTags: ['Todo']
        }),
        createTodo: builder.mutation({
            query: (newTodo) => ({
                url: '',
                method: 'POST',
                body: newTodo,
            }),
            transformResponse: (response) => response.data,
            invalidatesTags: ['Todo']
        }),
        updateTodo: builder.mutation({
            query: ({id, ...todoObj}) => ({
                url: '/' + id,
                method: 'PATCH',
                body: todoObj,
            }),
            transformResponse: (response) => response.data,
            invalidatesTags: ['Todo']
        }),
        deleteTodo: builder.mutation({
            query: (id) => ({
                url: '/' + id,
                method: 'DELETE'
            }),
            transformResponse: (response) => response?.data || { success: true },
            invalidatesTags: ['Todo']
        })
    })
});

export default todosApi;
export const {
    useGetTodosQuery,
    useGetTodoQuery,
    useCreateTodoMutation,
    useUpdateTodoMutation,
    useDeleteTodoMutation
} = todosApi;

