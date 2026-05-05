import axios from "axios";
import { useEffect, useState } from "react";
import { postEndPoint } from "../Api/Urls";
const usePosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  const fetchPosts = async (pageNumber) => {
    if (pageNumber === 1) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }
    setError(null);
    let timer
    try {
      const res = await axios.get(
        `${postEndPoint}?_page=${pageNumber}&_limit=6`,
      );
      if (res.data.length === 0) {
        setHasMore(false);
        return;
      }
      setPosts((prev) => [...prev, ...res.data]);
    } catch (err) {
      setError(err.message);
    } finally {
      timer = setTimeout(() => {
        setLoading(false);
        setLoadingMore(false);
      }, 200); //added delay to fetch api takes time so skeleton will be visible
    }

    return () => clearTimeout(timer);
  };

  useEffect(() => {
    fetchPosts(page);
  }, [page]);

  const fetchMore = () => {
    setPage((prev) => prev + 1);
  };

  return { posts, error, loading, fetchMore, hasMore, loadingMore };
};

export default usePosts;
