import type { TitleFont } from "./titleStrokes";

export type Timing = { start: number; end: number };

type Options = {
  canvas: HTMLCanvasElement;
  font: TitleFont;
  /** when (as a fraction of the loop) the pen starts and finishes each piece */
  timing: Timing[];
  /** room around the lettering for the shadow and glow, in viewBox units */
  pad: number;
  /** the title fades out between these two points of the loop */
  fadeStart: number;
  fadeEnd: number;
  createCanvas?: () => HTMLCanvasElement;
};

/**
 * Draws the handwriting title on a canvas.
 *
 * Why a canvas: the styled lettering (shadow, depth, glow, face) is painted ONCE. The pen is a second
 * canvas that only ever gets new strokes added, so each frame costs one small stroke plus two image
 * copies. Nothing is re-rendered or re-filtered per frame, and a loop restart is a single clear.
 */
export function createTitleRenderer({
  canvas,
  font,
  timing,
  pad,
  fadeStart,
  fadeEnd,
  createCanvas = () => document.createElement("canvas"),
}: Options) {
  const { w, h } = font.viewBox;
  const outline = new Path2D(font.outline);
  const pieces = font.pieces;
  const strokes = pieces.map((p) => new Path2D(p.d));

  const ctx = canvas.getContext("2d")!;
  const styled = createCanvas(); // the finished, fully styled lettering
  const pen = createCanvas(); // where the pen has been so far (white = revealed)
  const sctx = styled.getContext("2d")!;
  const pctx = pen.getContext("2d")!;

  let s = 1; // device pixels per viewBox unit
  let drawn = 0; // pieces already fully on the pen canvas
  let lastT = -1;
  let lastOpacity = -1;

  function paintStyled() {
    sctx.setTransform(1, 0, 0, 1, 0, 0);
    sctx.clearRect(0, 0, styled.width, styled.height);
    sctx.setTransform(s, 0, 0, s, pad * s, pad * s);

    // soft ground shadow (shadow offsets and blur are in device pixels, so scale them by hand)
    sctx.save();
    sctx.shadowColor = "rgba(0,0,0,0.55)";
    sctx.shadowBlur = 6 * s;
    sctx.shadowOffsetX = 5 * s;
    sctx.shadowOffsetY = 6 * s;
    sctx.fillStyle = "#000";
    sctx.fill(outline);
    sctx.restore();

    // thin 3D depth: stepped gold-brown copies behind the face
    const depth: [number, string][] = [
      [3.4, "#4A3208"],
      [2.3, "#7A5418"],
      [1.2, "#B0802E"],
    ];
    for (const [d, color] of depth) {
      sctx.save();
      sctx.translate(d, d);
      sctx.fillStyle = color;
      sctx.fill(outline);
      sctx.restore();
    }

    // soft glow
    sctx.save();
    sctx.globalAlpha = 0.5;
    sctx.shadowColor = "rgb(255,227,160)";
    sctx.shadowBlur = 7 * s;
    sctx.fillStyle = "#FFE3A0";
    sctx.fill(outline);
    sctx.restore();

    // the sharp cream face
    const g = sctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#FFFFFF");
    g.addColorStop(0.55, "#FFF6DC");
    g.addColorStop(1, "#FFE6B0");
    sctx.fillStyle = g;
    sctx.fill(outline);
  }

  function resetPen() {
    pctx.setTransform(1, 0, 0, 1, 0, 0);
    pctx.clearRect(0, 0, pen.width, pen.height);
    pctx.setTransform(s, 0, 0, s, pad * s, pad * s);
    pctx.strokeStyle = "#fff";
    pctx.lineCap = "round";
    pctx.lineJoin = "round";
    drawn = 0;
  }

  function strokePiece(i: number, progress: number) {
    const p = pieces[i];
    pctx.lineWidth = p.w;
    if (progress >= 1) pctx.setLineDash([]);
    else pctx.setLineDash([Math.max(p.len * progress, 0.01), p.len * 2 + 10]);
    pctx.stroke(strokes[i]);
  }

  function composite() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(pen, 0, 0);
    ctx.globalCompositeOperation = "source-in"; // keep the lettering only where the pen has been
    ctx.drawImage(styled, 0, 0);
    ctx.globalCompositeOperation = "source-over";
  }

  /** t is the position in the loop, 0 to 1 */
  function render(t: number) {
    let dirty = false;

    if (t < lastT) {
      resetPen(); // the loop restarted: one clear, no per-piece work
      dirty = true;
    }
    lastT = t;

    while (drawn < pieces.length && timing[drawn].end <= t) {
      strokePiece(drawn, 1);
      drawn++;
      dirty = true;
    }
    if (drawn < pieces.length && timing[drawn].start <= t) {
      const { start, end } = timing[drawn];
      strokePiece(drawn, (t - start) / (end - start));
      dirty = true;
    }

    const opacity = t < fadeStart ? 1 : t < fadeEnd ? 1 - (t - fadeStart) / (fadeEnd - fadeStart) : 0;
    if (opacity !== lastOpacity) {
      if (canvas.style) canvas.style.opacity = String(opacity);
      lastOpacity = opacity;
    }

    if (dirty) composite();
  }

  /** call whenever the on-screen width changes */
  function resize(cssWidth: number, dpr: number, t: number) {
    if (cssWidth <= 0) return;
    s = (cssWidth / w) * dpr;
    const cw = Math.ceil((w + pad * 2) * s);
    const ch = Math.ceil((h + pad * 2) * s);
    for (const c of [canvas, styled, pen]) {
      c.width = cw;
      c.height = ch;
    }
    paintStyled();
    resetPen();
    lastT = -1;
    render(t);
  }

  return { render, resize };
}