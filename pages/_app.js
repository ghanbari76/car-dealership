// Custom App component: wraps every page with the shared Layout
// and loads global styles once for the entire app.

import Layout from "../components/layout/Layout";
import "../styles/globals.css";

export default function App({ Component, pageProps }) {
  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  );
}