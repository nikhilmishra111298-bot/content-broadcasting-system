import API from "./api";

export const uploadContent = async (formData) => {
  const res = await API.post("/content/upload", formData);
  return res.data;
};

export const getMyContent = async () => {
  const res = await API.get("/content/my-content");
  return res.data;
};

export const getPendingContent = async () => {
  const res = await API.get("/content/pending");
  return res.data;
};

export const approveContent = async (id) => {
  const res = await API.put(`/content/approve/${id}`);
  return res.data;
};

export const rejectContent = async (id, reason) => {
  const res = await API.put(`/content/reject/${id}`, { reason });
  return res.data;
};

export const getAllContent = async () => {
  const res = await API.get("/content/all");
  return res.data;
};

export const getLiveContent = async (teacherId) => {
  const res = await API.get(`/content/live/${teacherId}`);
  return res.data;
};
export const getTeacherStats = async () => {
  const res = await API.get("/content/teacher-stats");
  return res.data;
};

export const getPrincipalStats = async () => {
  const res = await API.get("/content/principal-stats");
  return res.data;
};
export const deleteContent = async (id) => {
  const res = await API.delete(`/content/delete/${id}`);
  return res.data;
};
export const updateContent = async (id, data) => {
  const res = await API.put(`/content/update/${id}`, data);
  return res.data;
};