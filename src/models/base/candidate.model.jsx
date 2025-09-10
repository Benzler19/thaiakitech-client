import { BaseFetch } from "../main-model"
export default class CandidateModel extends BaseFetch {
    getCandidateBy = (data) =>
    this.authFetch({
      url: "candidate/getCandidateBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getCandidateById = (data) =>
    this.authFetch({
      url: "candidate/getCandidateById",
      method: "POST",
      body: JSON.stringify(data),
    })
    updateCandidateById = (data) =>
    this.authFetch({
      url: "candidate/updateCandidateById",
      method: "POST",
      body: JSON.stringify(data),
    })
    insertCandidate = (data) =>
    this.authFetch({
      url: "candidate/insertCandidate",
      method: "POST",
      body: JSON.stringify(data),
    })
    deleteCandidateById = (data) =>
    this.authFetch({
      url: "candidate/deleteCandidateById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
