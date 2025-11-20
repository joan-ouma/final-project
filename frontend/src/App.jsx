import Hero from "./components/Hero";
import PreferenceForm from "./components/PreferenceForm";
import RecommendationGrid from "./components/RecommendationGrid";
import InsightDeck from "./components/InsightDeck";
import RhythmPanel from "./components/RhythmPanel";
import { useRecommendations } from "./hooks/useRecommendations";

function App() {
  const { data, loading, error, requestRecommendations } = useRecommendations();

  return (
    <main className="layout">
      <Hero />
      <PreferenceForm onSubmit={requestRecommendations} loading={loading} />
      {error && (
        <div className="glass-panel" style={{ color: "#dc2626" }}>
          {error}
        </div>
      )}
      <RecommendationGrid recommendations={data?.recommendations} />
      <InsightDeck insights={data?.insights} />
      <RhythmPanel cadence={data?.cadence} />
    </main>
  );
}

export default App;
