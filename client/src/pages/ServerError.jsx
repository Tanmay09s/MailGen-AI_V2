import ErrorPage from "../components/ErrorPage";

const ServerError = () => (
  <ErrorPage
    code="500"
    title="Something broke on our end."
    message="The server hit an unexpected error. It's not you — try again in a moment."
    onRetry={() => window.location.reload()}
  />
);

export default ServerError;
