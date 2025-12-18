import { useEffect, useRef } from "react";
import jsQR from "jsqr";

const LiveQRScanner = ({ onResult, onClose }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const scanningRef = useRef(true);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });

        streamRef.current = stream;

        const video = videoRef.current;
        video.srcObject = stream;
        video.setAttribute("playsinline", true);
        video.muted = true; // 👈 الحل السحري
        await video.play();

        scan();
      } catch (err) {
        console.error(err);
        alert("لم يتم السماح باستخدام الكاميرا");
        onClose();
      }
    };

    const scan = () => {
      if (!scanningRef.current) return;

      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      if (video.readyState === video.HAVE_ENOUGH_DATA) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const qr = jsQR(imageData.data, imageData.width, imageData.height);

        if (qr) {
          scanningRef.current = false;
          onResult(qr.data);
          stopCamera();
          return;
        }
      }

      requestAnimationFrame(scan);
    };

    const stopCamera = () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };

    startCamera();

    return () => stopCamera();
  }, [onResult, onClose]);

  return (
    <div style={{ textAlign: "center" }}>
      <video ref={videoRef} style={{ width: "100%", borderRadius: 8 }} />
      <canvas ref={canvasRef} style={{ display: "none" }} />
      <p style={{ marginTop: 10 }}> وجّه الكاميرا إلى رمز QR</p>
      <button className="buttonglobal redbutton" onClick={onClose}>
        إغلاق
      </button>
    </div>
  );
};

export default LiveQRScanner;
