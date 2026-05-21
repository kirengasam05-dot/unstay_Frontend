import { Route, Routes, Navigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import DashboardLayout from '../components/layout/DashboardLayout';
import HomePage from '../features/home/pages/HomePage';
import ProcessPage from '../features/home/pages/ProcessPage';
import LoginPage from '../features/auth/pages/LoginPage';
import RegisterPage from '../features/auth/pages/RegisterPage';
import DashboardPage from '../features/users/pages/DashboardPage';
import HousingPage from '../features/housing/pages/HousingPage';
import JobsPage from '../features/jobs/pages/JobsPage';
import SkillsPage from '../features/skills/pages/SkillsPage';
import PlaceholderPage from '../features/users/pages/PlaceholderPage';

export default function AppRoutes(){ return <Routes>
  <Route element={<MainLayout/>}>
    <Route path="/" element={<HomePage/>}/>
    <Route path="/housing" element={<HousingPage/>}/>
    <Route path="/jobs" element={<JobsPage/>}/>
    <Route path="/skills" element={<SkillsPage/>}/>
    <Route path="/process" element={<ProcessPage/>}/>
    <Route path="/login" element={<LoginPage/>}/>
    <Route path="/register" element={<RegisterPage/>}/>
  </Route>
  <Route element={<DashboardLayout/>}>
    <Route path="/dashboard" element={<DashboardPage/>}/>
    <Route path="/student/:page" element={<PlaceholderPage/>}/>
    <Route path="/host/:page" element={<PlaceholderPage/>}/>
    <Route path="/host/housing/:action" element={<PlaceholderPage/>}/>
    <Route path="/employer/:page" element={<PlaceholderPage/>}/>
    <Route path="/admin/:page" element={<PlaceholderPage/>}/>
  </Route>
  <Route path="*" element={<Navigate to="/" replace/>}/>
</Routes> }
