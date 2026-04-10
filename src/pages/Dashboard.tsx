import { useState, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import type { RootState } from '../store';
import useProjects from '../hooks/useProjects';

import Header from '../components/Header';
import Sidebar, { type Project } from '../components/Sidebar';
import MainContent from '../components/MainContent';
import ProjectForm from '../components/ProjectForm';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const { projects, columns, loading, error, addProject, renameProject } = useProjects();
  
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showForm, setShowForm] = useState(false);

  // use useCallback for stable reference in React.memo
  const handleRename = useCallback((project: Project) => {
    renameProject(project);
  }, [renameProject]);

  if (loading) return <div className={styles.loading}>Chargement...</div>;

  return (
    <div className={styles.layout}>
      <Header
        title="TaskFlow"
        onMenuClick={() => setSidebarOpen(p => !p)}
        userName={user?.name}
        onLogout={() => dispatch(logout())}
      />
      <div className={styles.body}>
        <Sidebar projects={projects} isOpen={sidebarOpen} onRename={handleRename} />
        <div className={styles.content}>
          <div className={styles.toolbar}>
            {!showForm ? (
              <button 
                className={styles.addBtn} 
                onClick={() => setShowForm(true)}
              >
                + Nouveau projet
              </button>
            ) : (
              <ProjectForm
                onSubmit={(name, color) => {
                  addProject(name, color);
                  setShowForm(false);
                }}
                onCancel={() => setShowForm(false)}
                submitLabel="Créer"
              />
            )}
          </div>
          {error && <div className={styles.error}>{error}</div>}
          <MainContent columns={columns} />
        </div>
      </div>
    </div>
  );
}
