import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ProjectModel } from "../../models";
import Ourproduct from "../../assets/banner/ourproduct.png";
import { Divider } from "primereact/divider";
import Bannercamera from "../../assets/banner/Smartopd.png";
import Bannercameraa from "../../assets/banner/cameraa.png";
import Bannercameraaa from "../../assets/banner/bannertwo.png";
import Bannercameraaaa from "../../assets/banner/Software.png";
import Bannercameraaaaa from "../../assets/banner/IOT.png";

const project_model = new ProjectModel();

const ProjectList = () => {
  const [projects, setProjects] = useState([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await project_model.getProjectBy();
      setProjects(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  // Filter projects based on is_active
  const filteredProjects = projects.filter((project) =>
    id === "1"
      ? project.is_active === "1"
      : id === "2"
      ? project.is_active === "2"
      : id === "3"
      ? project.is_active === "3"
      : id === "4"
      ? project.is_active === "4"
      : id === "5"
      ? project.is_active === "5"
      : true
  );

  return (
    <div className="text-center gap-5 bg-white h-50rem justify-items-center ">
      <img
        src={
              id === "1"
            ? Bannercameraa
            : id === "2"
            ? Bannercameraaa
            : id === "3"
            ? Bannercameraaaa
            : id === "4"
            ? Bannercameraaaaa
            : id === "5"
            ? Bannercamera
            : Ourproduct
        }
        className="text-align-center ml-auto mr-auto"
        alt="Our Banner"
        style={
          id === "1"
            ? { width: "100%" }
            : id === "2"
            ? { width: "100%" }
            : id === "3"
            ? { width: "100%" ,}
            : id === "4"
            ? { width: "100%" , height: "100%" }
            : id === "5"
            ? { width: "100%" , height: "100%" }
            : {}
        }
      />
      <div className="mt-10 lg:px-40 md:px-44 sm:px-20 pt-19 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 justify-center justify-items-center bg-white max-w-screen-xlg mx-auto">
        {filteredProjects.map((project, index) => (
          <a
            key={index}
            className="flex flex-col items-center drop-shadow-xl hover:shadow-2xl transition-shadow duration-500 overflow-hidden bg-white mb-8  lg:w-72 md:h-70 lg:h-74 sm:h-70 border-2"
          >
            <img
              className="flex "
              src={project.picture}
              alt={project.project_name}
            />
            <Divider className="bg-gray-200 h-0.5 mb-3 w-40 hover:w-100" />
            <p className="text-black sm:text-xl mt-2 ">
              {project.project_name}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
};

export default ProjectList;
