import { Edit, Plus, Save, Search, Trash2, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { useAuth } from "../../context/AuthContext.jsx";
import Button from "./Button.jsx";
import Input from "./Input.jsx";
import Select from "./Select.jsx";

function normalizeValue(field, value) {
  if (value === "") return null;
  if (field.type === "number") return Number(value);
  if (field.type === "date") return new Date(`${value}T00:00:00`).toISOString();
  if (field.type === "datetime-local") return new Date(value).toISOString();
  return value;
}

function valueForInput(field, value) {
  if (!value) return "";
  if (field.type === "date") return String(value).slice(0, 10);
  if (field.type === "datetime-local") return String(value).slice(0, 16);
  return value;
}

export default function ResourcePage({ title, description, api, fields, columns, filters = [], initialForm }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [filterValues, setFilterValues] = useState({});
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const visibleFields = useMemo(() => fields.filter((field) => !field.readOnly), [fields]);

  async function loadItems(params = filterValues) {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.list(params);
      const key = Object.keys(data)[0];
      setItems(data[key] || []);
    } catch (err) {
      setError(err.response?.data?.message || "Chargement impossible");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems({});
  }, []);

  function resetForm() {
    setForm(initialForm);
    setEditingId(null);
  }

  function startEdit(item) {
    const nextForm = {};
    visibleFields.forEach((field) => {
      nextForm[field.name] = valueForInput(field, item[field.name]);
    });
    setForm(nextForm);
    setEditingId(item.id);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    const payload = {};
    visibleFields.forEach((field) => {
      payload[field.name] = normalizeValue(field, form[field.name]);
    });

    try {
      if (editingId) {
        await api.update(editingId, payload);
      } else {
        await api.create(payload);
      }
      resetForm();
      await loadItems();
    } catch (err) {
      setError(err.response?.data?.message || "Enregistrement impossible");
    }
  }

  async function handleDelete(id) {
    setError("");
    try {
      await api.remove(id);
      await loadItems();
    } catch (err) {
      setError(err.response?.data?.message || "Suppression impossible");
    }
  }

  async function applyFilters(event) {
    event.preventDefault();
    await loadItems(filterValues);
  }

  return (
    <section className="grid gap-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-normal">{title}</h1>
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
      </div>

      {filters.length > 0 && (
        <form onSubmit={applyFilters} className="grid gap-3 rounded-lg border border-line bg-white p-4 sm:grid-cols-[1fr_180px_auto]">
          {filters.map((filter) =>
            filter.type === "select" ? (
              <Select
                key={filter.name}
                label={filter.label}
                value={filterValues[filter.name] || ""}
                onChange={(e) => setFilterValues({ ...filterValues, [filter.name]: e.target.value || undefined })}
              >
                <option value="">Tous</option>
                {filter.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>
            ) : (
              <Input
                key={filter.name}
                label={filter.label}
                value={filterValues[filter.name] || ""}
                onChange={(e) => setFilterValues({ ...filterValues, [filter.name]: e.target.value || undefined })}
              />
            )
          )}
          <Button type="submit" className="self-end">
            <Search size={16} />
            Filtrer
          </Button>
        </form>
      )}

      <form onSubmit={handleSubmit} className="grid gap-4 rounded-lg border border-line bg-white p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold">{editingId ? "Modifier" : "Creer"}</h2>
          {editingId && (
            <Button type="button" variant="secondary" onClick={resetForm}>
              <X size={16} />
              Annuler
            </Button>
          )}
        </div>
        {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-danger">{error}</p>}
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {visibleFields.map((field) =>
            field.type === "select" ? (
              <Select
                key={field.name}
                label={field.label}
                value={form[field.name] || ""}
                required={field.required}
                onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
              >
                <option value="">Selectionner</option>
                {field.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>
            ) : (
              <Input
                key={field.name}
                label={field.label}
                type={field.type || "text"}
                required={field.required}
                value={form[field.name] || ""}
                onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
              />
            )
          )}
        </div>
        <Button type="submit" className="w-full sm:w-fit">
          {editingId ? <Save size={16} /> : <Plus size={16} />}
          {editingId ? "Enregistrer" : "Ajouter"}
        </Button>
      </form>

      <div className="overflow-hidden rounded-lg border border-line bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-line bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                {columns.map((column) => (
                  <th key={column.key} className="px-4 py-3 font-semibold">
                    {column.label}
                  </th>
                ))}
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td className="px-4 py-6 text-slate-500" colSpan={columns.length + 1}>
                    Chargement...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td className="px-4 py-6 text-slate-500" colSpan={columns.length + 1}>
                    Aucun element.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id} className="border-b border-line last:border-b-0">
                    {columns.map((column) => (
                      <td key={column.key} className="px-4 py-3 align-top">
                        {column.render ? column.render(item) : item[column.key] || "-"}
                      </td>
                    ))}
                    <td className="flex gap-2 px-4 py-3">
                      <Button type="button" variant="secondary" className="px-3" onClick={() => startEdit(item)}>
                        <Edit size={16} />
                      </Button>
                      {user?.role === "ADMIN" && (
                        <Button type="button" variant="danger" className="px-3" onClick={() => handleDelete(item.id)}>
                          <Trash2 size={16} />
                        </Button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
