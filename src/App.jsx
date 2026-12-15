import SecondaryStructure from './SecondaryStructures';
import './App.css';

function App() {
  const acc = new URLSearchParams(window.location.search).get('acc') || 'RF00001';
  const selectedFamily = { acc };

  return (
    <div className="app">
      <div className="app-content">
        <SecondaryStructure
          familyAcc={selectedFamily.acc}
          imageTypes={['rscape', 'cons', 'fcbp', 'cov', 'ent', 'maxcm', 'norm', 'rchie']}
          apiBaseUrl="/rfam-api"
          showLegend={true}
          showDescription={true}
        />
      </div>
    </div>
  );
}

export default App;
