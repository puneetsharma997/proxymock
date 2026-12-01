// In-memory store for active SSE connections
// Structure: Map<projectId, Set<Response>>

const activeClients = new Map();

// Add a new client connect for a specific project
const addClient = (projectId, res) => {
  if (!activeClients.has(projectId)) {
    activeClients.set(projectId, new Set());
  }
  activeClients.get(projectId).add(res);
};

// Remove a client connection when they disconnect (for memory leak prevention)
const removeClient = (projectId, res) => {
  if (activeClients.has(projectId)) {
    activeClients.get(projectId).delete(res);

    // delete entry from map if there is no client connected
    if (activeClients.get(projectId).size === 0) {
      activeClients.delete(projectId);
    }
  }
};

// Broadcast a new log to all connected clients of a specific project
const sendLog = (projectId, logData) => {
  if (activeClients.has(projectId)) {
    const clients = activeClients.get(projectId);

    // sse format requires data to be sent as "data: <JSON>\n\n"
    const dataString = `data: ${JSON.stringify(logData)}\n\n`;

    clients.forEach((client) => {
      try {
        client.write(dataString);
      }
      catch (error) {
        // if write fails, remove the dead client to prevent memory leaks
        console.error("Error writing to SSE client, removing:", error.message);
        clients.delete(client);
      }
    });
  }
};

module.exports = {
  addClient,
  removeClient,
  sendLog
}