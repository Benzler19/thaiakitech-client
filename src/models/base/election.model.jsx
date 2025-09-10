import { BaseFetch } from "../main-model"
export default class ElectionModel extends BaseFetch {
    getElectionBy = (data) =>
    this.authFetch({
      url: "election/getElectionBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getElectionById = (data) =>
    this.authFetch({
      url: "election/getElectionById",
      method: "POST",
      body: JSON.stringify(data),
    })
    updateElectionById = (data) =>
    this.authFetch({
      url: "election/updateElectionById",
      method: "POST",
      body: JSON.stringify(data),
    })
    insertElection = (data) =>
    this.authFetch({
      url: "election/insertElection",
      method: "POST",
      body: JSON.stringify(data),
    })
    deleteElectionById = (data) =>
    this.authFetch({
      url: "election/deleteElectionById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
