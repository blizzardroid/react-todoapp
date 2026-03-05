import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";

const listsApi = createApi({
    reducerPath: 'lists',
    baseQuery: fetchBaseQuery({
        baseUrl: process.env.REACT_APP_API_BASE_URL + '/lists',
        credentials: 'include',
        prepareHeaders: (headers, { getState }) => {
            const token = getState().auth.token;
            if (token) {
                headers.set('Authorization', 'Bearer ' + token);
            }
            return headers;
        }
    }),
    tagTypes: ['List'],
    endpoints: (builder) => ({
        getLists: builder.query({
            query: () => '',
            transformResponse: (response) => ({
                lists: response.data,
                success: response.success,
                message: response.message
            }),
            providesTags: ['List']
        }),
        getList: builder.query({
            query: (id) => `/${id}`,
            providesTags:['List']
        }),
        createList: builder.mutation({
            query: (newList) => ({
              url: '',
              method: 'POST',
              body: newList,
            }),
            invalidatesTags: ['List']
        }),
        updateList: builder.mutation({
            query: ({id, ...listObj}) => ({
              url: '/' + id,
              method: 'PATCH',
              body: listObj,
            }),
            invalidatesTags: ['List']
        }),
        deleteList: builder.mutation({
            query: (id) => ({
              url: '/' + id,
              method: 'DELETE'
            }),
            transformResponse: (response) => response?.data || { success: true },
            invalidatesTags: ['List']
        })
    })
});

export default listsApi;
export const {useGetListsQuery, useGetListQuery, useDeleteListMutation, useUpdateListMutation, useCreateListMutation} = listsApi;
