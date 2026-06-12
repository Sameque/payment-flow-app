import { useRoutes } from 'react-router-dom';
import { ThemeProvider } from '@/app/providers/ThemeProvider';
import { routes } from '@/routes';

function App() {
  const element = useRoutes(routes);

  return (
    <ThemeProvider>
      {element}
    </ThemeProvider>
  );
}

export default App;
