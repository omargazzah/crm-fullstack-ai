import { useEffect, useState } from "react";

import { contactsApi, notesApi, opportunitiesApi } from "../api/resources.js";
import ResourcePage from "../components/ui/ResourcePage.jsx";

export default function Notes() {
  const [contacts, setContacts] = useState([]);
  const [opportunities, setOpportunities] = useState([]);

  useEffect(() => {
    Promise.all([contactsApi.list(), opportunitiesApi.list()]).then(([contactRes, opportunityRes]) => {
      setContacts(contactRes.data.contacts || []);
      setOpportunities(opportunityRes.data.opportunities || []);
    });
  }, []);

  return (
    <ResourcePage
      title="Notes"
      description="Historique des interactions sur contacts et opportunites."
      api={notesApi}
      initialForm={{ content: "", contactId: "", opportunityId: "" }}
      fields={[
        { name: "content", label: "Note", required: true },
        {
          name: "contactId",
          label: "Contact",
          type: "select",
          options: contacts.map((contact) => ({ value: contact.id, label: `${contact.firstName} ${contact.lastName}` }))
        },
        {
          name: "opportunityId",
          label: "Opportunite",
          type: "select",
          options: opportunities.map((opportunity) => ({ value: opportunity.id, label: opportunity.title }))
        }
      ]}
      columns={[
        { key: "content", label: "Contenu" },
        { key: "contact", label: "Contact", render: (item) => (item.contact ? `${item.contact.firstName} ${item.contact.lastName}` : "-") },
        { key: "opportunity", label: "Opportunite", render: (item) => item.opportunity?.title || "-" },
        { key: "author", label: "Auteur", render: (item) => item.author?.name || "-" },
        { key: "createdAt", label: "Date", render: (item) => item.createdAt?.slice(0, 10) || "-" }
      ]}
    />
  );
}
