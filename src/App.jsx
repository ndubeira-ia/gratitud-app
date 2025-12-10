import Header from './components/Header';
import Logo from './components/Logo';
import JournalSection from './components/JournalSection';

function App() {
  return (
    <div className="bg-beige min-h-screen font-serif">
      <Logo />
      <Header />
      <main className="p-4">
        <JournalSection title="Dear Universe..." />
        <JournalSection title="Manifestations" />
        <JournalSection title="Self-care" />
        <JournalSection title="Affirmations" />
      </main>
    </div>
  );
}

export default App;
