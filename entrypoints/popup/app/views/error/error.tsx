import { Box, Button, Typography, CircularProgress } from "@mui/material";
import type { BaseViewProps } from "../../App";
import { reinitializeOffscreen } from "@/entrypoints/background/messaging/messaging";
import { OK } from "@/entrypoints/background/messaging/utils/status";

interface ErrorViewProps extends BaseViewProps {}

function ErrorView(props: ErrorViewProps) {
  const [isLoading, setIsLoading] = useState(false);
  const handleReinitialization = async () => {
    setIsLoading(true);
    try {
      const status = await reinitializeOffscreen();
      if (status === OK) {
        props.setView("index");
      }
    } catch (err) {
      console.error("Reinitialization failed:", err);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      <Box className="header">
        <Typography variant="h3" component="div">
          ERROR
        </Typography>
      </Box>
      <Box className="content">
        <Typography variant="body2" color="text.error">
          Failed to initialize the Tesseract.js, please check your internet
          connection then press the Reinitialize button.
        </Typography>
        <Button
          className="btn"
          disabled={isLoading}
          onClick={handleReinitialization}
        >
          <Typography color="text.error">Reinitialize</Typography>
        </Button>
      </Box>
    </>
  );
}

export default ErrorView;
