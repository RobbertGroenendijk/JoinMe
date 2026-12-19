export default function DistanceSlider({ value, onChange }) {
  return (
    <label className="distance">
      <span className="distance-row">
        <span>How far will you travel?</span>
        <strong>{value} km</strong>
      </span>
      <input
        type="range"
        min="1"
        max="100"
        step="1"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ '--fill': `${value}%` }}
      />
      <span className="distance-scale" aria-hidden>
        <span>1 km</span>
        <span>100 km</span>
      </span>
    </label>
  );
}
