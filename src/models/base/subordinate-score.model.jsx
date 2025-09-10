import { BaseFetch } from "../main-model"
export default class SubordinateScoreModel extends BaseFetch {
    getSubordinateScoreBy = (data) =>
    this.authFetch({
      url: "subordinatescore/getSubordinateScoreBy",
      method: "POST",
      body: JSON.stringify(data),
    })
    getSubordinateScoreById = (data) =>
    this.authFetch({
      url: "subordinatescore/getSubordinateScoreById",
      method: "POST",
      body: JSON.stringify(data),
    })
    updateSubordinateScoreById = (data) =>
    this.authFetch({
      url: "subordinatescore/updateSubordinateScoreById",
      method: "POST",
      body: JSON.stringify(data),
    })
    insertSubordinateScore = (data) =>
    this.authFetch({
      url: "subordinatescore/insertSubordinateScore",
      method: "POST",
      body: JSON.stringify(data),
    })
    deleteSubordinateScoreById = (data) =>
    this.authFetch({
      url: "subordinatescore/deleteSubordinateScoreById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
