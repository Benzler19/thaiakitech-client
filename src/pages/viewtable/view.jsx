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
      <span className="p-input-icon-left">
        <i className="pi pi-search" />
        <InputText
          type="search"
          onInput={(e) => setGlobalFilter(e.target.value)}
          placeholder="Search..."
        />
      </span>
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
      <React.Fragment key={rowData.contact_id}>
        <div style={{ display: "flex", gap: "10px" }}>
          <Link to={`/updatetable/${rowData.contact_id}`}>
            <Button
              key={`edit-${rowData.contact_id}`}
              icon="pi pi-pencil"
              className="p-button-rounded p-button-primary"
            />
          </Link>
          <Button
            key={`delete-${rowData.contact_id}`}
            icon="pi pi-trash"
            className="p-button-rounded p-button-danger"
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
    // setCustomer(emptyCustomer);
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
    <div style={{ padding: "25px 25px" }}>
      <Toast ref={toast} />
      <div className="card">
        <DataTable
          ref={dt}
          value={contacts}
          selection={selected}
          onSelectionChange={(e) => setSelected(e.value)}
          dataKey="cantact_id"
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 100]}
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
          currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
          globalFilter={globalFilter}
          header={header}
          // responsiveLayout="stack"
          tableStyle={{ minWidth: "10rem" }}
        >
          <Column
            field="name"
            header="ชื่อ"
            sortable
            style={{ width: "20%" }}
          ></Column>
          <Column
            field="subject"
            header="หัวข้อ"
            sortable
            style={{ width: "20%" }}
          ></Column>
          <Column
            field="phonenum"
            header="หมายเลขโทรศัพท์"
            sortable
            style={{ width: "20%" }}
          ></Column>
          <Column
            field="email"
            header="อีเมล"
            sortable
            style={{ width: "20%" }}
          ></Column>
          <Column
            field="detail"
            header="รายละเอียด"
            sortable
            style={{ width: "20%" }}
          ></Column>
          <Column
            body={actionBodyTemplate}
            exportable={false}
            style={{ minWidth: "10rem" }}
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
  );
};

export default View;