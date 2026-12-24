import { useState, useEffect } from "react";
import { EUROPEAN_LANGUAGES } from "../languages";
import {
  Box,
  ToggleButton,
  ToggleButtonGroup,
  Button,
  CircularProgress,
  Typography,
} from "@mui/material";
import type { BaseSubOptionsProps } from "./options";
import {
  getActiveLanguagePacks,
  updateLanguagePacks,
} from "@/entrypoints/background/messaging/messaging";
import { filterDuplicates } from "@/entrypoints/background/messaging/utils/cahce";
import { Legend } from "./legend";

interface LangOptionsProps extends BaseSubOptionsProps {}

function LanguageOptions(props: LangOptionsProps) {
  const [languages, setLanguages] = useState<string[]>([]);
  const [cachedLanguages, setCachedLanguages] = useState<string[]>([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadPacks = async () => {
      try {
        const languagePacks = await getActiveLanguagePacks();
        console.log("loaded packs:", languagePacks);
        if (isMounted && languagePacks) {
          setLanguages(languagePacks.available);
          setCachedLanguages(languagePacks.cached);
        }
      } catch (error) {
        console.error("failed to fetch language packs: ", error);
      } finally {
        if (isMounted) setInitialLoading(false);
      }
    };

    loadPacks();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSelectionSaving = async () => {
    setIsSaving(true);
    try {
      await updateLanguagePacks(languages);
    } catch (error) {
      console.error("failed to update language Packs: ", error);
    } finally {
      setIsSaving(false);
      setCachedLanguages(filterDuplicates(cachedLanguages, languages));
    }
  };

  if (props.hidden) return null;

  if (initialLoading) {
    return (
      <Box className="loading-screen">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box hidden={props.hidden} className={props.className}>
      <Legend></Legend>
      <ToggleButtonGroup
        value={languages}
        onChange={(_, newLanguages) => {
          if (newLanguages.length > 0) {
            setLanguages(newLanguages);
          }
        }}
      >
        {EUROPEAN_LANGUAGES.map((lang) => {
          const isCached = cachedLanguages.includes(lang.code);

          return (
            <ToggleButton
              key={lang.code}
              value={lang.code}
              sx={isCached ? { color: "success.main" } : undefined}
            >
              {lang.name}
            </ToggleButton>
          );
        })}
      </ToggleButtonGroup>

      <Button
        className="floating-sticky"
        onClick={handleSelectionSaving}
        disabled={isSaving || languages.length === 0}
      >
        {isSaving ? "Saving..." : "Save selection"}
      </Button>
    </Box>
  );
}

export default LanguageOptions;
