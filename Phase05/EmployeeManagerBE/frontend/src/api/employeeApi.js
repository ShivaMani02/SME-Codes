const ENV = (import.meta.env.VITE_ENV || "development").toLowerCase();

let API_BASE_URL = "http://localhost:5000";
if (ENV === "development") {
  API_BASE_URL = import.meta.env.VITE_API_BASE_URL_DEVELOPMENT || "http://localhost:5000";
} else if (ENV === "production") {
  API_BASE_URL = import.meta.env.VITE_API_BASE_URL_PRODUCTION || "";
}

const BASE_URL = `${API_BASE_URL.replace(/\/+$/, "")}/employees`;

// --CURL REQUEST--
// curl -X GET http://localhost:5000/employees
// curl -X GET http://localhost:5000/employees?department=Engineering
// curl -X POST http://localhost:5000/employees -H "Content-Type: application/json" -d '{"name":"John Doe","email":"john@example.com","department":"Engineering","salary":50000}'
// curl -X PUT http://localhost:5000/employees/employee_id -H "Content-Type: application/json" -d '{"name":"John Smith","email":"johnsmith@example.com"}'
// curl -X DELETE http://localhost:5000/employees/employee_id
async function handleResponse(res) {
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Something went wrong");
  }
  return data;
}

export async function getEmployees(department = "") {
  const params = new URLSearchParams({ limit: "100" });
  if (department) params.set("department", department);

  const res = await fetch(`${BASE_URL}?${params.toString()}`);
  return handleResponse(res);
}

export async function createEmployee(employee) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee),
  });
  return handleResponse(res);
}

export async function updateEmployee(id, employee) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee),
  });
  return handleResponse(res);
}

export async function deleteEmployee(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
  return handleResponse(res);
}
