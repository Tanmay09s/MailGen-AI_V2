import ErrorPage from "../components/ErrorPage";

const NetworkOffline = () => (
  <ErrorPage
    code="OFFLINE"
    title="You're offline."
    message="Check your connection. Your drafts are safe — nothing was lost."
    onRetry={() => window.location.reload()}
  />
);

export default NetworkOffline;
