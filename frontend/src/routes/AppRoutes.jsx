import { Navigate, Route, Routes } from "react-router-dom";

import AppLayout from "../components/layout/AppLayout.jsx";
import Companies from "../pages/Companies.jsx";
import Contacts from "../pages/Contacts.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import Login from "../pages/Login.jsx";
import Notes from "../pages/Notes.jsx";
import Opportunities from "../pages/Opportunities.jsx";
import Register from "../pages/Register.jsx";
import Tasks from "../pages/Tasks.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="companies" element={<Companies />} />
          <Route path="opportunities" element={<Opportunities />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="notes" element={<Notes />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
