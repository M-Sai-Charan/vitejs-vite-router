import { useNavigate } from 'react-router-dom';

function PageNotFound() {
  const navigate = useNavigate();
  function navigateToLogin() {
    navigate('/');
  }
  return (
    <>
      <h1>Page Not Found</h1>
      <button onClick={navigateToLogin}>Back to Login</button>
    </>
  );
}
export default PageNotFound;
