export const convertToDate = (formattedDate: string): Date => {
  return new Date(
    Number(formattedDate.slice(0, 4)),
    Number(formattedDate.slice(4, 6)) - 1,
    Number(formattedDate.slice(6, 8)),
  );
};

export const convertToMinutes = (formattedTime: string): number => {
  const hours = Number(formattedTime.slice(0, 2));
  const minutes = Number(formattedTime.slice(2, 4));
  if (
    hours > 23 ||
    minutes > 59 ||
    Number.isNaN(hours) ||
    Number.isNaN(minutes)
  )
    throw new Error(`Impossibile convertire in orario ${formattedTime}`);
  return hours * 60 + minutes;
};

export const toFormattedDate = (date: Date): string => {
  return `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`;
};

export const toItalianDate = (date: Date): string => {
  const formatter = new Intl.DateTimeFormat('it-IT', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  return formatter.format(date);
};
