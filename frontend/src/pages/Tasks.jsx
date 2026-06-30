import { useEffect, useState } from "react";

import { tasksApi, usersApi } from "../api/resources.js";
import ResourcePage from "../components/ui/ResourcePage.jsx";

const statusOptions = [
  { value: "TODO", label: "A faire" },
  { value: "IN_PROGRESS", label: "En cours" },
  { value: "DONE", label: "Termine" }
];

const priorityOptions = [
  { value: "LOW", label: "Basse" },
  { value: "MEDIUM", label: "Moyenne" },
  { value: "HIGH", label: "Haute" }
];

export default function Tasks() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    usersApi.list().then(({ data }) => setUsers(data.users || []));
  }, []);

  return (
    <ResourcePage
      title="Taches"
      description="Suivi des actions commerciales et priorites."
      api={tasksApi}
      initialForm={{ title: "", description: "", dueDate: "", status: "TODO", priority: "MEDIUM", assignedToId: "" }}
      filters={[{ name: "status", label: "Statut", type: "select", options: statusOptions }]}
      fields={[
        { name: "title", label: "Titre", required: true },
        { name: "description", label: "Description" },
        { name: "dueDate", label: "Date limite", type: "datetime-local" },
        { name: "status", label: "Statut", type: "select", options: statusOptions, required: true },
        { name: "priority", label: "Priorite", type: "select", options: priorityOptions, required: true },
        {
          name: "assignedToId",
          label: "Assignee",
          type: "select",
          required: true,
          options: users.map((user) => ({ value: user.id, label: `${user.name} (${user.role})` }))
        }
      ]}
      columns={[
        { key: "title", label: "Titre" },
        { key: "status", label: "Statut" },
        { key: "priority", label: "Priorite" },
        { key: "dueDate", label: "Date limite", render: (item) => item.dueDate?.slice(0, 16).replace("T", " ") || "-" },
        { key: "assignedTo", label: "Assignee", render: (item) => item.assignedTo?.name || "-" },
        { key: "createdBy", label: "Cree par", render: (item) => item.createdBy?.name || "-" }
      ]}
    />
  );
}
