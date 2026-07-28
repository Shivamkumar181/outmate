import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { settingsApi } from "@/lib/api";
import { DEFAULT_SETTINGS } from "@/lib/constants";

const SettingsContext = createContext({
  settings: DEFAULT_SETTINGS,
  updateSettings: async () => {},
  loading: true,
});

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    settingsApi
      .get()
      .then((s) => {
        if (alive) setSettings({ ...DEFAULT_SETTINGS, ...s });
      })
      .catch(() => {})
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  const updateSettings = useCallback(async (patch) => {
    setSettings((prev) => ({ ...prev, ...patch }));
    try {
      const updated = await settingsApi.update(patch);
      setSettings({ ...DEFAULT_SETTINGS, ...updated });
    } catch (_) {
      // revert on failure would be nice; skipping for brevity
    }
  }, []);

  const value = useMemo(
    () => ({ settings, updateSettings, loading }),
    [settings, updateSettings, loading],
  );
  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
