import api from "./client.js";

export const authApi = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  me: () => api.get("/auth/me"),
  logout: () => api.post("/auth/logout")
};

export const dashboardApi = {
  stats: () => api.get("/dashboard/stats")
};

export function createResourceApi(path) {
  return {
    list: (params) => api.get(path, { params }),
    get: (id) => api.get(`${path}/${id}`),
    create: (data) => api.post(path, data),
    update: (id, data) => api.put(`${path}/${id}`, data),
    remove: (id) => api.delete(`${path}/${id}`)
  };
}

export const contactsApi = createResourceApi("/contacts");
export const companiesApi = createResourceApi("/companies");
export const opportunitiesApi = createResourceApi("/opportunities");
export const tasksApi = createResourceApi("/tasks");
export const notesApi = createResourceApi("/notes");
export const usersApi = createResourceApi("/users");
