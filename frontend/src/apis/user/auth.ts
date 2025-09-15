export const redirectToGoogleLogin = () => {
  const googleLoginURL = `${import.meta.env.VITE_API_BASE_URL}/oauth/google/login`;
  window.location.href = googleLoginURL;
};
