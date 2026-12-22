"""Tidy up sponsor logos: crop empty borders and shrink oversized images.

Usage (from the repo folder):
    python _resize_logos.py                      # preview changes for images/sponsors/*
    python _resize_logos.py --apply              # actually rewrite the files
    python _resize_logos.py logo.png other.png   # only specific files (preview)
    python _resize_logos.py --apply --max-width 800 --max-height 500 --margin 4

What it does to each image:
  1. Trim: removes the blank border around the logo (transparent pixels, or the
     solid color found in the corners, e.g. white). Leaves --margin % padding.
  2. Shrink: if larger than --max-width x --max-height, scales it down to fit,
     keeping the aspect ratio. Images are never enlarged.
  3. Saves in the same file and format (PNG stays PNG, JPG stays JPG).

Logos with a photo or busy background won't trim much -- swap those for a
cleaner logo instead. Originals are in git, so `git restore <file>` undoes it.
Requires Pillow:  pip install pillow
"""
import argparse
import glob
import os
import sys

try:
    from PIL import Image, ImageChops
except ImportError:
    sys.exit("Pillow is not installed. Run:  pip install pillow")

ROOT = os.path.dirname(os.path.abspath(__file__))
DEFAULT_DIR = os.path.join(ROOT, "images", "sponsors")
EXTENSIONS = (".png", ".jpg", ".jpeg", ".webp")


def content_box(im, tolerance):
    """Bounding box of the non-background part of the image, or None."""
    rgba = im.convert("RGBA")
    # Transparent background: use the alpha channel.
    alpha = rgba.getchannel("A")
    if alpha.getextrema()[0] < 255:
        box = alpha.point(lambda a: 255 if a > tolerance else 0).getbbox()
        if box:
            return box
    # Solid background: compare against the most common corner color.
    w, h = rgba.size
    corners = [rgba.getpixel(p)[:3] for p in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1))]
    bg_color = max(set(corners), key=corners.count)
    rgb = rgba.convert("RGB")
    diff = ImageChops.difference(rgb, Image.new("RGB", rgb.size, bg_color)).convert("L")
    return diff.point(lambda d: 255 if d > tolerance else 0).getbbox()


def process(path, args):
    im = Image.open(path)
    im.load()
    orig_size = im.size
    notes = []

    # 1. Trim the blank border, keeping a small margin.
    box = content_box(im, args.tolerance)
    if box and box != (0, 0, *im.size):
        left, top, right, bottom = box
        pad = round(max(right - left, bottom - top) * args.margin / 100)
        box = (max(left - pad, 0), max(top - pad, 0),
               min(right + pad, im.width), min(bottom + pad, im.height))
        if box != (0, 0, *im.size):
            im = im.crop(box)
            notes.append("trimmed")

    # 2. Shrink to fit within the max size (never enlarge).
    if im.width > args.max_width or im.height > args.max_height:
        im.thumbnail((args.max_width, args.max_height), Image.LANCZOS)
        notes.append("shrunk")

    name = os.path.relpath(path, ROOT)
    if not notes:
        print(f"  ok        {name}  {orig_size[0]}x{orig_size[1]}")
        return False

    print(f"  {'+'.join(notes):9} {name}  {orig_size[0]}x{orig_size[1]} -> {im.width}x{im.height}")
    if args.apply:
        ext = os.path.splitext(path)[1].lower()
        if ext in (".jpg", ".jpeg"):
            im.convert("RGB").save(path, quality=90, optimize=True)
        else:
            im.save(path, optimize=True)
    return True


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("files", nargs="*", help="images to process (default: all in images/sponsors)")
    p.add_argument("--apply", action="store_true", help="write changes (otherwise just preview)")
    p.add_argument("--max-width", type=int, default=800, help="max width in px (default 800)")
    p.add_argument("--max-height", type=int, default=500, help="max height in px (default 500)")
    p.add_argument("--margin", type=float, default=3, help="padding kept around the logo, %% of its size (default 3)")
    p.add_argument("--tolerance", type=int, default=20, help="how different from the background counts as logo, 0-255 (default 20)")
    args = p.parse_args()

    files = args.files or sorted(f for f in glob.glob(os.path.join(DEFAULT_DIR, "*"))
                                 if f.lower().endswith(EXTENSIONS))
    if not files:
        sys.exit("No images found.")

    print("Applying changes:" if args.apply else "Preview only (add --apply to save):")
    changed = sum(process(f, args) for f in files)
    print(f"\n{changed} of {len(files)} image(s) {'updated' if args.apply else 'would change'}.")


if __name__ == "__main__":
    main()
