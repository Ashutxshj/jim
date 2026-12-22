export default function Loading() {
  return (
    <div className="loading-wrap" aria-label="Loading content" role="status">
      <div className="skel-box skel-hero" />
      <div className="skel-box skel-line-lg" />
      <div className="skel-box skel-line-sm" />
      <div className="skel-grid-2">
        <div className="skel-box skel-card" />
        <div className="skel-box skel-card" />
      </div>
    </div>
  );
}
