import ResultDisplay from './components/ResultDisplay';
import ButtonsContainer from './components/ButtonsContainer';

import styles from './App.module.css';

function App() {

  return (
    <div className={styles.calculator}>
      <ResultDisplay />
      <ButtonsContainer />
    </div>
  )
}

export default App
