import { apiSlice } from './apiSlice.js'

export const adminApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardSummary: builder.query({
      query: () => ({
        url: '/admin/dashboard/summary',
        method: 'GET',
      }),
      providesTags: ['Dashboard'],
    }),
    getAdminUsers: builder.query({
      query: (params) => ({
        url: '/admin/dashboard/users',
        method: 'GET',
        params,
      }),
      providesTags: ['Users'],
    }),
    getAdminTreks: builder.query({
      query: (params) => ({
        url: '/admin/treks',
        method: 'GET',
        params: { includeInactive: true, ...params },
      }),
      providesTags: ['Treks'],
    }),
    createAdminTrek: builder.mutation({
      query: (payload) => ({
        url: '/admin/treks',
        method: 'POST',
        data: payload,
      }),
      invalidatesTags: ['Treks', 'Dashboard'],
    }),
    updateAdminTrek: builder.mutation({
      query: ({ id, formData, ...payload }) => ({
        url: `/admin/treks/${id}`,
        method: 'PUT',
        data: formData || payload,
      }),
      invalidatesTags: ['Treks', 'Dashboard'],
    }),
    deleteAdminTrek: builder.mutation({
      query: (id) => ({
        url: `/admin/treks/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Treks', 'Dashboard'],
    }),
    getAdminRegions: builder.query({
      query: (params) => ({
        url: '/admin/regions',
        method: 'GET',
        params,
      }),
      providesTags: ['Regions'],
    }),
    createAdminRegion: builder.mutation({
      query: (payload) => ({
        url: '/admin/regions',
        method: 'POST',
        data: payload,
      }),
      invalidatesTags: ['Regions', 'Dashboard'],
    }),
    updateAdminRegion: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/admin/regions/${id}`,
        method: 'PUT',
        data: payload,
      }),
      invalidatesTags: ['Regions', 'Dashboard'],
    }),
    deleteAdminRegion: builder.mutation({
      query: (id) => ({
        url: `/admin/regions/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Regions', 'Dashboard'],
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
      query: ({ id, formData, payload, ...rest }) => ({
        url: `/admin/bookings/${id}`,
        method: 'PUT',
        data: payload || formData || rest,
      }),
      invalidatesTags: ['Bookings', 'Profile', 'Notifications', 'Dashboard'],
    }),
    getPaymentsAdmin: builder.query({
      query: (params) => ({
        url: '/admin/payments',
        method: 'GET',
        params,
      }),
      providesTags: ['Payments'],
    }),
    getAdminReviews: builder.query({
      query: (params) => ({
        url: '/admin/reviews',
        method: 'GET',
        params,
      }),
      providesTags: ['Reviews'],
    }),
    getAdminInquiries: builder.query({
      query: (params) => ({
        url: '/admin/inquiries',
        method: 'GET',
        params,
      }),
      providesTags: ['Inquiries'],
    }),
    getAdminGallery: builder.query({
      query: () => ({
        url: '/admin/gallery',
        method: 'GET',
      }),
      providesTags: ['Gallery'],
    }),
    createAdminGalleryItem: builder.mutation({
      query: (payload) => ({
        url: '/admin/gallery',
        method: 'POST',
        data: payload,
      }),
      invalidatesTags: ['Gallery', 'Dashboard'],
    }),
    updateAdminGalleryItem: builder.mutation({
      query: ({ id, formData, ...payload }) => ({
        url: `/admin/gallery/${id}`,
        method: 'PUT',
        data: formData || payload,
      }),
      invalidatesTags: ['Gallery', 'Dashboard'],
    }),
    deleteAdminGalleryItem: builder.mutation({
      query: (id) => ({
        url: `/admin/gallery/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Gallery', 'Dashboard'],
    }),
    getAdminHeroSlides: builder.query({
      query: () => ({
        url: '/admin/hero',
        method: 'GET',
        params: { includeInactive: true },
      }),
      providesTags: ['Hero'],
    }),
    createAdminHeroSlide: builder.mutation({
      query: (payload) => ({
        url: '/admin/hero',
        method: 'POST',
        data: payload,
      }),
      invalidatesTags: ['Hero', 'Dashboard'],
    }),
    updateAdminHeroSlide: builder.mutation({
      query: ({ id, formData, ...payload }) => ({
        url: `/admin/hero/${id}`,
        method: 'PUT',
        data: formData || payload,
      }),
      invalidatesTags: ['Hero', 'Dashboard'],
    }),
    deleteAdminHeroSlide: builder.mutation({
      query: (id) => ({
        url: `/admin/hero/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Hero', 'Dashboard'],
    }),
  }),
})

export const {
  useGetDashboardSummaryQuery,
  useGetAdminUsersQuery,
  useGetAdminTreksQuery,
  useCreateAdminTrekMutation,
  useUpdateAdminTrekMutation,
  useDeleteAdminTrekMutation,
  useGetAdminRegionsQuery,
  useCreateAdminRegionMutation,
  useUpdateAdminRegionMutation,
  useDeleteAdminRegionMutation,
  useGetAdminBookingsQuery,
  useUpdateAdminBookingMutation,
  useGetPaymentsAdminQuery,
  useGetAdminReviewsQuery,
  useGetAdminInquiriesQuery,
  useGetAdminGalleryQuery,
  useCreateAdminGalleryItemMutation,
  useUpdateAdminGalleryItemMutation,
  useDeleteAdminGalleryItemMutation,
  useGetAdminHeroSlidesQuery,
  useCreateAdminHeroSlideMutation,
  useUpdateAdminHeroSlideMutation,
  useDeleteAdminHeroSlideMutation,
} = adminApi

export const useGetAdminStatsQuery = useGetDashboardSummaryQuery
export const useGetUsersAdminQuery = useGetAdminUsersQuery
export const useGetTreksAdminQuery = useGetAdminTreksQuery
export const useCreateTrekMutation = useCreateAdminTrekMutation
export const useUpdateTrekMutation = useUpdateAdminTrekMutation
export const useDeleteTrekMutation = useDeleteAdminTrekMutation
export const useGetRegionsAdminQuery = useGetAdminRegionsQuery
export const useCreateRegionMutation = useCreateAdminRegionMutation
export const useUpdateRegionMutation = useUpdateAdminRegionMutation
export const useDeleteRegionMutation = useDeleteAdminRegionMutation
export const useGetBookingsAdminQuery = useGetAdminBookingsQuery
export const useUpdateBookingMutation = useUpdateAdminBookingMutation
export const useGetReviewsAdminQuery = useGetAdminReviewsQuery
export const useGetInquiriesAdminQuery = useGetAdminInquiriesQuery
export const useGetGalleryAdminQuery = useGetAdminGalleryQuery
export const useCreateGalleryItemMutation = useCreateAdminGalleryItemMutation
export const useUpdateGalleryItemMutation = useUpdateAdminGalleryItemMutation
export const useDeleteGalleryItemMutation = useDeleteAdminGalleryItemMutation
export const useGetHeroSlidesAdminQuery = useGetAdminHeroSlidesQuery
export const useCreateHeroSlideMutation = useCreateAdminHeroSlideMutation
export const useUpdateHeroSlideMutation = useUpdateAdminHeroSlideMutation
export const useDeleteHeroSlideMutation = useDeleteAdminHeroSlideMutation
