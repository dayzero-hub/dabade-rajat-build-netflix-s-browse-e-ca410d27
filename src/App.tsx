import ContinueWatchingRow from './components/ContinueWatching/ContinueWatchingRow'
import { MOCK_TITLES } from './data/mockData'

export default function App() {
  return (
    <div style={{ padding: '40px 0' }}>
      <h2 style={{ padding: '0 60px', marginBottom: 16, fontSize: 20, fontWeight: 700 }}>
        Continue Watching
      </h2>
      <ContinueWatchingRow titles={MOCK_TITLES} />
    </div>
  )
}
