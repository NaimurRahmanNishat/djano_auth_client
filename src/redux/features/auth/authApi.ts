import { baseApi } from "../../api/baseApi";


const authApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        register: builder.mutation({
            query: (userData) => ({
                url: 'register/', 
                method: 'POST',
                body: userData,
            }),
        }),

        login: builder.mutation({
            query: (credentials) => ({
                url: 'login/',
                method: 'POST',
                body: credentials,
            }),
        }),

        getProfile: builder.query({
            query: () => 'profile/',
            providesTags: ['Auth'],
        }),

        logout: builder.mutation({
            query: () => ({
                url: 'logout/',
                method: 'POST',
            }),
            invalidatesTags: ['Auth'],
        }),
    }),
});


export const { useRegisterMutation, useLoginMutation, useGetProfileQuery, useLogoutMutation } = authApi;
