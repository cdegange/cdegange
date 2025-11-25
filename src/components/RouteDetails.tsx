import type { ActivityType, RouteSummary } from '../types/route';

interface RouteDetailsProps {
  summary: RouteSummary;
  onUndo: () => void;
  onReset: () => void;
  onActivityChange: (activity: ActivityType) => void;
  onRename: (name: string) => void;
}

const activityLabels: Record<ActivityType, string> = {
  running: 'Running',
  cycling: 'Cycling',
  walking: 'Walking',
};

const RouteDetails = ({ summary, onUndo, onReset, onActivityChange, onRename }: RouteDetailsProps) => {
  const formattedDistance = summary.distanceKm.toLocaleString(undefined, {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });

  return (
    <section className="panel">
      <header className="panel__header">
        <div>
          <p className="eyebrow">Route builder</p>
          <h1>{summary.name}</h1>
        </div>
        <span className="badge">{activityLabels[summary.activityType]}</span>
      </header>

      <div className="form-grid">
        <label className="field">
          <span className="field__label">Route name</span>
          <input
            className="field__input"
            type="text"
            value={summary.name}
            onChange={(event) => onRename(event.target.value)}
            placeholder="Morning ride"
            autoComplete="off"
          />
        </label>

        <label className="field">
          <span className="field__label">Activity type</span>
          <select
            className="field__input"
            value={summary.activityType}
            onChange={(event) => onActivityChange(event.target.value as ActivityType)}
          >
            {Object.entries(activityLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="stats">
        <div>
          <p className="eyebrow">Distance</p>
          <p className="stat-value">{formattedDistance} km</p>
        </div>
        <div>
          <p className="eyebrow">Waypoints</p>
          <p className="stat-value">{summary.totalPoints}</p>
        </div>
      </div>

      <div className="actions">
        <button className="button" type="button" onClick={onUndo} disabled={!summary.totalPoints}>
          Undo last point
        </button>
        <button className="button button--secondary" type="button" onClick={onReset} disabled={!summary.totalPoints}>
          Clear route
        </button>
      </div>
    </section>
  );
};

export default RouteDetails;
