import {
  useGetBookingMessagesQuery,
  useSendBookingMessageMutation,
} from '../api/bookingApi.js'

const formatTime = (value) =>
  value
    ? new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }).format(new Date(value))
    : ''

function BookingConversation({
  bookingId,
  title = 'Trip Chat',
  subtitle = 'Use this thread to stay aligned with the trip owner.',
  placeholder = 'Write your message...',
}) {
  const { data: messages = [], isLoading } = useGetBookingMessagesQuery(bookingId, {
    skip: !bookingId,
  })
  const [sendMessage, { isLoading: sending }] = useSendBookingMessageMutation()

  const handleSubmit = async (event) => {
    event.preventDefault()
    const message = String(new FormData(event.currentTarget).get('message') || '').trim()
    if (!message || !bookingId) return
    try {
      await sendMessage({ id: bookingId, message }).unwrap()
      event.currentTarget.reset()
    } catch {
      // Surface stays quiet and the user can retry.
    }
  }

  return (
    <section className="rounded-[30px] border border-slate-200 bg-white/95 p-6 shadow-[0_22px_60px_-45px_rgba(15,23,42,0.45)]">
      <p className="section-eyebrow">Live Conversation</p>
      <h3 className="mt-3 font-display text-3xl text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-slate-600">{subtitle}</p>

      <div className="mt-6 space-y-3">
        {!bookingId && (
          <div className="rounded-3xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">
            Select a trip to open its chat thread.
          </div>
        )}
        {bookingId && isLoading && (
          <div className="rounded-3xl border border-slate-200 px-4 py-6 text-sm text-slate-500">
            Loading conversation...
          </div>
        )}
        {bookingId && !isLoading && messages.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">
            No messages yet. Start the conversation here.
          </div>
        )}
        {messages.map((item) => {
          const isAdmin = item.senderRole === 'ADMIN'
          return (
            <article
              key={item._id}
              className={`rounded-3xl border px-4 py-4 ${
                isAdmin
                  ? 'border-blue-100 bg-blue-50/80'
                  : 'border-stone-200 bg-stone-50'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-ink">
                    {item.sender?.name || (isAdmin ? 'Trip Owner' : 'Traveler')}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
                    {isAdmin ? 'Admin / Owner' : 'User'}
                  </p>
                </div>
                <span className="text-xs text-slate-500">{formatTime(item.createdAt)}</span>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-700">{item.message}</p>
            </article>
          )
        })}
      </div>

      <form
        key={bookingId || 'no-booking'}
        onSubmit={handleSubmit}
        className="mt-6 space-y-3"
      >
        <textarea
          name="message"
          rows="4"
          defaultValue=""
          placeholder={placeholder}
          className="travel-input"
          disabled={!bookingId || sending}
          required
        />
        <button
          type="submit"
          className="travel-button"
          disabled={!bookingId || sending}
        >
          {sending ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </section>
  )
}

export default BookingConversation
