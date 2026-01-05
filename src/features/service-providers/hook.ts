import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";

export const useServiceProvidersHook = () => {
  const { id } = useParams();
  const { i18n } = useTranslation();
  const queryClient = useQueryClient();

  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(
    null
  );

  const { data, error, isLoading } = useQuery({
    queryKey: ["service-providers", id, i18n.language],
    queryFn: () => api.all(id || "", {}),
    select: (res) => res?.data,
  });

  useEffect(() => {
    if (data) {
      const timer = setTimeout(() => {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (position) => {
              setLocation({
                lat: position.coords.latitude,
                lng: position.coords.longitude,
              });
            },
            (err) => {
              console.error("Error getting location", err);
            }
          );
        }
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [data]);

  useEffect(() => {
    if (location) {
      queryClient.fetchQuery({
        queryKey: ["service-providers", id, i18n.language, location],
        queryFn: () =>
          api.all(id || "", {
            lat: location.lat,
            lng: location.lng,
          }),
      });
    }
  }, [location, id, i18n.language, queryClient]);

  return { data, error, isLoading };
};
