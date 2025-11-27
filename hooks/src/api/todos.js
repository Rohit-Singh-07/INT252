import axiosClient from "./axiosClient";

export async function getTodoById(id, signal) {
  const response = await axiosClient.get(`/todos/${id}`, { signal });
  return response.data;
}
