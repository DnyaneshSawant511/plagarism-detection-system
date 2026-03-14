import { useState, useEffect, useRef } from "react";
import { FaceMesh } from "@mediapipe/face_mesh"; // <-- NEW STABLE LIBRARY!

export default function useProctoring(webcamRef, isCameraReady) {
  const [telemetry, setTelemetry] = useState({
    multiFaceCount: 0,
    absenceCount: 0,
    status: "INITIALIZING AI...", 
  });

  const counters = useRef({ multiFace: 0, absence: 0 });
  const timing = useRef({
    faceStartTime: null,
    lastFaceEventTime: 0,
    absenceStartTime: null,
    lastAbsenceEventTime: 0,
  });

  const isProcessing = useRef(false);

  const config = {
    faceEventPersistence: 1.5, 
    faceEventCooldown: 6.0,    
    absenceEventPersistence: 2.0, 
    absenceEventCooldown: 5.0,    
  };

  useEffect(() => {
    if (!isCameraReady || !webcamRef.current?.video) return;

    let isMounted = true;
    let animationFrameId;
    let faceMesh = null;

    const bootProctoringEngine = async () => {
      try {
        // 1. Initialize the Stable FaceMesh Engine
        faceMesh = new FaceMesh({
          locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`,
        });

        faceMesh.setOptions({
          maxNumFaces: 4, // Allow it to scan for multiple faces
          refineLandmarks: false,
          minDetectionConfidence: 0.5,
          minTrackingConfidence: 0.5
        });

        // 2. The AI Brain
        faceMesh.onResults((results) => {
          if (!isMounted) return;
          isProcessing.current = false; 

          const now = Date.now() / 1000;
          // FaceMesh uses multiFaceLandmarks instead of detections
          const faceCount = results.multiFaceLandmarks ? results.multiFaceLandmarks.length : 0;
          let currentStatus = "Clear";

          if (faceCount > 1) {
            currentStatus = "Warning: Multiple Faces";
            if (!timing.current.faceStartTime) {
              timing.current.faceStartTime = now;
            } else if (now - timing.current.faceStartTime >= config.faceEventPersistence) {
              if (now - timing.current.lastFaceEventTime >= config.faceEventCooldown) {
                counters.current.multiFace += 1;
                timing.current.lastFaceEventTime = now;
                timing.current.faceStartTime = null;
              }
            }
          } else {
            timing.current.faceStartTime = null;
          }

          if (faceCount === 0) {
            currentStatus = "Warning: Subject Missing";
            if (!timing.current.absenceStartTime) {
              timing.current.absenceStartTime = now;
            } else if (now - timing.current.absenceStartTime >= config.absenceEventPersistence) {
              if (now - timing.current.lastAbsenceEventTime >= config.absenceEventCooldown) {
                counters.current.absence += 1;
                timing.current.lastAbsenceEventTime = now;
                timing.current.absenceStartTime = null;
              }
            }
          } else {
            timing.current.absenceStartTime = null;
          }

          setTelemetry((prev) => {
            if (
              prev.multiFaceCount === counters.current.multiFace &&
              prev.absenceCount === counters.current.absence &&
              prev.status === currentStatus
            ) return prev;
            
            return {
              multiFaceCount: counters.current.multiFace,
              absenceCount: counters.current.absence,
              status: currentStatus,
            };
          });
        });

        await faceMesh.initialize();

        // 3. The Secure Frame Pump
        const processFrame = async () => {
          if (!isMounted) return;

          const videoElement = webcamRef.current?.video;
          if (videoElement && videoElement.readyState >= 2 && videoElement.videoWidth > 0 && !isProcessing.current) {
            isProcessing.current = true; 
            try {
              await faceMesh.send({ image: videoElement });
            } catch (err) {
              isProcessing.current = false; 
            }
          }
          animationFrameId = requestAnimationFrame(processFrame);
        };

        processFrame();

      } catch (error) {
        console.error("AI Error:", error);
        if (isMounted) setTelemetry(prev => ({...prev, status: "AI ERROR"}));
      }
    };

    bootProctoringEngine();

    return () => {
      isMounted = false;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (faceMesh) faceMesh.close();
    };
  }, [webcamRef, isCameraReady]);

  return telemetry;
}