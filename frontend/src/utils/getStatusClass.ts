// function to return proper SCSS class based on status code
export const getStatusClass = (status: number) => {
  if (status >= 200 && status < 300) return "status-success";
  if (status >= 400 && status < 500) return "status-warning";
  if (status >= 500) return "status-error";
  return "status-default";
};

// function to return proper SCSS class based on api method
export const getMethodClass = (method: string) => {
  const lowerMethod = method.toLocaleLowerCase();
  if (lowerMethod === "get") return "method-success";
  if (lowerMethod === "delete") return "method-error";
  if (lowerMethod === "post" || lowerMethod === "put" || lowerMethod === "patch") return "method-warning";
  return "method-default"
}