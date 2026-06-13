import { Navigate, Route, Routes } from "react-router-dom";
import MovieDetailPage from "~/pages/MovieDetailPage";
import MoviesPage from "~/pages/MoviesPage";

const Router = () => (
  <Routes>
    <Route path="/" element={<MoviesPage />} />
    <Route path="/movies/:imdbId" element={<MovieDetailPage />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default Router;
