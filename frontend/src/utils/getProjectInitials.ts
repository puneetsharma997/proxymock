
// helper function to get project initials
export const getProjectInitials = (name: string) => {
  return name.split(" ").map((word) => word[0]).join("").toUpperCase().slice(0, 2);
}