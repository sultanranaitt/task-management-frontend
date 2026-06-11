import { TaskProvider } from './context/TaskContext';
import { TaskManagementPage } from './pages/TaskManagementPage';

const App = () => {
  return (
    <TaskProvider>
      <TaskManagementPage />
    </TaskProvider>
  );
};

export default App;