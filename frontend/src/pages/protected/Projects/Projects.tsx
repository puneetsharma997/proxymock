
import { Plus } from "lucide-react";
import CustomButton from "../../../components/common/CustomButton/CustomButton";
import ProjectCard from "./components/ProjectCard/ProjectCard";
import NewProject from "./components/NewProject/NewProject";
import { useCallback, useState } from "react";
import ConfirmProjectDelete from "./components/ConfirmProjectDelete/ConfirmProjectDelete";
import { useProjects } from "../../../api/projects";
import Loader from "../../../components/common/Loader/Loader";
import { useDebounce } from "../../../hooks/useDebounce";
import SearchBar from "../../../components/common/SearchBar/SearchBar";
import "./projects.scss";
import { ScrollObserver } from "../../../components/common/ScrollObserver/ScrollObserver";
import NoDataAvailable from "../../../components/common/NoDataAvailable/NoDataAvailable";

// Projects list page
const Projects = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<string | null>(null);

  // searchbar states
  const [searchText, setSearchText] = useState("");
  const debouncedSearch = useDebounce(searchText, 400);

  // fetch projects from backend
  const {
    data,
    isLoading, isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useProjects(debouncedSearch);

  // flatten the paginated response into a single array for rendering
  const allProjects = data?.pages?.flatMap((page) => page.data) ?? [];

  // function to close create new project modal
  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  // function to close modal after project creation
  const handleProjectCreateSuccess = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  // function to open confirm project delete modal
  const handleInitiateProjectDelete = useCallback(async (projectId: string) => {
    setProjectToDelete(projectId);
  }, []);

  // function to close confirm project delete modal
  const handleCloseProjectDeleteModal = useCallback(() => {
    setProjectToDelete(null)
  }, []);

  // function to close delete modal
  const handleProjectDeleteSuccess = useCallback(() => {
    setProjectToDelete(null);
  }, []);


  return (
    <div className="projects-container">

      {isModalOpen &&
        <NewProject
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSuccess={handleProjectCreateSuccess}
        />
      }

      {projectToDelete !== null &&
        <ConfirmProjectDelete
          projectId={projectToDelete}
          onClose={handleCloseProjectDeleteModal}
          onSuccess={handleProjectDeleteSuccess}
        />
      }

      {/* Header Section */}
      <div className="projects-header">
        <div className="header-titles">
          <h1>Your Projects</h1>
          <p>Manage your mock APIs and test endpoints</p>
        </div>

        <CustomButton
          label="Create New Project"
          type="primary"
          htmlType="button"
          onClick={() => setIsModalOpen(true)}
          icon={<Plus size={18} />}
          iconPlacement="start"
          className="create-new-project"
        />
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <SearchBar
          searchText={searchText}
          onSearchChange={setSearchText}
          placeholder="Search projects by name..."
        />
      </div>

      {/* Grid Section */}
      <div className="projects-grid">
        {
          isLoading ?
            <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "center", alignItems: "center", marginTop: "-5rem" }}>
              <Loader loadingText="your projects" />
            </div>
            :
            isError ?
              <p>Failed to load projects. Please try again later.</p>
              :
              allProjects.length === 0 ?
                <div style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", marginTop: "6rem" }}>
                  <NoDataAvailable
                  description="You don't have any projects."
                  imageStyle={{ width: "10rem", height: "10rem"}}
                  />
                  <span style={{ color: "#475569", fontSize: "14px", marginTop: "0.5rem"}}>Click on "Create New Project" button to create a project.</span>
                </div>
                :
                <>
                  {/* data mapping */}
                  {allProjects.map((project) => (
                    <ProjectCard
                      key={project.projectId}
                      project={project}
                      onDelete={handleInitiateProjectDelete}
                    />
                  ))}

                  {/* scroll observer and load more projects */}
                  {hasNextPage && (
                    <div style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", alignItems: "center", padding: "1rem", gap: "0.5rem" }}>
                      <ScrollObserver
                        onIntersect={fetchNextPage}
                        isFetchingNextPage={isFetchingNextPage}
                        hasNextPage={hasNextPage}
                      />

                      {isFetchingNextPage && (
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-muted)", fontSize: "0.9rem" }}>
                          <Loader loadingText="more projects" />
                        </div>
                      )}
                    </div>
                  )}
                </>
        }
      </div>
    </div>
  );
};

export default Projects;
