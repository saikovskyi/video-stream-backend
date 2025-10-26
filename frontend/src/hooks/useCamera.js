import { useEffect } from "react";

export function useCamera(videoRef) {
    useEffect(() => {
        navigator.mediaDevices.getUserMedia({ video: true })
            .then((stream) => {
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            })
            .catch((err) => console.error("Camera error:", err));
    }, [videoRef]);
}
