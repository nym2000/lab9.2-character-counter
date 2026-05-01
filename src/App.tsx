import { CharacterCounter } from './components/CharacterCounter/CharacterCounter';
import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <CharacterCounter minWords={25} maxWords={100} targetReadingTime={2} />
    </div>
  );
}

export default App;