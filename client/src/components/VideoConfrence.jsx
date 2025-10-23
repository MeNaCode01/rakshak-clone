import React, { useState, useEffect } from "react";
import Section from "./Section";
import { useParams } from "react-router-dom";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
import {
  ZEGO_CONFIG,
  generateUserCredentials,
  validateZegoConfig,
} from "../config/zegoConfig";

const VideoConference = () => {
  const { id } = useParams();
  const roomID = id;
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [debugInfo, setDebugInfo] = useState("");

  useEffect(() => {
    if (roomID) {
      // Set a timeout to prevent infinite hanging
      const timeoutId = setTimeout(() => {
        if (isLoading) {
          setError(
            "Connection timeout - the meeting room is taking too long to initialize. Please check your internet connection and try again."
          );
          setIsLoading(false);
        }
      }, 30000); // 30 second timeout

      initializeMeeting();

      return () => clearTimeout(timeoutId);
    }
  }, [roomID]);

  const initializeMeeting = async () => {
    try {
      setIsLoading(true);
      setError(null);
      setDebugInfo("Starting initialization...");

      // Validate configuration
      validateZegoConfig();
      setDebugInfo("Configuration validated");

      // Get user credentials
      const { userID, userName } = generateUserCredentials();
      setDebugInfo(`User: ${userName} (${userID})`);

      // Generate Kit Token with proper parameters
      setDebugInfo("Generating authentication token...");
      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
        ZEGO_CONFIG.APP_ID,
        ZEGO_CONFIG.SERVER_SECRET,
        roomID,
        userID,
        userName
      );
      setDebugInfo("Token generated successfully");

      // Create instance object from Kit Token
      setDebugInfo("Creating ZegoCloud instance...");
      const zp = ZegoUIKitPrebuilt.create(kitToken);
      setDebugInfo("Instance created, attempting to join room...");

      // Start the call with enhanced configuration
      // Note: joinRoom does NOT return a promise, so we don't await it
      zp.joinRoom({
        container: document.getElementById("meeting-container"),
        sharedLinks: [
          {
            name: "Meeting Link",
            url: `${window.location.protocol}//${window.location.host}/room/${roomID}`,
          },
        ],
        scenario: {
          mode: ZegoUIKitPrebuilt[ZEGO_CONFIG.DEFAULT_SCENARIO],
        },
        showPreJoinView: ZEGO_CONFIG.SHOW_PRE_JOIN_VIEW,
        showLeaveRoomConfirmDialog: true,
        turnOnCameraWhenJoining: ZEGO_CONFIG.AUTO_START_CAMERA,
        turnOnMicrophoneWhenJoining: ZEGO_CONFIG.AUTO_START_MICROPHONE,
        onJoinRoom: () => {
          console.log("Successfully joined the room");
          setIsLoading(false);
          setDebugInfo("✅ Successfully joined the meeting room");
        },
        onLeaveRoom: () => {
          console.log("Left the room");
          // Optionally redirect back to the main page
          window.location.href = "/meet";
        },
        onError: (error) => {
          console.error("ZegoCloud error:", error);
          setError(
            `Meeting error: ${error.message || "Unknown error occurred"}`
          );
          setIsLoading(false);
        },
      });
    } catch (error) {
      console.error("Failed to initialize meeting:", error);
      setError(
        `Failed to join meeting: ${
          error.message || "Please check your connection and try again"
        }`
      );
      setIsLoading(false);
    }
  };

  const retryConnection = () => {
    setError(null);
    setIsLoading(true);
    initializeMeeting();
  };

  const testCredentials = async () => {
    try {
      setDebugInfo("Testing credentials...");
      const { userID, userName } = generateUserCredentials();

      console.log("Testing with credentials:", {
        appID: ZEGO_CONFIG.APP_ID,
        serverSecret: ZEGO_CONFIG.SERVER_SECRET.substring(0, 10) + "...",
        userID,
        userName,
      });

      // Test token generation
      const testToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
        ZEGO_CONFIG.APP_ID,
        ZEGO_CONFIG.SERVER_SECRET,
        "test-room",
        userID,
        userName
      );

      setDebugInfo("✅ Credentials are valid - token generated successfully");
      console.log("Test token generated:", testToken);

      // Try to create instance
      const testZp = ZegoUIKitPrebuilt.create(testToken);
      setDebugInfo("✅ ZegoCloud instance created successfully");

      // Test network connectivity with proper timeout using AbortController
      setDebugInfo("Testing network connectivity...");
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);

        await fetch("https://www.zegocloud.com", {
          method: "HEAD",
          mode: "no-cors",
          signal: controller.signal,
        });
        clearTimeout(timeoutId);
        setDebugInfo("✅ Network connectivity test passed");
      } catch (fetchError) {
        if (fetchError.name === "AbortError") {
          setDebugInfo("⚠️ Network test timeout (not critical)");
        } else {
          setDebugInfo("⚠️ Network test failed (not critical)");
        }
      }
    } catch (error) {
      setDebugInfo(`❌ Credential test failed: ${error.message}`);
      console.error("Credential test error:", error);

      // Provide specific error guidance
      if (error.message.includes("Invalid")) {
        setDebugInfo(
          "❌ Invalid credentials - please check your App ID and Server Secret in ZegoCloud console"
        );
      } else if (
        error.message.includes("network") ||
        error.message.includes("fetch")
      ) {
        setDebugInfo(
          "❌ Network connectivity issue - check your internet connection"
        );
      } else {
        setDebugInfo(`❌ Error: ${error.message}`);
      }
    }
  };

  const runDiagnostics = async () => {
    setDebugInfo("Running comprehensive diagnostics...");

    const diagnostics = [];

    // Test 1: Check credentials format
    if (ZEGO_CONFIG.APP_ID && ZEGO_CONFIG.APP_ID > 0) {
      diagnostics.push("✅ App ID format is valid");
    } else {
      diagnostics.push("❌ App ID is invalid or missing");
    }

    if (ZEGO_CONFIG.SERVER_SECRET && ZEGO_CONFIG.SERVER_SECRET.length >= 10) {
      diagnostics.push("✅ Server Secret format is valid");
    } else {
      diagnostics.push("❌ Server Secret is invalid or too short");
    }

    // Test 2: Check browser compatibility
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      diagnostics.push("✅ Browser supports WebRTC");
    } else {
      diagnostics.push("❌ Browser does not support WebRTC");
    }

    // Test 3: Check HTTPS
    if (
      window.location.protocol === "https:" ||
      window.location.hostname === "localhost"
    ) {
      diagnostics.push("✅ HTTPS or localhost detected");
    } else {
      diagnostics.push("❌ HTTPS required for camera/microphone access");
    }

    // Test 4: Check network
    try {
      const response = await fetch("https://www.google.com", {
        mode: "no-cors",
      });
      diagnostics.push("✅ Internet connection is working");
    } catch (error) {
      diagnostics.push("❌ Internet connection issue detected");
    }

    setDebugInfo(diagnostics.join(" | "));
    console.log("Diagnostics results:", diagnostics);
  };

  const tryAlternativeCredentials = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Try alternative credentials
      const { userID, userName } = generateUserCredentials();

      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
        ZEGO_CONFIG.ALTERNATIVE_APP_ID,
        ZEGO_CONFIG.ALTERNATIVE_SERVER_SECRET,
        roomID,
        userID,
        userName
      );

      const zp = ZegoUIKitPrebuilt.create(kitToken);

      // Note: joinRoom does NOT return a promise
      zp.joinRoom({
        container: document.getElementById("meeting-container"),
        sharedLinks: [
          {
            name: "Meeting Link",
            url: `${window.location.protocol}//${window.location.host}/room/${roomID}`,
          },
        ],
        scenario: {
          mode: ZegoUIKitPrebuilt[ZEGO_CONFIG.DEFAULT_SCENARIO],
        },
        showPreJoinView: ZEGO_CONFIG.SHOW_PRE_JOIN_VIEW,
        showLeaveRoomConfirmDialog: true,
        turnOnCameraWhenJoining: ZEGO_CONFIG.AUTO_START_CAMERA,
        turnOnMicrophoneWhenJoining: ZEGO_CONFIG.AUTO_START_MICROPHONE,
        onJoinRoom: () => {
          console.log(
            "Successfully joined the room with alternative credentials"
          );
          setIsLoading(false);
          setDebugInfo("✅ Successfully joined with alternative credentials");
        },
        onLeaveRoom: () => {
          console.log("Left the room");
          window.location.href = "/meet";
        },
        onError: (error) => {
          console.error("ZegoCloud error with alternative credentials:", error);
          setError(
            `Meeting error: ${
              error.message || "Both primary and alternative credentials failed"
            }`
          );
          setIsLoading(false);
        },
      });
    } catch (error) {
      console.error(
        "Failed to initialize meeting with alternative credentials:",
        error
      );
      setError(
        `Failed to join meeting: ${
          error.message || "All connection attempts failed"
        }`
      );
      setIsLoading(false);
    }
  };

  return (
    <Section>
      <div className="mx-28 bg-slate-50 h-[700px] rounded-lg border border-gray-200">
        {isLoading && !error && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center max-w-md">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
              <p className="text-gray-600 font-medium">
                Initializing meeting room...
              </p>
              <p className="text-sm text-gray-500 mt-2">Room ID: {roomID}</p>
              {debugInfo && (
                <div className="mt-4 p-3 bg-gray-100 rounded-lg">
                  <p className="text-xs text-gray-600 font-mono">{debugInfo}</p>
                </div>
              )}
              <div className="mt-4 text-xs text-gray-400">
                <p>This may take up to 30 seconds...</p>
                <p>App ID: {ZEGO_CONFIG.APP_ID}</p>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center max-w-md">
              <div className="text-red-500 text-6xl mb-4">⚠️</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Failed to Join Meeting
              </h3>
              <p className="text-gray-600 mb-4">{error}</p>
              <div className="space-y-2">
                <button
                  onClick={retryConnection}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
                >
                  🔄 Retry Connection
                </button>
                <button
                  onClick={testCredentials}
                  className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition-colors ml-2"
                >
                  🧪 Test Credentials
                </button>
                <button
                  onClick={runDiagnostics}
                  className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-lg transition-colors ml-2"
                >
                  🔍 Run Diagnostics
                </button>
                <button
                  onClick={tryAlternativeCredentials}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg transition-colors ml-2"
                >
                  🔑 Try Alternative Credentials
                </button>
                <button
                  onClick={() => (window.location.href = "/meet")}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition-colors ml-2"
                >
                  ← Back to Workspace
                </button>
              </div>
              <div className="mt-4 text-sm text-gray-500">
                <p>
                  <strong>Room ID:</strong> {roomID}
                </p>
                <p>
                  <strong>App ID:</strong> {ZEGO_CONFIG.APP_ID}
                </p>
                {debugInfo && (
                  <div className="mt-2 p-2 bg-gray-100 rounded text-xs">
                    <strong>Debug Info:</strong> {debugInfo}
                  </div>
                )}
                <p className="mt-2">
                  <strong>Troubleshooting:</strong>
                </p>
                <ul className="text-left mt-2 space-y-1">
                  <li>• Check your internet connection</li>
                  <li>• Ensure camera/microphone permissions are granted</li>
                  <li>• Try the "Test Credentials" button above</li>
                  <li>• Check browser console for detailed errors</li>
                  <li>• Try refreshing the page</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        <div id="meeting-container" className="h-full w-full"></div>
      </div>
    </Section>
  );
};

export default VideoConference;
