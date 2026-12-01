import toast from "react-hot-toast";

// copy to clipboard function
export const copyToClipboard = async (text: string, e: React.MouseEvent) => {
  try {
    e.stopPropagation();
    await navigator.clipboard.writeText(text);
    toast.success("Copied successfully.")
  }
  catch (e) {
    console.log('Failed to copy', e)
    toast.error("Failed to copy.")
  }
}