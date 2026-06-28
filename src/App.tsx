import Navbar from './components/layout/Navbar';
import Hero from './components/home/Hero';

function App() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
      </main>
      
      <footer className="border-t border-border bg-card py-8 mt-auto">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} Papa Space. Tous droits réservés.
        </div>
      </footer>
    </div>
  );
}

export default App;
