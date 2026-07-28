import ErrorPage from "../components/ErrorPage";

const Unauthorized = () => (
  <ErrorPage
    code="401"
    title="Session expired."
    message="You've been signed out, or don't have access to this page. Log in again to continue."
  />
);

export default Unauthorized;
