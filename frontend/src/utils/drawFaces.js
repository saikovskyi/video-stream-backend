export function drawFaces(canvasRef, faces) {
    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

    ctx.strokeStyle = "lime";
    ctx.lineWidth = 3;

    faces.forEach((f) => {
        ctx.strokeRect(f.x, f.y, f.w, f.h);
    });
}