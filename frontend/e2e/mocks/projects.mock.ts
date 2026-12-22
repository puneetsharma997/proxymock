// Base project object
const baseProject = {
  _id: "64f1a2b3c4d5e6f7g8h9i0j1",
  name: "Test Project",
  description: "A test project for E2E testing",
  projectId: "prj_test123",
  owner: "64f1a2b3c4d5e6f7g8h9i0j2",
  corsOrigins: ["*"],
  isDeleted: false,
  createdAt: "2024-01-01T00:00:00.000Z",
  updatedAt: "2024-01-01T00:00:00.000Z"
};

// Create Project Success (201)
export const mockCreateProjectSuccess = {
  success: true,
  message: "Project created successfully.",
  data: {
    ...baseProject,
    projectId: "prj_new456"
  }
};

// Create Project Error - Duplicate Name (400)
export const mockCreateProjectError = {
  success: false,
  message: "A project with this name already exists."
};

// Get All Projects Success (200)
export const mockGetProjectsSuccess = {
  success: true,
  count: 2,
  total: 2,
  data: [
    {
      ...baseProject,
      projectId: "prj_test123",
      rulesCount: 5,
      lastRequestedAt: "2024-01-15T10:30:00.000Z"
    },
    {
      ...baseProject,
      _id: "64f1a2b3c4d5e6f7g8h9i0j3",
      projectId: "prj_test789",
      name: "Another Project",
      rulesCount: 2,
      lastRequestedAt: null
    }
  ]
};

// Get All Projects Empty (200)
export const mockGetProjectsEmpty = {
  success: true,
  count: 0,
  total: 0,
  data: []
};

// Get Single Project Success (200)
export const mockGetProjectByIdSuccess = {
  success: true,
  data: {
    ...baseProject,
    projectId: "prj_test123",
    rulesCount: 5,
    lastRequestedAt: "2024-01-15T10:30:00.000Z"
  }
};

// Update Project Success (200)
export const mockUpdateProjectSuccess = {
  success: true,
  message: "Project updated successfully.",
  data: {
    ...baseProject,
    name: "Updated Project Name",
    description: "Updated description"
  }
};

// Update CORS Success (200)
export const mockUpdateCorsSuccess = {
  success: true,
  message: "CORS origins updated successfully.",
  data: {
    ...baseProject,
    corsOrigins: ["https://myfrontend.com", "http://localhost:5173"]
  }
};

// Delete Project Success (200)
export const mockDeleteProjectSuccess = {
  success: true,
  message: "Project deleted successfully."
};

// Project Not Found (404)
export const mockProjectNotFound = {
  success: false,
  message: "Project not found."
};