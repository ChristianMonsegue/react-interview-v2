import { useState } from "react";
import "./App.css";
import { useFetchPOTD } from "./useFetchPOTD";
import { DateTime } from "luxon";
import { DateNavigation } from "./DateNavigation";
import { InformationDisplay } from "./InformationDisplay";

function App() {
  const [currentDate, setCurrentDate] = useState<string>(
    DateTime.utc().toISODate()
  );
  const { data, isLoading } = useFetchPOTD(currentDate);

  const navigateToNewPOTD = (date: string) => {
    setCurrentDate(date);
  }

  return (
    <main className="flex justify-center">
      <div className="flex flex-col w-md gap-4">
        <h1 className="font-bold text-center">NASA Astronomy Picture of the Day</h1>
        <DateNavigation className="justify-center" currentDate={currentDate} onPrevDay={navigateToNewPOTD} onNextDay={navigateToNewPOTD} />
        {!isLoading && !!data && <InformationDisplay {...data} />}
      </div>
    </main>
  );
}

export default App;
