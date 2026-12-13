import { useState, useEffect } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import IndexView from "./views/index";
import OptionsView from "./views/options/ui/options";
import ErrorView from "./views/error/error";
import {
  getShortcut,
  getStatus,
} from "@/entrypoints/background/messaging/messaging";
import type { ShortCut } from "./views/options/ui/shortcutOptions";
import "@/entrypoints/popup/style/styles.css";
import {
  LOADING,
  OFFSCREEN_INITIALIZATION_FAILED,
  OK,
  type ExtensionStatus,
} from "@/entrypoints/background/messaging/utils/status";

export type BaseViewProps = {
  setView: (target: string) => void;
  shortcut: ShortCut;
  className: string;
};

function App() {
  const [shortCut, setShortCut] = useState<ShortCut | null>(null);
  const [status, setStatus] = useState<ExtensionStatus>(LOADING);
  const [view, setView] = useState("index");
  const baseClasses = "";

  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval>;

    const pollStatus = async () => {
      try {
        const currentStatus = await getStatus();
        console.debug("Polled Status: ", currentStatus);
        setStatus(currentStatus);

        if (!shortCut) {
          const records = await getShortcut();
          setShortCut(records);
        }

        if (
          currentStatus === OK ||
          currentStatus === OFFSCREEN_INITIALIZATION_FAILED
        ) {
          clearInterval(intervalId);
        }
      } catch (err) {
        console.error("Polling error:", err);
      }
    };

    pollStatus();

    intervalId = setInterval(pollStatus, 1000);

    return () => clearInterval(intervalId);
  }, []);

  if (status === OFFSCREEN_INITIALIZATION_FAILED) {
    return (
      <ErrorView
        setView={setView}
        shortcut={shortCut!}
        className={baseClasses}
      />
    );
  }

  if (status === LOADING || !shortCut) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          p: 3,
          gap: 1.5,
        }}
      >
        <CircularProgress size={28} />
        <Typography variant="body2" color="text.secondary">
          Initializing extension...
        </Typography>
      </Box>
    );
  }

  return (
    <>
      {view === "index" && (
        <IndexView
          setView={setView}
          shortcut={shortCut}
          className={baseClasses}
        />
      )}
      {view === "options" && (
        <OptionsView
          setView={setView}
          shortcut={shortCut}
          className={baseClasses}
        />
      )}
       {view === "error" && (
        <ErrorView
          setView={setView}
          shortcut={shortCut}
          className={baseClasses}
        />
      )}
    </>
  );
}

export default App;