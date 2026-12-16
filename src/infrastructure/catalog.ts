import type { Course } from "../domain/course";
async function send(path: string, init?: RequestInit) {
  const r = await fetch(path, init);
  if (!r.ok) throw new Error("Course operation failed");
  return r;
}
export const catalog = {
  list: async (): Promise<Course[]> => (await send("/courses")).json(),
  remove: (id: number) => send("/courses/" + id, { method: "DELETE" }),
  save: (id: number, data: unknown) =>
    send(id ? "/courses/" + id : "/courses", {
      method: id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
};
