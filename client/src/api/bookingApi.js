import { apiSlice } from './apiSlice.js'

export const bookingApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createBooking: builder.mutation({
      query: (payload) => ({
        url: '/bookings',
        method: 'POST',
        data: payload,
      }),
      invalidatesTags: ['Bookings'],
    }),
    getMyBookings: builder.query({
      query: () => ({
        url: '/bookings/me',
        method: 'GET',
      }),
      providesTags: ['Bookings'],
    }),
    getAdminBookings: builder.query({
      query: (params) => ({
        url: '/admin/bookings',
        method: 'GET',
        params,
      }),
      providesTags: ['Bookings'],
    }),
    updateAdminBooking: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/admin/bookings/${id}`,
        method: 'PUT',
        data: payload,
      }),
      invalidatesTags: ['Bookings', 'Profile', 'Notifications', 'Dashboard'],
    }),
    getBookingMessages: builder.query({
      query: (id) => ({
        url: `/bookings/${id}/messages`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Bookings', id }],
    }),
    sendBookingMessage: builder.mutation({
      query: ({ id, message }) => ({
        url: `/bookings/${id}/messages`,
        method: 'POST',
        data: { message },
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Bookings', id },
        'Notifications',
      ],
    }),
  }),
})

export const {
  useCreateBookingMutation,
  useGetMyBookingsQuery,
  useGetAdminBookingsQuery,
  useUpdateAdminBookingMutation,
  useGetBookingMessagesQuery,
  useSendBookingMessageMutation,
} = bookingApi
