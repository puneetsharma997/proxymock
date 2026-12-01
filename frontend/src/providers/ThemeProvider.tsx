/**
 * global theme provider wrapping the entire application.
 * configures ant design's ConfigProvider and App contexts.
 * securely handles client-side theme switching (light/dark/system) via css variables
 */

import { useEffect, type ReactNode } from "react";
import { lightTheme, darkTheme } from "../lib/antd.theme";
import { App as AntApp, ConfigProvider } from "antd";
import { useThemeStore } from "../store";

interface ThemeProviderProps {
  children: ReactNode
}

// Theme Provider
const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const { theme } = useThemeStore();
  const isDark = theme === "dark";

  // set theme attribute when page  refresh
  useEffect(() => {
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }, [theme, isDark]);

  return (
    <ConfigProvider theme={isDark ? darkTheme : lightTheme}>
      <AntApp>
        {children}
      </AntApp>
    </ConfigProvider>
  )
}

export default ThemeProvider;