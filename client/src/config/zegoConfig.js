// ZegoCloud Configuration
export const ZEGO_CONFIG = {
  // IMPORTANT: Replace these with YOUR OWN credentials from https://console.zegocloud.com/
  // Go to: ZegoCloud Console > Projects > Select/Create a Project > Get App ID & Server Secret
  // These are placeholder values - they WILL NOT WORK without valid credentials
  APP_ID: parseInt(import.meta.env.VITE_ZEGO_APP_ID || "524565525"),
  SERVER_SECRET:
    import.meta.env.VITE_ZEGO_SERVER_SECRET ||
    "1238b43d7a2a0a2a6d7dd4db8f6c4fb6",

  // Alternative test credentials if the above don't work
  ALTERNATIVE_APP_ID: parseInt(import.meta.env.VITE_ZEGO_ALT_APP_ID || "0"),
  ALTERNATIVE_SERVER_SECRET: import.meta.env.VITE_ZEGO_ALT_SERVER_SECRET || "",

  // Meeting configuration
  DEFAULT_SCENARIO: "GroupCall", // GroupCall, OneOnOneCall, LiveStreaming
  SHOW_PRE_JOIN_VIEW: true,
  AUTO_START_CAMERA: false,
  AUTO_START_MICROPHONE: false,

  // Error handling
  MAX_RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 2000, // 2 seconds
};

// Function to generate user credentials
export const generateUserCredentials = () => {
  const timestamp = Date.now();
  const randomSuffix = Math.random().toString(36).substring(2, 8);

  return {
    userID: `user_${timestamp}_${randomSuffix}`,
    userName: `User_${randomSuffix.toUpperCase()}`,
  };
};

// Function to validate ZegoCloud configuration
export const validateZegoConfig = () => {
  const { APP_ID, SERVER_SECRET } = ZEGO_CONFIG;

  if (!APP_ID || APP_ID === 0) {
    throw new Error("Invalid ZegoCloud App ID");
  }

  if (!SERVER_SECRET || SERVER_SECRET.length < 10) {
    throw new Error("Invalid ZegoCloud Server Secret");
  }

  return true;
};
