import { BaseFetch } from "../main-model";
export default class DashboardModel extends BaseFetch {
  getDashboardBy = (data) =>
    this.authFetch({
      url: "dashboard/getDashboardBy",
      method: "POST",
      body: JSON.stringify(data),
    });
  insertDashboard = (data) =>
    this.authFetch({
      url: "dashboard/insertDashboard",
      method: "POST",
      body: JSON.stringify(data),
    });
  deleteDashboard = (data) =>
    this.authFetch({
      url: "dashboard/deleteDashboardById",
      method: "POST",
      body: JSON.stringify(data),
    });
  updateDashboardById = (data) =>
    this.authFetch({
      url: "dashboard/updateDashboardById",
      method: "POST",
      body: JSON.stringify(data),
    });
  getDashboardById = (data) =>
    this.authFetch({
      url: "dashboard/getDashboardById",
      method: "POST",
      body: JSON.stringify(data),
    });
}
