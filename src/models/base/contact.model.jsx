import { BaseFetch } from "../main-model";
export default class ContactModel extends BaseFetch {
  getContactBy = (data) =>
    this.authFetch({
      url: "contact/getContactBy",
      method: "POST",
      body: JSON.stringify(data),
    });
  insertContact = (data) =>
    this.authFetch({
      url: "contact/insertContact",
      method: "POST",
      body: JSON.stringify(data),
    });
  deleteContact = (data) =>
    this.authFetch({
      url: "contact/deleteContactById",
      method: "POST",
      body: JSON.stringify(data),
    });
  updateContactById = (data) =>
    this.authFetch({
      url: "contact/updateContactById",
      method: "POST",
      body: JSON.stringify(data),
    });
  getContactById = (data) =>
    this.authFetch({
      url: "contact/getContactById",
      method: "POST",
      body: JSON.stringify(data),
    });
}
