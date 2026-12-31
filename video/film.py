"""codecratu: films film.html frame by frame.
python film.py still out.jpg 0 3 8 ...      python film.py part out.mp4 first last"""
import base64, io, subprocess, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
FPS, here = 60, Path(__file__).resolve().parent
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome"); pg = b.new_page(viewport={"width": 1080, "height": 1920})
    pg.on("pageerror", lambda e: print("ERROR", e)); pg.goto((here / "film.html").as_uri()); print("fonts", pg.evaluate("ready"))
    shot = lambda t: base64.b64decode(pg.evaluate("t=>{frame(t);return c.toDataURL('image/jpeg',.96).split(',')[1]}", t))
    if sys.argv[1] == "still":
        from PIL import Image
        ts = [float(x) for x in sys.argv[3:]]; n = min(4, len(ts)); w, h = 480, 853
        sh = Image.new("RGB", (w * n, h * -(-len(ts) // n)))
        for i, t in enumerate(ts): sh.paste(Image.open(io.BytesIO(shot(t))).resize((w, h), Image.LANCZOS), (i % n * w, i // n * h))
        sh.save(sys.argv[2], quality=90)
    else:
        a, z = int(sys.argv[3]), int(sys.argv[4])
        ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-r", str(FPS), "-i", "-", "-vf", "scale=in_range=pc:out_range=tv:out_color_matrix=bt709", "-c:v", "libx264", "-crf", "16", "-preset", "fast", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", sys.argv[2]], stdin=subprocess.PIPE)
        for i in range(a, z): ff.stdin.write(shot(i / FPS))
        ff.stdin.close(); print("done", ff.wait())
    b.close()
