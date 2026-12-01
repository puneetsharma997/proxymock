// function to format date
export const formatDate = (dateInput: string | Date | number, includeTime: boolean = false) => {
  const date = new Date(dateInput);

  if (isNaN(date.getTime())) {
    return "Invalid Date";
  }

  const options: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  };

  if (includeTime) {
    options.hour = 'numeric';
    options.minute = '2-digit';
    options.second = '2-digit';
    options.hour12 = true;
  }

  return date.toLocaleString('en-US', options);
}