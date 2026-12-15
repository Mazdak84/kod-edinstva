(function () {
  "use strict";

  const palettes = [
    { paper: "#f2dbcb", ink: "#934427", symbol: "M47 64 L47 15 Q64 8 79 16 Q68 27 47 27 M27 47 L27 23 Q36 17 42 21 Q37 31 27 32 M61 46 L75 41 M58 54 L67 62 M18 56 L11 48 M16 36 L7 34" },
    { paper: "#e5e8d2", ink: "#535f27", symbol: "M18 45 Q44 67 70 45 Q65 72 44 73 Q24 72 18 45 Z M18 45 Q44 30 70 45 M36 32 L53 12 Q61 7 63 13 Q65 17 59 22 L49 35 M25 53 Q43 64 62 53" },
    { paper: "#d8e9df", ink: "#245e50", symbol: "M30 56 L30 21 L66 13 L66 49 M30 29 L66 21 M30 56 C24 67 10 69 11 60 C12 53 24 48 30 53 M66 49 C60 60 46 62 47 53 C48 46 60 41 66 46" },
    { paper: "#f3e3bb", ink: "#815619", symbol: "M10 50 Q44 67 78 50 M19 45 Q21 25 43 23 Q64 25 69 45 M41 23 L41 18 Q43 13 47 17 L47 23 M12 56 Q44 76 76 56 M34 35 Q38 31 43 31" }
  ];

  function roundedBox(ctx, x, y, width, height, radius, fill) {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function fitText(ctx, text, x, y, width, size, weight, font) {
    do {
      ctx.font = weight + " " + size + "px " + font;
      size -= 1;
    } while (ctx.measureText(text).width > width && size > 18);
    ctx.fillText(text, x, y, width);
  }

  function draw(canvas, entries, code) {
    const ctx = canvas.getContext("2d");
    const serif = "Cambria, Georgia, serif";
    const sans = "Segoe UI, Arial, sans-serif";

    ctx.fillStyle = "#f9f3e8";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#ad9d83";
    ctx.lineWidth = 2;
    ctx.strokeRect(22, 22, 1156, 796);
    ctx.strokeStyle = "#dacdb7";
    ctx.strokeRect(34, 34, 1132, 772);

    ctx.fillStyle = "#963d1f";
    ctx.font = "700 24px " + sans;
    ctx.fillText("ОТКРЫТКА", 68, 96);
    ctx.fillStyle = "#15181d";
    ctx.font = "700 66px " + serif;
    ctx.fillText("Мой код единства", 64, 170);

    entries.forEach(({ label, value }, index) => {
      const { paper, ink, symbol } = palettes[index];
      const x = 68 + (index % 2) * 544;
      const y = 216 + Math.floor(index / 2) * 237;

      roundedBox(ctx, x, y, 520, 213, 20, paper);
      ctx.save();
      ctx.translate(x + 24, y + 15);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke(new Path2D(symbol));
      ctx.restore();

      ctx.fillStyle = ink;
      ctx.font = "600 24px " + sans;
      ctx.fillText(label, x + 24, y + 128);
      ctx.fillStyle = "#15181d";
      fitText(ctx, value, x + 24, y + 175, 472, 38, "700", serif);
    });

    ctx.strokeStyle = "#dacdb7";
    ctx.beginPath();
    ctx.moveTo(68, 704);
    ctx.lineTo(1132, 704);
    ctx.stroke();
    ctx.fillStyle = "#554b41";
    ctx.font = "500 24px " + sans;
    ctx.fillText("Код единства", 68, 758);
    ctx.textAlign = "right";
    ctx.font = "600 26px Consolas, monospace";
    ctx.fillText("#" + code, 1132, 758);
    ctx.textAlign = "left";
  }

  window.drawPostcard = draw;
})();
