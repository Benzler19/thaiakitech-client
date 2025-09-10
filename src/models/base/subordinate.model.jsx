import { BaseFetch } from "../main-model"
export default class SubordinateModel extends BaseFetch {
    getSubordinateBy = (data) =>
    this.authFetch({
      url: "subordinate/getSubordinateBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getSubordinateById = (data) =>
    this.authFetch({
      url: "subordinate/getSubordinateById",
      method: "POST",
      body: JSON.stringify(data),
    })
    updateSubordinateById = (data) =>
    this.authFetch({
      url: "subordinate/updateSubordinateById",
      method: "POST",
      body: JSON.stringify(data),
    })
    insertSubordinate = (data) =>
    this.authFetch({
      url: "subordinate/insertSubordinate",
      method: "POST",
      body: JSON.stringify(data),
    })
    deleteSubordinateById = (data) =>
    this.authFetch({
      url: "subordinate/deleteSubordinateById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
