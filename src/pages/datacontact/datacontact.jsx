import React, { useState, useEffect } from "react";
import { ProjectModel } from "../../models";
import Ourproduct from "../../assets/banner/ourproduct.png";
import { Divider } from "primereact/divider";
import Banner from "../../assets/banner/Allcate.png"
const project_model = new ProjectModel();

const ProjectList = () => {
  const [projects, setProjects] = useState([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [loading, setLoading] = useState(true);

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
  return (
    <div className=" bg-white mx-auto">
      <img src={Banner} className="mx-auto" alt="Our Product" style={{ width: '100%' }} />
      <div className="mt-10 lg:px-40 md:px-44 sm:px-20 pt-19 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 justify-center justify-items-center bg-white max-w-screen-xlg mx-auto">
      {projects.map((project, index) => (
          <a
            key={index}
            className="flex flex-col items-center drop-shadow-xl hover:shadow-2xl transition-shadow duration-500 overflow-hidden bg-white mb-8  lg:w-72 md:h-70 lg:h-74 sm:h-70 border-2">
            <img className="flex " src={project.picture} alt={project.project_name} />
            <Divider className="bg-gray-200 h-0.5 mb-3 w-40 hover:w-100" />
              <p className="text-black sm:text-xl mt-2 ">{project.project_name}</p>
          </a>
        ))}
      </div>
    </div>
  );
};

export default ProjectList;
