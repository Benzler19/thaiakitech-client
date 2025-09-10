import { BaseFetch } from "../main-model"
export default class ZoneModel extends BaseFetch {
    getZoneBy = (data) =>
    this.authFetch({
      url: "zone/getZoneBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getZoneById = (data) =>
    this.authFetch({
      url: "zone/getZoneById",
      method: "POST",
      body: JSON.stringify(data),
    })
    updateZoneById = (data) =>
    this.authFetch({
      url: "zone/updateZoneById",
      method: "POST",
      body: JSON.stringify(data),
    })
    insertZone = (data) =>
    this.authFetch({
      url: "zone/insertZone",
      method: "POST",
      body: JSON.stringify(data),
    })
    deleteZoneById = (data) =>
    this.authFetch({
      url: "zone/deleteZoneById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
