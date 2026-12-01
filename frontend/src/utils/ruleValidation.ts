
// function to validate "Create / Update Rule" form

interface RuleFormData {
  method: string;
  path: string;
  statusCode: number | string;
  delay: number;
  responseBody: string;
  headers: { key: string; value: string }[];
}

interface ValidationResult {
  isValid: boolean;
  errorMessage?: string;
  cleanedData: {
    method: string;
    path: string;
    statusCode: number;
    delay: number;
    responseBody: unknown;
    headers: Record<string, string>;
  } | null;
}

export const validateAndCleanRuleForm = (formData: RuleFormData): ValidationResult => {
  // path validation
  const trimmedPath = formData?.path?.trim();
  if (!trimmedPath) {
    return { isValid: false, errorMessage: "Endpoint path is required.", cleanedData: null };
  };
  if (!trimmedPath.startsWith("/")) {
    return { isValid: false, errorMessage: "Path must start with a '/' (e.g., /api/users).", cleanedData: null };
  };
  if (trimmedPath.includes(" ")) {
    return { isValid: false, errorMessage: "Path cannot contain spaces.", cleanedData: null };
  };

  // status code validation
  const status = Number(formData?.statusCode);
  if (!status || status < 100 || status > 599) {
    return { isValid: false, errorMessage: "Please enter a valid HTTP status code (100-599).", cleanedData: null };
  };

  // json body validation
  let parsedBody = {};
  if (formData?.responseBody?.trim()) {
    try {
      parsedBody = JSON.parse(formData?.responseBody);
    }
    catch (e) {
      console.log('Invalid Response Body', e);
      return { isValid: false, errorMessage: "Invalid JSON format in Response Body. Please fix it.", cleanedData: null };
    }
  }

  // custom headers validation
  const cleanedHeaders = formData?.headers?.filter(
    (h) => h?.key?.trim() !== "" && h?.value?.trim() !== ""
  );

  // return success with cleaned data
  return {
    isValid: true,
    cleanedData: {
      method: formData?.method,
      path: trimmedPath,
      statusCode: status,
      delay: formData?.delay,
      responseBody: parsedBody,
      headers: cleanedHeaders?.reduce((acc, curr) => {
        acc[curr.key] = curr?.value;
        return acc;
      }, {} as Record<string, string>),
    },
  };
}