import { useEffect, useState } from "react";

import { companiesApi, contactsApi } from "../api/resources.js";
import ResourcePage from "../components/ui/ResourcePage.jsx";

const statusOptions = [
  { value: "PROSPECT", label: "Prospect" },
  { value: "CLIENT", label: "Client" },
  { value: "LOST", label: "Perdu" }
];

export default function Contacts() {
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    companiesApi.list().then(({ data }) => setCompanies(data.companies || []));
  }, []);

  return (
    <ResourcePage
      title="Contacts"
      description="Clients, prospects et contacts perdus."
      api={contactsApi}
      initialForm={{ firstName: "", lastName: "", email: "", phone: "", status: "PROSPECT", companyId: "" }}
      filters={[
        { name: "search", label: "Recherche" },
        { name: "status", label: "Statut", type: "select", options: statusOptions }
      ]}
      fields={[
        { name: "firstName", label: "Prenom", required: true },
        { name: "lastName", label: "Nom", required: true },
        { name: "email", label: "Email", type: "email" },
        { name: "phone", label: "Telephone" },
        { name: "status", label: "Statut", type: "select", options: statusOptions, required: true },
        {
          name: "companyId",
          label: "Entreprise",
          type: "select",
          options: companies.map((company) => ({ value: company.id, label: company.name }))
        }
      ]}
      columns={[
        { key: "firstName", label: "Prenom" },
        { key: "lastName", label: "Nom" },
        { key: "email", label: "Email" },
        { key: "phone", label: "Telephone" },
        { key: "status", label: "Statut" },
        { key: "company", label: "Entreprise", render: (item) => item.company?.name || "-" }
      ]}
    />
  );
}
