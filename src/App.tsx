import MapView from './components/MapView';
import RouteDetails from './components/RouteDetails';
import { useRoutePlanner } from './hooks/useRoutePlanner';

function App() {
  const { points, summary, geoJson, addPoint, undoPoint, resetRoute, setActivity, setName } = useRoutePlanner();

  return (
    <div className="app">
      <header className="hero">
        <div>
          <p className="eyebrow">Route planning toolkit</p>
          <h1>Build runs and rides with Mapbox precision</h1>
          <p className="lede">
            Drop waypoints anywhere in the world to create a route for running, cycling, or walking. Adjust the
            activity type to keep your training log organized.
          </p>
          <p className="hint">Tip: set your Mapbox token in a .env file to start mapping.</p>
        </div>
      </header>

      <main className="layout">
        <RouteDetails
          summary={summary}
          onUndo={undoPoint}
          onReset={resetRoute}
          onActivityChange={setActivity}
          onRename={setName}
        />

        <MapView points={points} geoJson={geoJson} onAddPoint={addPoint} />
      </main>
    </div>
  );
}

export default App;
