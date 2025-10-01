import { DateTime } from "luxon";

export const convertISOToUTCDateTime = (ISODate: string) => {
  const [year, month, day] = ISODate.split('-');
  return DateTime.utc(Number(year), Number(month), Number(day))
};