import { Toaster } from "react-hot-toast";
import MobileDisclaimer from "./components/common/MobileDisclaimer/MobileDisclaimer";
import useWindowDimension from "./hooks/useWindowDimensions";
import ThemeProvider from "./providers/ThemeProvider";
import { AppRouter } from "./routes/AppRouter";
import QueryProvider from "./providers/QueryProvider";
import { GoogleOAuthProvider } from "@react-oauth/google";

function App() {
  const { isMobile } = useWindowDimension();

  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || "";

  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      <QueryProvider>
        <ThemeProvider>
          {isMobile ?
            <MobileDisclaimer />
            :
            <AppRouter />
          }

          <Toaster
            position="top-right"
            containerStyle={{
              zIndex: 1080,
              top: "4.5rem",
              right: "1rem"
            }}
            toastOptions={{
              className: "react-hot-toast",
              duration: 4200,
              style: {
                background: "var(--bg-paper)",
                color: "var(--text-primary)",
                border: "1px solid var(--border-color)",
                fontSize: "0.95rem"
              }
            }}
          />
        </ThemeProvider>
      </QueryProvider>
    </GoogleOAuthProvider>
  )
}

export default App;
