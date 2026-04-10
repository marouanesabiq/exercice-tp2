  
import { useState, useEffect } from 'react'; 
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from './store';
import { logout } from './features/auth/authSlice';
import LoginMUI from './features/auth/LoginMUI';
import Header from './components/Header'; 
import Sidebar from './components/Sidebar'; 
import MainContent from './components/MainContent';
interface Project { id: string; name: string; color: string; } 
interface Column { id: string; title: string; tasks: string[]; } 
  
export default function App() { 
  const { user } = useSelector((state: RootState) => state.auth); 
  
  if (!user) { 
    return <LoginMUI />; 
  } 
  
  return <Dashboard />; 
} 
  
function Dashboard() { 
  const { user } = useSelector((state: RootState) => state.auth); 
  const dispatch = useDispatch();
  const [sidebarOpen, setSidebarOpen] = useState(true); 
  const [projects, setProjects] = useState<Project[]>([]); 
  const [columns, setColumns] = useState<Column[]>([]); 
  const [loading, setLoading] = useState(true); 
  
  useEffect(() => { 
    async function fetchData() { 
      try { 
        const [p, co] = await Promise.all([ 
          fetch('http://localhost:4000/projects'), 
          fetch('http://localhost:4000/columns'), 
        ]); 
        setProjects(await p.json()); 
        setColumns(await co.json()); 
      } catch (e) { console.error(e); } 
      finally { setLoading(false); } 
    } 
    fetchData(); 
  }, []); 
  
  if (loading) return <div style={{padding:'2rem'}}>Chargement...</div>; 
  
  return ( 
    <div style={{ display:'flex', flexDirection:'column', height:'100vh' }}> 
      <Header 
        title="TaskFlow" onMenuClick={() => setSidebarOpen(p => !p)} 
        userName={user?.name} 
        onLogout={() => dispatch(logout())} 
      /> 
      <div style={{ display:'flex', flex:1, overflow:'hidden' }}> 
<Sidebar projects={projects} isOpen={sidebarOpen} /> 
<MainContent columns={columns} /> 
</div> 
</div> 
); 
}