import BackToTop from './components/BackToTop';
import ClockPanel from './components/ClockPanel';
import DocumentTitle from './components/DocumentTitle';
import Header from './components/Header';
import OfflineBanner from './components/OfflineBanner';
import TaskBrowser from './components/TaskBrowser';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';
import { TasksProvider } from './context/TasksProvider';
import { ThemeProvider } from './context/ThemeProvider';
import { ToastProvider } from './context/ToastProvider';

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <TasksProvider>
          <DocumentTitle />
          <OfflineBanner />
          <div className="app">
            <Header />
            <main className="layout">
              <div className="column-main">
                <TaskForm />
                <TaskList />
              </div>
              <aside className="column-side">
                <ClockPanel />
                <TaskStats />
              </aside>
            </main>
            <TaskBrowser />
          </div>
          <BackToTop />
        </TasksProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
