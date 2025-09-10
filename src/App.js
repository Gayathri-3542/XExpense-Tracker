import Home from './pages/Home/Home'
import { SnackbarProvider } from 'notistack';

function App() {
  return (
    <SnackbarProvider >
      <div>
        {/* <h1 style={{paddingTop:"30px"}}>Expense Tracker</h1> */}
        <Home />
      </div>
    </SnackbarProvider>
  );
}

export default App;