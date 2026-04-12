function SEOForm({ record }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <label className="admin-field md:col-span-2">
        <span>Meta Title</span>
        <input defaultValue={record?.title} className="admin-input" />
      </label>
      <label className="admin-field md:col-span-2">
        <span>Meta Description</span>
        <textarea
          rows="4"
          defaultValue={record?.description}
          className="admin-input"
        />
      </label>
      <label className="admin-field">
        <span>Canonical URL</span>
        <input
          defaultValue={`https://everestencounter.com/${record?.page?.toLowerCase() || ''}`}
          className="admin-input"
        />
      </label>
      <label className="admin-field">
        <span>Robots</span>
        <input defaultValue={record?.robots} className="admin-input" />
      </label>
      <label className="admin-field md:col-span-2">
        <span>Keywords</span>
        <textarea rows="3" defaultValue={record?.keywords} className="admin-input" />
      </label>
      <label className="admin-field">
        <span>OG Title</span>
        <input defaultValue={record?.title} className="admin-input" />
      </label>
      <label className="admin-field">
        <span>OG Image</span>
        <input defaultValue="/uploads/og-preview.jpg" className="admin-input" />
      </label>
      <label className="admin-field md:col-span-2">
        <span>Schema Placeholder</span>
        <textarea
          rows="5"
          defaultValue='{"@type":"TouristTrip","name":"Premium Trek Page"}'
          className="admin-input font-mono text-xs"
        />
      </label>
    </div>
  )
}

export default SEOForm
