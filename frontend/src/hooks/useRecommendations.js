import { useState } from "react";
import { fetchRecommendations } from "../services/api";

export const useRecommendations = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const requestRecommendations = async payload => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchRecommendations(payload);
      setData(response);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, requestRecommendations };
};
