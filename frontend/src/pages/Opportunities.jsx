import { useEffect, useState } from "react";

import { companiesApi, contactsApi, opportunitiesApi } from "../api/resources.js";
import ResourcePage from "../components/ui/ResourcePage.jsx";

const statusOptions = [
  { value: "NEW", label: "Nouveau" },
  { value: "DISCUSSION", label: "En discussion" },
  { value: "PROPOSAL_SENT", label: "Proposition envoyee" },
  { value: "WON", label: "Gagne" },
  { value: "LOST", label: "Perdu" }
];

export default function Opportunities() {
  const [contacts, setContacts] = useState([]);
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    Promise.all([contactsApi.list(), companiesApi.list()]).then(([contactRes, companyRes]) => {
      setContacts(contactRes.data.contacts || []);
      setCompanies(companyRes.data.companies || []);
    });
  }, []);

  return (
    <ResourcePage
      title="Opportunites"
      description="Pipeline commercial et chiffre d'affaires potentiel."
      api={opportunitiesApi}
      initialForm={{
        title: "",
        estimatedAmount: "",
        status: "NEW",
        expectedCloseDate: "",
        contactId: "",
        companyId: ""
      }}
      filters={[{ name: "status", label: "Statut", type: "select", options: statusOptions }]}
      fields={[
        { name: "title", label: "Titre", required: true },
        { name: "estimatedAmount", label: "Montant estime", type: "number", required: true },
        { name: "status", label: "Statut", type: "select", options: statusOptions, required: true },
        { name: "expectedCloseDate", label: "Cloture prevue", type: "date" },
        {
          name: "contactId",
          label: "Contact",
          type: "select",
          options: contacts.map((contact) => ({ value: contact.id, label: `${contact.firstName} ${contact.lastName}` }))
        },
        {
          name: "companyId",
          label: "Entreprise",
          type: "select",
          options: companies.map((company) => ({ value: company.id, label: company.name }))
        }
      ]}
      columns={[
        { key: "title", label: "Titre" },
        { key: "estimatedAmount", label: "Montant", render: (item) => `${Number(item.estimatedAmount).toLocaleString("fr-FR")} EUR` },
        { key: "status", label: "Statut" },
        { key: "expectedCloseDate", label: "Cloture", render: (item) => item.expectedCloseDate?.slice(0, 10) || "-" },
        { key: "contact", label: "Contact", render: (item) => (item.contact ? `${item.contact.firstName} ${item.contact.lastName}` : "-") },
        { key: "company", label: "Entreprise", render: (item) => item.company?.name || "-" }
      ]}
    />
  );
}
