import './App.css';
import { MyButton } from './components/MyButton';
import { ToastProvider } from './components/ToastContext';

// ToastProvider encapsule toute l'app pour rendre le contexte disponible partout
function App() {
  return (
    <ToastProvider>
      <MyButton />
    </ToastProvider>
  );
}

export default App;
