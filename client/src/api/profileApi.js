import { apiSlice } from './apiSlice.js'

export const profileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getMyProfile: builder.query({
      query: () => ({
        url: '/profile/me',
        method: 'GET',
      }),
      providesTags: ['Profile'],
    }),
    updateMyProfile: builder.mutation({
      query: (payload) => ({
        url: '/profile/me',
        method: 'PATCH',
        data: payload,
      }),
      invalidatesTags: ['Profile'],
    }),
    getMyNotifications: builder.query({
      query: () => ({
        url: '/notifications/me',
        method: 'GET',
      }),
      providesTags: ['Notifications'],
    }),
    markNotificationRead: builder.mutation({
      query: (id) => ({
        url: `/notifications/${id}/read`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Notifications', 'Profile'],
    }),
  }),
})

export const {
  useGetMyProfileQuery,
  useUpdateMyProfileMutation,
  useGetMyNotificationsQuery,
  useMarkNotificationReadMutation,
} = profileApi
