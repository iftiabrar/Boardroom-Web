import type { BoardElement } from "@/lib/types";

// Turns one element into one SVG tag
export function ElementView({ element }: { element: BoardElement }) {
  if (element.type === "stroke") {
    const { points, color, width } = element.data;
    return <polyline points={points.join(" ")} fill="none" stroke={color} strokeWidth={width} />;
  }
  if (element.type === "shape") {
    const { shape, x, y, width, height, color } = element.data;
    const style = { fill: "none", stroke: color, strokeWidth: 3 };
    if (shape === "rect") return <rect x={x} y={y} width={width} height={height} {...style} />;
    if (shape === "ellipse") return <ellipse cx={x + width / 2} cy={y + height / 2} rx={width / 2} ry={height / 2} {...style} />;
    // arrow head comes later, so an arrow is drawn as a line for now
    return <line x1={x} y1={y} x2={x + width} y2={y + height} {...style} />;
  }
  if (element.type === "text") {
    const { text, x, y, font_size = 24 } = element.data;
    return <text x={x} y={y} fontSize={font_size} fill="currentColor">{text}</text>;
  }
  const { text, x, y, color } = element.data;
  return (
    <foreignObject x={x} y={y} width={220} height={160}>
      <div style={{ background: color }} className="h-full overflow-hidden p-3 text-2xl text-black">{text}</div>
    </foreignObject>
  );
}