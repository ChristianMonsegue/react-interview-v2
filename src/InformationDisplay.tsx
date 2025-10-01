import { ImageDisplay } from "./ImageDisplay"
import type { POTDResponse } from "./useFetchPOTD"

export const InformationDisplay = ({
  url,
  media_type,
  explanation,
  title
}: POTDResponse) => {
  return <div>
    <h2 className="text-center">{title}</h2>
    <div className="flex flex-col gap-4">
      <ImageDisplay url={url} media_type={media_type} />
      <div>{explanation}</div>
    </div>
  </div>
}