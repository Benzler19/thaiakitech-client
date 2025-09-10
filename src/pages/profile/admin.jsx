import React, { useState, useEffect, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { UserModel } from "../../models";
import UploadFile from "../../component/custom_component/upload";
import { InputText } from "primereact/inputtext";
import Image_null from "../../assets/img_null.jpeg";
import Resizer from "react-image-file-resizer";
import "tailwindcss/tailwind.css";
import "../../../src/index.css";
import { InputIcon } from "primereact/inputicon";
import { IconField } from "primereact/iconfield";
import { Enumrole } from "../../component/custom_component/enum";

const user_model = new UserModel();

const View = () => {
  const [users, setUsers] = useState([]);
  let first_name = localStorage.getItem("first_name");
  const [state, setState] = useState({
    first_name: "",
    last_name: "",
    username: "",
    email: "",
    avatar: "",
    city: "",
    postcode: "",
    phone: "",
    country: "",
    role_id: "",
    loading: true,
  });
  const [globalFilter, setGlobalFilter] = useState("");
  const [selected, setSelected] = useState(null);
  const toast = useRef(null);
  const [loading, setLoading] = useState(true);
  const [deleteUserDialog, setdeleteUserDialog] = useState(false);
  const [projectDialogVisible, setProjectDialogVisible] = useState(false);
  const [dialogMode, setDialogMode] = useState("add");
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const users = await user_model.getUserBy();
      setUsers(users.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  const openDialog = (rowData, mode) => {
    if (mode === "edit") {
      setState({ ...rowData });
    } else {
      setState({
        first_name: "",
        last_name: "",
        username: "",
        password: "",
        email: "",
        avatar: "",
        city: "",
        postcode: "",
        phone: "",
        country: "",
        role_id: "",
        loading: true,
      });
    }
    setDialogMode(mode);
    setProjectDialogVisible(true);
  };

  const hideDialog = () => {
    setProjectDialogVisible(false);
    setState({
      first_name: "",
      password: "",
      last_name: "",
      username: "",
      email: "",
      avatar: "",
      city: "",
      postcode: "",
      phone: "",
      country: "",
      role_id: "",
      loading: true,
    });
    setDialogMode("");
  };

  const handleChange = (e, name) => {
    const val = (e.target && e.target.value) || "";
    setState((prevState) => ({
      ...prevState,
      [name]: val,
      update_by: first_name,
    }));
  };

  const saveProject = () => {
    console.log("Checking _checkSubmit:", _checkSubmit());
    if (!_checkSubmit()) {
      return; // Exit if validation fails
    }

    const action = dialogMode === "edit" ? updateUser : saveNewUser;

    action()
      .then((response) => {
        const actionMessage = dialogMode === "edit" ? "Updated" : "Added";
        const errorMessage = dialogMode === "edit" ? "Update" : "Add";

        if (response.require) {
          toast.current.show({
            severity: "success",
            summary: "Successful",
            detail: `Successfully ${actionMessage}`,
            life: 3000,
          });
          setTimeout(() => {
            hideDialog();
            fetchData();
            window.location.reload();
          }, 500);
        } else {
          toast.current.show({
            severity: "warning",
            summary: "Error",
            detail: `Unable to ${errorMessage}`,
            life: 3000,
          });
        }
      })
      .catch((error) => {
        console.error(
          `Error ${dialogMode === "edit" ? "updating" : "saving"} project`,
          error
        );
        toast.current.show({
          severity: "error",
          summary: "Error",
          detail: `Unable to ${dialogMode === "edit" ? "update" : "add"}`,
          life: 3000,
        });
      });
  };

  const _checkSubmit = () => {
    const errorMessage = dialogMode === "edit" ? "Update" : "Add";
    if (!state.first_name) {
      toast.current.show({
        severity: "warn",
        summary: "กรุณาระบุชื่อ",
        detail: `Unable to ${errorMessage}`,
        life: 3000,
      });
      return false;
    }
    if (!state.password) {
      toast.current.show({
        severity: "warn",
        summary: "กรุณาระบุpassword",
        detail: `Unable to ${errorMessage}`,
        life: 3000,
      });
      return false;
    }
    return true;
  };

  const resizeFile = (event) =>
    new Promise((resolve) => {
      const file = event.target.files[0];
      Resizer.imageFileResizer(
        file,
        300,
        300,
        "JPEG",
        100,
        0,
        (uri) => {
          setState({
            ...state,
            avatar: uri,
          });
          resolve(uri);
        },
        "avatar"
      );
    });

  const saveNewUser = () => {
    return user_model.insertUser(state);
  };

  const updateUser = () => {
    return user_model.updateUserById(state);
  };

  const deleteUser = () => {
    user_model
      .deleteUserById({
        user_id: state.user_id,
      })
      .then((response) => {
        console.log("Delete response:", response);
        if (response.require) {
          toast.current.show({
            severity: "success",
            summary: "Successful",
            detail: "Successfully Deleted",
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
      })
      .catch((error) => {
        console.error("Error deleting project", error);
        toast.current.show({
          severity: "error",
          summary: "Error",
          detail: "Unable to Delete",
          life: 3000,
        });
      });
    setdeleteUserDialog(false);
  };

  const deleteDataDialogFooter = (
    <div>
      <button
        onClick={deleteUser}
        className="pi pi-check w-22 bg-white hover:bg-shadow-lg text-black border-2 border-solid border-black py-2 px-4 rounded ml-2"
      >
        ตกลง
      </button>
      <button
        onClick={() => setdeleteUserDialog(false)}
        className="pi pi-times w-22 bg-red-600 hover:bg-shadow-lg text-black border-2 border-solid border-black py-2 px-4 rounded ml-2"
      >
        ยกเลิก
      </button>
    </div>
  );

  const actionBodyTemplate = (rowData) => {
    return (
      <div style={{ display: "flex", gap: "10px" }}>
        <button
          icon="pi pi-pencil"
          className="pi pi-pencil p-button-rounded p-button-primary mr-7"
          onClick={() => openDialog(rowData, "edit")}
        />
        <button
          icon="pi pi-trash"
          className="pi pi-trash p-button-rounded p-button-danger"
          onClick={() => {
            setState(rowData);
            setdeleteUserDialog(true);
          }}
        />
      </div>
    );
  };

  const dialogFooter = (
    <div >
      <button
        onClick={saveProject}
        className="pi pi-check h-10 w-22 bg-black hover:bg-shadow-2xl text-white py-2 px-4 border-solid rounded  border-white"
      >
        บันทึก
      </button>

      <button
        onClick={hideDialog}
        className="pi pi-times w-22 h-10 bg-red-600 hover:bg-shadow-lg text-white  border-solid
 border-black py-2  rounded ml-2"
      >
        ยกเลิก
      </button>
    </div>
  );

  const header = (
    <div className="gap-2 align-items-left text-left">
      <h4 className="m-0">\เพิ่มชื่อผู้ใช้</h4>
      <IconField iconPosition="right" style={{ float: "right" }}>
        <InputIcon className="pi pi-search"> </InputIcon>
        <InputText
          v-model="value1"
          onInput={(e) => setGlobalFilter(e.target.value)}
          placeholder="Search"
          className="h-4xl p-2"
        />
      </IconField>
      <Button
        icon="pi pi-plus"
        label="เพิ่มชื่อผู้ใช้"
        className="text-gray-900 
        bg-gradient-to-r
         from-teal-200 
         to-lime-200 
         hover:bg-gradient-to-l 
         hover:from-teal-200 
         hover:to-lime-200 
         focus:ring-4 
         focus:outline-none 
         focus:ring-lime-200 
         dark:focus:ring-teal-700 
         font-medium 
         rounded-lg 
         text-sm 
         px-5 
         py-2.5 
         text-center 
         me-2 m
         b-2"
        style={{ marginTop: "20px" }}
        onClick={() => openDialog(null, "")}
      />
    </div>
  );
  return (
    <div style={{ padding: "25px 25px" }}>
      <Toast ref={toast} />
      <div className="card">
        <DataTable
          value={users}
          selection={selected}
          onSelectionChange={(e) => setSelected(e.value)}
          dataKey="user_id"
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
            header={
              <div style={{ display: "flex", alignItems: "center" }}>
                <i
                  className="pi pi-sort"
                  style={{ fontSize: "1.5rem", marginRight: "0.5rem" }}
                />
                <span>ลำดับ</span>
              </div>
            }
            sortable
            style={{ width: "5rem" }}
          />
          <Column
            field="avatar"
            header="profile"
            body={(rowData) => {
              const imageFields = ["avatar"];

              const images = imageFields
                .map((field) => rowData[field])
                .filter((image) => image && image.trim() !== "");

              if (images.length === 0) {
                return <span style={{ color: "gray" }}>ไม่มีรูปภาพ</span>;
              }

              return (
                <img src={images[0]} alt="รูปภาพโปรเจค" className="rounded-full w-16 h-16" />
              );
            }}
            style={{ minWidth: "10rem" }}
          />
          <Column
            field="first_name"
            header={
              <div style={{ display: "flex", alignItems: "center" }}>
                <i
                  className="pi pi-book "
                  style={{ fontSize: "1.5rem", marginRight: "0.5rem" }}
                />
                <span>ขื่อ-นามสกุล</span>
              </div>
            }
            sortable
            style={{ minWidth: "12rem" }}
            body={(rowData) => {
              const nameFields = ["first_name", "last_name"];

              const productNames = nameFields
                .map((field) => rowData[field])
                .filter((name) => name && name.trim() !== "");

              if (productNames.length === 0) {
                return <span style={{ color: "gray" }}>ไม่มีข้อมูล</span>;
              }

              const maxLength = 50; // ปรับตามความเหมาะสม
              const displayText = productNames.join(" - ");

              if (displayText.length > maxLength) {
                return displayText.substring(0, maxLength) + "...";
              }

              return displayText;
            }}
            key="name"
          />

          <Column
            field="role_id"
            header={
              <div style={{ display: "flex", alignItems: "center" }}>
                <i
                  className="pi pi-ellipsis-v"
                  style={{ fontSize: "1.5rem", marginRight: "0.1rem" }}
                />
                <span>แผนก</span>
              </div>
            }
            sortable
            body={(rowData) => {
              const roleName = Enumrole.find((item) => item.id === rowData.role_id)?.name || "";
              return roleName.length > 15 ? roleName.substring(0, 30) + "..." : roleName;
            }}
            style={{ minWidth: "10rem" }}
            key="role_id"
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
          />
        </DataTable>

        <Dialog
          visible={deleteUserDialog}
          style={{ width: "32rem" }}
          breakpoints={{ "960px": "75vw", "641px": "90vw" }}
          header="Confirm"
          modal
          footer={deleteDataDialogFooter}
          onHide={() => setdeleteUserDialog(false)}
        >
          <div className="confirmation-content">
            <i
              className="pi pi-exclamation-triangle mr-3"
              style={{ fontSize: "2rem" }}
            />
            {state && (
              <span>
                ยืนยันที่จะลบ <b>{state.first_name}</b>?
              </span>
            )}
          </div>
        </Dialog>
        <div
          className={`fixed ${projectDialogVisible ? "inset-0" : "hidden"
            } overflow-y-auto flex items-center justify-center z-50 bg-gray-900 bg-opacity-50`}
        >
          <div
            className="bg-white p-6 rounded-lg shadow-lg max-w-screen-lg overflow-y-auto"
            style={{ width: "30rem", height: "40rem" }}
          >
            <h2 className="text-xl font-bold text-center mb-4">
              {dialogMode === "edit" ? "แก้ไขชื่อผู้ใช้" : "เพิ่มชื่อผู้ใช้"}
            </h2>
            <div className="grid grid-cols-2 gap-x-4">
              <div className="text-left">
                <label htmlFor="projectName" className="block mb-1">
                  ชื่อ
                </label>
                <input
                  type="text"
                  id="projectName"
                  value={state?.first_name || ""}
                  onChange={(e) =>
                    setState({
                      ...state,
                      first_name: e.target.value,
                    })
                  }
                  className="border border-gray-300 p-2 w-full rounded"
                />
              </div>
              <div className="text-left">
                <label htmlFor="type" className="block mb-1">
                  นามสกุล
                </label>
                <input
                  type="text"
                  id="type"
                  value={state?.last_name || ""}
                  onChange={(e) =>
                    setState({
                      ...state,
                      last_name: e.target.value,
                    })
                  }
                  className="border border-gray-300 p-2 w-full rounded"
                />
              </div>
              {dialogMode !== "edit" && (
                <>
                  <div className="text-left">
                    <label htmlFor="username" className="block mb-1">
                      username
                    </label>
                    <input
                      type="text"
                      id="username"
                      value={state?.username || ""}
                      onChange={(e) =>
                        setState({
                          ...state,
                          username: e.target.value,
                        })
                      }
                      className="border border-gray-300 p-2 w-full rounded"
                    />
                  </div>
                  <div className="text-left">
                    <label htmlFor="type" className="block mb-1">
                      password
                    </label>
                    <input
                      type="text"
                      id="type"
                      value={state?.password || ""}
                      onChange={(e) =>
                        setState({
                          ...state,
                          password: e.target.value,
                        })
                      }
                      className="border border-gray-300 p-2 w-full rounded"
                    />
                  </div>
                </>
              )}
              <div className="text-left">
                <label htmlFor="phone" className="block mb-1">
                  เบอร์โทรศํพท์
                </label>
                <input
                  type="text"
                  id="phone"
                  value={state?.phone || ""}
                  onChange={(e) =>
                    setState({
                      ...state,
                      phone: e.target.value,
                    })
                  }
                  className="border border-gray-300 p-2 w-full rounded"
                />
              </div>
              <div className="text-left">
                <label htmlFor="type" className="block mb-1">
                  รหัสไปรษณีย์
                </label>
                <input
                  type="text"
                  id="type"
                  value={state?.postcode || ""}
                  onChange={(e) =>
                    setState({
                      ...state,
                      postcode: e.target.value,
                    })
                  }
                  className="border border-gray-300 p-2 w-full rounded"
                />
              </div>
              <div className="text-left">
                <label htmlFor="type" className="block mb-1">
                  อำเภอ
                </label>
                <input
                  type="text"
                  id="type"
                  value={state?.city || ""}
                  onChange={(e) =>
                    setState({
                      ...state,
                      city: e.target.value,
                    })
                  }
                  className="border border-gray-300 p-2 w-full rounded"
                />
              </div>
              <div className="text-left">
                <label htmlFor="type" className="block mb-1">
                  ประเทศ
                </label>
                <input
                  type="text"
                  id="type"
                  value={state?.country || ""}
                  onChange={(e) =>
                    setState({
                      ...state,
                      country: e.target.value,
                    })
                  }
                  className="border border-gray-300 p-2 w-full rounded"
                />
              </div>
            </div>
            <div className="text-left mt-4">
              <label htmlFor="email" className="block mb-1">
                E-mail
              </label>
              <input
                type="text"
                id="email"
                value={state?.email || ""}
                onChange={(e) =>
                  setState({
                    ...state,
                    email: e.target.value,
                  })
                }
                className="border border-gray-300 p-2 w-full rounded"
              />
            </div>
            <div className="mt-4">
              <label htmlFor="role_id" className="block mb-1">
                แผนก
              </label>
              <select
                id="role_id"
                value={state.role_id || ""}
                onChange={(e) => handleChange(e, "role_id")}
                className="border border-gray-300 p-2 w-full rounded"
              >
                {Enumrole.map((role_id) => (
                  <option key={role_id.id} value={role_id.id}>
                    {role_id.name}
                  </option>
                ))}
              </select>
            </div>
            {state && (
              <img
                src={state.avatar || Image_null}
                alt="Image"
                className="mt-4 w-64 rounded object-center mx-16"
              />
            )}
            <div className="mt-4">
              <label htmlFor="avatar" className="block mb-1">
                อัปโหลดรูปภาพ
              </label>
              <UploadFile onChange={resizeFile} />
            </div>
            <div className="flex justify-end mt-4">{dialogFooter}</div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default View;
