import ErrorPage from "../components/ErrorPage";

const NotFound = () => (
  <ErrorPage
    code="404"
    title="This page went undelivered."
    message="The page you're looking for doesn't exist, or it moved somewhere we can't find it."
  />
);

export default NotFound;
