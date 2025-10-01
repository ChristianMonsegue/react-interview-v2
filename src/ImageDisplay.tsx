import { useState } from "react";
import { MEDIA_TYPES, type POTDResponse } from "./useFetchPOTD"

type ImageDisplayProps = Pick<POTDResponse, 'url' | 'media_type'> & {
  className?: string;
};

export const ImageDisplay = ({
  url,
  media_type,
  className,
}: ImageDisplayProps) => {
  const [isLoading, setIsLoading] = useState(true);

  if (media_type === MEDIA_TYPES.VIDEO) {
    return <div>Cannot be displayed</div>
  }

  const onLoad = () => {
    setIsLoading(false);
  }

  return <div className={`w-100 h-100 ${className}`}>
    <div className={isLoading ? 'block' : 'hidden'}>Loading...</div>
    <img className={`object-fit w-full h-100 ${isLoading ? 'hidden' : 'block'}`} src={url} onLoad={onLoad} onError={onLoad} />
  </div>
}