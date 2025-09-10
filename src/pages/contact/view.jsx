import React, { useState, useEffect, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";
import { Toolbar } from "primereact/toolbar";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { ContactModel } from "../../models";
import { Link } from "react-router-dom";
import { statusEnum } from "../../component/custom_component/enum";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import Footer from "../../component/layout/footer";

const contact_model = new ContactModel();

const View = () => {
  const [contacts, setContacts] = useState([]);
  const [contact, setContact] = useState([]);
  const [globalFilter, setGlobalFilter] = useState(null);
  const [selected, setSelected] = useState(null);
  const toast = useRef(null);
  const dt = useRef(null);
  const [loading, setLoading] = useState(true);
  const [deleteContactDialog, setDeleteContactDialog] = useState(false);

  let fetchData = async () => {
    const contacts = await contact_model.getContactBy();
    setContacts(contacts.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const header = (
    <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
      <h4 className="m-0">ข้อมูลการติดต่อ</h4>
      <IconField iconPosition="right">
        <InputIcon className="pi pi-search"> </InputIcon>
        <InputText
          v-model="value1"
          onInput={(e) => setGlobalFilter(e.target.value)}
          placeholder="Search"
        />
      </IconField>
    </div>
  );

  const hideDeleteContactDialog = () => {
    setDeleteContactDialog(false);
  };

  const confirmDeleteContact = (rowData) => {
    setContact({ ...rowData });
    setDeleteContactDialog(true);
  };

  const actionBodyTemplate = (rowData) => {
    return (
      <React.Fragment>
        <div style={{ display: "flex", gap: "10px" }}>
          <Link to={`/contact/update/${rowData.contact_id}`}>
            <Button
              key={`edit-${rowData.contact_id}`}
              icon="pi pi-pencil text-white ml-1"
              className="p-button-rounded bg-blue-500"
            />
          </Link>
          <Button
            key={`delete-${rowData.contact_id}`}
            icon="pi pi-trash color-red-400 text-white ml-1"
            className="p-button-rounded p-button-danger bg-red-600"
            onClick={() => confirmDeleteContact(rowData)}
          />
        </div>
      </React.Fragment>
    );
  };

  const deleteContact = () => {
    contact_model
      .deleteContact({
        contact_id: contact.contact_id,
      })
      .then((response) => {
        if (response.require) {
          toast.current.show({
            severity: "success",
            summary: "Successful",
            detail: "Successfully Delete",
            life: 3000,
          });
          fetchData();
        } else {
          toast.current.show({
            severity: "error",
            summary: "Error",
            detail: "Unable to Delete",
            life: 3000,
          });
        }
      });
    setDeleteContactDialog(false);
  };

  const deleteDataDialogFooter = (
    <React.Fragment>
      <Button
        label="ตกลง"
        icon="pi pi-check"
        severity="danger"
        onClick={deleteContact}
      />
      <Button
        label="ยกเลิก"
        icon="pi pi-times"
        outlined
        onClick={hideDeleteContactDialog}
      />
    </React.Fragment>
  );

  return (
    <div>
      <div>sfpmf</div>
    <div style={{ padding: "25px 25px" }}>
      <Toast ref={toast} />
      <div className="card">
        <DataTable
          ref={dt}
          value={contacts}
          selection={selected}
          onSelectionChange={(e) => setSelected(e.value)}
          dataKey="contact_id"
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 100]}
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
          currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
          globalFilter={globalFilter}
          header={header}
          responsiveLayout="stack"
        >
          <Column
            body={(rowData, { rowIndex }) => rowIndex + 1}
            header="ลำดับ"
            sortable
            style={{ width: "5rem" }}
            key="index"
          ></Column>
          <Column
            field="name"
            header="ชื่อ - นามสกุล"
            sortable
            style={{ minWidth: "12rem" }}
            body={(rowData) => {
              const name = rowData.name || "";
              const lines = name.split("\n");
              const maxLength = 15;
              let firstLine = lines[0];
              if (firstLine.length > maxLength) {
                firstLine = firstLine.substring(0, maxLength) + "...";
              }
              return firstLine;
            }}
            key="name"
          ></Column>
          <Column
            field="subject"
            header="E-Mail"
            sortable
            style={{ minWidth: "12rem" }}
            body={(rowData) => {
              const subject = rowData.subject || "";
              const lines = subject.split("\n");
              const maxLength = 15;
              let firstLine = lines[0];
              if (firstLine.length > maxLength) {
                firstLine = firstLine.substring(0, maxLength) + "...";
              }
              return firstLine;
            }}
            key="subject"
          ></Column>
          <Column
            field="phonenum"
            header="เบอร์โทรติดต่อ"
            sortable
            style={{ minWidth: "12rem" }}
            body={(rowData) => {
              const phonenum = rowData.phonenum || "";
              const lines = phonenum.split("\n");
              const maxLength = 15;
              let firstLine = lines[0];
              if (firstLine.length > maxLength) {
                firstLine = firstLine.substring(0, maxLength) + "...";
              }
              return firstLine;
            }}
            key="phonenum"
          ></Column>
          <Column
            field="email"
            header="ชื่อบริษัท หน่วยงาน"
            sortable
            style={{ minWidth: "10rem" }}
            body={(rowData) => {
              const email = rowData.email || "";
              const lines = email.split("\n");
              const maxLength = 15;
              let firstLine = lines[0];
              if (firstLine.length > maxLength) {
                firstLine = firstLine.substring(0, maxLength) + "...";
              }
              return firstLine;
            }}
            key="email"
          ></Column>
          <Column
            field="detail"
            header="ความต้องการ"
            sortable
            style={{ minWidth: "10rem" }}
            body={(rowData) => {
              const detail = rowData.detail || "";
              const lines = detail.split("\n");
              const maxLength = 15;
              let firstLine = lines[0];
              if (firstLine.length > maxLength) {
                firstLine = firstLine.substring(0, maxLength) + "...";
              }
              return firstLine;
            }}
            key="detail"
          ></Column>
          <Column
            field="status"
            header="สถานะ"
            sortable
            body={(rowData) =>
              statusEnum.find((item) => item.id === rowData.status)?.name || ""
            }
            style={{ minWidth: "10rem" }}
            key="status"
          ></Column>
          <Column
            field="create_date"
            header="วันที่ติดต่อ"
            sortable
            style={{ minWidth: "10rem" }}
            key="create_date"
          ></Column>
          <Column
            header={
              <div style={{ display: "flex", alignItems: "center" }}>
                <i
                  className="pi pi-spin pi-cog"
                  style={{ fontSize: "1.5rem", marginRight: "0.5rem" }}
                />
                <span>จัดการ</span>
              </div>
            }
            body={actionBodyTemplate}
            exportable={false}
            key="actions"
          ></Column>
        </DataTable>
        <Dialog
          visible={deleteContactDialog}
          style={{ width: "32rem" }}
          breakpoints={{ "960px": "75vw", "641px": "90vw" }}
          header="Confirm"
          modal
          footer={deleteDataDialogFooter}
          onHide={hideDeleteContactDialog}
        >
          <div className="confirmation-content">
            <i
              className="pi pi-exclamation-triangle mr-3"
              style={{ fontSize: "2rem" }}
            />
            {contact && (
              <span>
                ยืนยันที่จะลบ <b>{contact.name}</b>?
              </span>
            )}
          </div>
        </Dialog>
      </div>
    </div>
    <Footer/>
    </div>
  );
};

export default View;
