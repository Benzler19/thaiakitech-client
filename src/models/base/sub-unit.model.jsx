import { BaseFetch } from "../main-model"
export default class SubUnitModel extends BaseFetch {
    getSubUnitBy = (data) =>
    this.authFetch({
      url: "subunit/getSubUnitBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getSubUnitById = (data) =>
    this.authFetch({
      url: "subunit/getSubUnitById",
      method: "POST",
      body: JSON.stringify(data),
    })
    updateSubUnitById = (data) =>
    this.authFetch({
      url: "subunit/updateSubUnitById",
      method: "POST",
      body: JSON.stringify(data),
    })
    insertSubUnit = (data) =>
    this.authFetch({
      url: "subunit/insertSubUnit",
      method: "POST",
      body: JSON.stringify(data),
    })
    deleteSubUnitById = (data) =>
    this.authFetch({
      url: "subunit/deleteSubUnitById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
