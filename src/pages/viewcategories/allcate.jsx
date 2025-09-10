import React, { useState, useEffect, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { ProjectModel } from "../../models";
import UploadFile from "../../component/custom_component/upload";
import { InputText } from "primereact/inputtext";
import { Image } from "primereact/image";
import Image_null from "../../assets/img_null.jpeg";
import Resizer from "react-image-file-resizer";
import "tailwindcss/tailwind.css";
import "../../../src/index.css";
import { InputIcon } from "primereact/inputicon";
import { IconField } from "primereact/iconfield";
import { Enumproduct } from "../../component/custom_component/enum";

const project_model = new ProjectModel();

const View = () => {
  const [projects, setProjects] = useState([]);
  let username = localStorage.getItem("username");
  const [currentProject, setCurrentProject] = useState({
    project_name: "",
    update_date: "",
    create_date: "",
    description: "",
    date: "",
    picture: "",
    loading: true,
    type: "",
    is_active: "",

    nameengcam: "",
    nameengsignal: "",
    nameengiot: "",
    nameengware: "",
    nameengopd: "",

    imagecam: "",
    imagesignal: "",
    imageiot: "",
    imageware: "",
    imageopd: "",

    detailcam: "",
    detailsignal: "",
    detailiot: "",
    detailware: "",
    detailopd: "",

    namecam: "",
    namesignal: "",
    nameiot: "",
    nameopd: "",
    nameware: "",
  });
  const [globalFilter, setGlobalFilter] = useState("");
  const [selected, setSelected] = useState(null);
  const toast = useRef(null);
  const [loading, setLoading] = useState(true);
  const [deleteProjectDialog, setDeleteProjectDialog] = useState(false);
  const [projectDialogVisible, setProjectDialogVisible] = useState(false);
  const [dialogMode, setDialogMode] = useState("add");
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const projects = await project_model.getProjectBy();
      setProjects(projects.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  const openDialog = (rowData, mode) => {
    if (mode === "edit") {
      setCurrentProject({ ...rowData });
    } else {
      setCurrentProject({
        project_name: "",
        description: "",
        type: "",
        date: "",
        picture: "",
        is_active: "",
        loading: true,
      });
    }
    setDialogMode(mode);
    setProjectDialogVisible(true);
  };

  const hideDialog = () => {
    setProjectDialogVisible(false);
    setCurrentProject({
      project_name: "",
      description: "",
      date: "",
      type: "",
      picture: "",
      is_active: "",
      loading: true,
    });
    setDialogMode("");
  };

  const handleChange = (e, name) => {
    const val = (e.target && e.target.value) || "";
    setCurrentProject((prevState) => ({
      ...prevState,
      [name]: val,
      update_by: username,
    }));
  };

  const saveProject = () => {
    console.log(_checkSubmit);
    if (!_checkSubmit()) {
      return; // Exit if validation fails
    }

    const action = dialogMode === "edit" ? updateProject : saveNewProject;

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
          }, 1000);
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
    if (!currentProject.project_name) {
      toast.current.show({
        severity: "warn",
        summary: "กรุณาระบุชื่อผลิตภัณฑ์",
        detail: `Unable to ${errorMessage}`,
        life: 3000,
      });
      return false;
    }
    if (!currentProject.description) {
      toast.current.show({
        severity: "warn",
        summary: "กรุณาระบุรายละเอียด",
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
          setCurrentProject({
            ...currentProject,
            picture: uri,
          });
          resolve(uri);
        },
        "picture"
      );
    });

  const saveNewProject = () => {
    // console.log("Saving new project:", currentProject);
    return project_model.insertProject(currentProject);
  };

  const updateProject = () => {
    // console.log("Updating project:", currentProject);
    return project_model.updateProjectById(currentProject);
  };

  const deleteProject = () => {
    project_model
      .deleteProject({
        project_table_uuid: currentProject.project_table_uuid,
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
    setDeleteProjectDialog(false);
  };

  const deleteDataDialogFooter = (
    <div>
      <button
        onClick={deleteProject}
        className="pi pi-check w-22 bg-white hover:bg-shadow-lg text-black border-2 border-solid border-black py-2 px-4 rounded ml-2"
      >
        ตกลง
      </button>
      <button
        onClick={() => setDeleteProjectDialog(false)}
        className="pi pi-times w-22 bg-white hover:bg-shadow-lg text-black border-2 border-solid border-black py-2 px-4 rounded ml-2"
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
            setCurrentProject(rowData);
            setDeleteProjectDialog(true);
          }}
        />
      </div>
    );
  };

  const dialogFooter = (
    <div>
      <button
        onClick={saveProject}
        className="pi pi-check h-10 w-22 
        bg-black hover:bg-shadow-2xl text-white py-2 px-4 border-solid rounded "
      >
        บันทึก
      </button>

      <button
        onClick={hideDialog}
        className="pi pi-times w-22 h-10 bg-red-600 hover:bg-shadow-lg text-white border-2 border-solid
  py-2 px-4 rounded ml-2"
      >
        ยกเลิก
      </button>
    </div>
  );

  const header = (
    <div className="gap-2 align-items-left text-left">
      <h4 className="m-0">เพิ่มรายการ</h4>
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
        label="เพิ่มผลิตภัณฑ์"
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
          value={projects}
          selection={selected}
          onSelectionChange={(e) => setSelected(e.value)}
          dataKey="project_table_uuid"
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
            field="project_name"
            header={
              <div style={{ display: "flex", alignItems: "center" }}>
                <i
                  className="pi pi-book"
                  style={{ fontSize: "1.5rem", marginRight: "0.5rem" }}
                />
                <span>ชื่อผลิตภัณฑ์</span>
              </div>
            }
            sortable
            style={{ minWidth: "12rem" }}
            body={(rowData) => {
              const nameFields = ["project_name"];

              const productNames = nameFields
                .map((field) => rowData[field])
                .filter((name) => name && name.trim() !== "");

              if (productNames.length === 0) {
                return <span style={{ color: "gray" }}>ไม่มีข้อมูล</span>;
              }

              const maxLength = 50; // ปรับตามความเหมาะสม
              const displayText = productNames.join(", ");

              if (displayText.length > maxLength) {
                return displayText.substring(0, maxLength) + "...";
              }

              return displayText;
            }}
            key="name"
          />
          <Column
            field="description"
            header={
              <div style={{ display: "flex", alignItems: "center" }}>
                <i
                  className="pi pi-align-left"
                  style={{ fontSize: "1.5rem", marginRight: "0.5rem" }}
                />
                <span>รายละเอียด</span>
              </div>
            }
            sortable
            style={{ minWidth: "15rem" }}
            body={(rowData) => {
              const detailFields = ["description"];

              const details = detailFields
                .map((field) => rowData[field])
                .filter((detail) => detail && detail.trim() !== "");

              if (details.length === 0) {
                return <span style={{ color: "gray" }}>ไม่มีรายละเอียด</span>;
              }

              const maxLength = 100; // ปรับตามความเหมาะสม
              const displayText = details.join(" | ");

              return (
                <div
                  style={{
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    maxWidth: "300px", // ปรับตามความเหมาะสม
                  }}
                  title={displayText} // แสดง tooltip เมื่อ hover
                >
                  {displayText.length > maxLength
                    ? displayText.substring(0, maxLength) + "..."
                    : displayText}
                </div>
              );
            }}
            key="detail"
          />
          <Column
            field="images"
            header="รูปภาพ"
            body={(rowData) => {
              const imageFields = ["picture"];

              const images = imageFields
                .map((field) => rowData[field])
                .filter((image) => image && image.trim() !== "");

              if (images.length === 0) {
                return <span style={{ color: "gray" }}>ไม่มีรูปภาพ</span>;
              }

              return (
                <Image src={images[0]} alt="รูปภาพโปรเจค" width="100" preview />
              );
            }}
            style={{ minWidth: "10rem" }}
          />

          <Column
            field="is_active"
            header={
              <div style={{ display: "flex", alignItems: "center" }}>
                <i
                  className="pi pi-ellipsis-v"
                  style={{ fontSize: "1.5rem", marginRight: "0.1rem" }}
                />
                <span>หมวดหมู่</span>
              </div>
            }
            sortable
            body={(rowData) =>
              Enumproduct.find((item) => item.id === rowData.is_active)?.name ||
              ""
            }
            style={{ minWidth: "10rem" }}
            key="is_active"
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
          visible={deleteProjectDialog}
          style={{ width: "32rem" }}
          breakpoints={{ "960px": "75vw", "641px": "90vw" }}
          header="Confirm"
          modal
          footer={deleteDataDialogFooter}
          onHide={() => setDeleteProjectDialog(false)}
        >
          <div className="confirmation-content">
            <i
              className="pi pi-exclamation-triangle mr-3"
              style={{ fontSize: "2rem" }}
            />
            {currentProject && (
              <span>
                ยืนยันที่จะลบ <b>{currentProject.project_name}</b>?
              </span>
            )}
          </div>
        </Dialog>
        <div
          className={`fixed ${
            projectDialogVisible ? "inset-0" : "hidden"
          } overflow-y-auto flex items-center justify-center z-50 bg-gray-900 bg-opacity-50`}
        >
          <div
            className="bg-white p-6 rounded-lg shadow-lg max-w-screen-lg overflow-y-auto"
            style={{ width: "30rem", height: "40rem" }}
          >
            <h2 className="text-xl font-bold text-center mb-4">
              {dialogMode === "edit" ? "แก้ไขผลิตภัณฑ์" : "เพิ่มผลิตภัณฑ์"}
            </h2>
            <div className="grid grid-cols-2 gap-x-4">
              <div className="text-left">
                <label htmlFor="projectName" className="block mb-1">
                  ชื่อผลิตภัณฑ์
                </label>
                <input
                  type="text"
                  id="projectName"
                  value={currentProject?.project_name || ""}
                  onChange={(e) =>
                    setCurrentProject({
                      ...currentProject,
                      project_name: e.target.value,
                    })
                  }
                  className="border border-gray-300 p-2 w-full rounded"
                />
              </div>
              <div className="text-left">
                <label htmlFor="type" className="block mb-1">
                  ชื่ออังกฤษ
                </label>
                <input
                  type="text"
                  id="type"
                  value={currentProject?.type || ""}
                  onChange={(e) =>
                    setCurrentProject({
                      ...currentProject,
                      type: e.target.value,
                    })
                  }
                  className="border border-gray-300 p-2 w-full rounded"
                />
              </div>
            </div>
            <div className="text-left mt-4">
              <label htmlFor="description" className="block mb-1">
                รายละเอียด
              </label>
              <input
                type="text"
                id="description"
                value={currentProject?.description || ""}
                onChange={(e) =>
                  setCurrentProject({
                    ...currentProject,
                    description: e.target.value,
                  })
                }
                className="border border-gray-300 p-2 w-full rounded"
              />
            </div>
            <div className="mt-4">
              <label htmlFor="is_active" className="block mb-1">
                หมวดหมู่
              </label>
              <select
                id="is_active"
                value={currentProject.is_active || ""}
                onChange={(e) => handleChange(e, "is_active")}
                className="border border-gray-300 p-2 w-full rounded"
              >
                {Enumproduct.map((is_active) => (
                  <option key={is_active.id} value={is_active.id}>
                    {is_active.name}
                  </option>
                ))}
              </select>
            </div>
            {currentProject && (
              <img
                src={currentProject.picture || Image_null}
                alt="Image"
                className="mt-4 w-64 rounded object-center mx-16"
              />
            )}
            <div className="mt-4">
              <label htmlFor="picture" className="block mb-1">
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
