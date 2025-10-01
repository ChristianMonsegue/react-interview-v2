import { DateTime } from "luxon";
import { convertISOToUTCDateTime } from "./helpers";
import { ArrowLeftCircleIcon } from "@heroicons/react/20/solid";
import { ArrowRightCircleIcon } from "@heroicons/react/20/solid";

type DateNavigationProps = {
  currentDate: string;
  onPrevDay: (prevDate: string) => void;
  onNextDay: (nextDate: string) => void;
  className?: string;
}

export const DateNavigation = ({
  currentDate,
  onPrevDay,
  onNextDay,
  className
}: DateNavigationProps) => {
  const isToday = convertISOToUTCDateTime(currentDate).hasSame(DateTime.utc(), 'day');

  const selectPrev = () => {
    onPrevDay(convertISOToUTCDateTime(currentDate).minus({ days: 1 }).toISODate() || currentDate);
  };

  const selectNext = () => {
    onNextDay(convertISOToUTCDateTime(currentDate).plus({ days: 1 }).toISODate() || currentDate);
  };

  return <div className={`flex gap-2 flex-column ${className}`}>
    <button onClick={selectPrev}><ArrowLeftCircleIcon height={20} width={20} />
    </button>
    <div>{currentDate}</div>
    <button disabled={isToday} onClick={selectNext}><ArrowRightCircleIcon height={20} width={20} /></button>
  </div>
}