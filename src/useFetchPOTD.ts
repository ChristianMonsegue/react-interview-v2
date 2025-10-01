import useSWR from 'swr';
import { convertISOToUTCDateTime } from './helpers';
import { useState } from 'react';

export const MEDIA_TYPES = {
  VIDEO: 'video',
  IMAGE: 'image',
} as const;

export type MEDIA_TYPE = typeof MEDIA_TYPES[keyof typeof MEDIA_TYPES];

export type POTDResponse = {
  date: string;
  title: string;
  url: string;
  explanation: string;
  media_type: MEDIA_TYPE;
}

type CachedData = {
  [date: string]: POTDResponse;
}

const API_KEY = 'rUYTaLdSs1h52WhldcLoE1XlGwc5mgf3nNxeZwOY';

const generateUrl = (date: string) => { // YYYY MM DD
  const queryParams = new URLSearchParams();
  queryParams.append('api_key', API_KEY);
  queryParams.append('start_date', convertISOToUTCDateTime(date).minus({ days: 5 }).toISODate() || '');
  queryParams.append('end_date', date);
  return `https://api.nasa.gov/planetary/apod?${queryParams.toString()}`;
}

export const useFetchPOTD = (date: string) => {
  const [cache, setCache] = useState<CachedData>({});

  const { data, isLoading } = useSWR<POTDResponse>(generateUrl(date), async (url: string) => {
    if (cache[date]) {
      return cache[date];
    }

    const response = await fetch(url);
    const jsonResponse: POTDResponse[] = await response.json();
    jsonResponse.forEach((potdData, index) => {
      if (index !== jsonResponse.length - 1) {
        const img = new Image();
        img.src = potdData.url;
      }

      setCache((oldCache) => ({
        ...oldCache,
        [potdData.date]: { ...potdData }
      }))
    });

    return jsonResponse[jsonResponse.length - 1];
  });

  return {
    data,
    isLoading,
  }
}