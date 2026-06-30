import { companiesApi } from "../api/resources.js";
import ResourcePage from "../components/ui/ResourcePage.jsx";

export default function Companies() {
  return (
    <ResourcePage
      title="Entreprises"
      description="Comptes et organisations associes aux contacts."
      api={companiesApi}
      initialForm={{ name: "", industry: "", address: "", phone: "", website: "" }}
      filters={[{ name: "search", label: "Recherche" }]}
      fields={[
        { name: "name", label: "Nom", required: true },
        { name: "industry", label: "Secteur" },
        { name: "address", label: "Adresse" },
        { name: "phone", label: "Telephone" },
        { name: "website", label: "Site web", type: "url" }
      ]}
      columns={[
        { key: "name", label: "Nom" },
        { key: "industry", label: "Secteur" },
        { key: "phone", label: "Telephone" },
        { key: "website", label: "Site" },
        { key: "contacts", label: "Contacts", render: (item) => item.contacts?.length || 0 },
        { key: "opportunities", label: "Opportunites", render: (item) => item.opportunities?.length || 0 }
      ]}
    />
  );
}
