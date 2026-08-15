import os
import sys
from PIL import Image

def extract_frames(gif_path, output_dir):
    os.makedirs(output_dir, exist_ok=True)
    try:
        img = Image.open(gif_path)
    except IOError:
        print(f"Error opening {gif_path}")
        sys.exit(1)

    frame = 0
    try:
        while True:
            # Save as webp
            out_path = os.path.join(output_dir, f"frame_{frame}.webp")
            
            if img.mode in ("RGBA", "P"):
                frame_img = img.convert("RGBA")
            else:
                frame_img = img.convert("RGB")
            
            frame_img.save(out_path, "WEBP", quality=85)
            frame += 1
            img.seek(img.tell() + 1)
    except EOFError:
        pass # End of sequence
    print(f"Extracted {frame} frames to {output_dir}")

if __name__ == "__main__":
    gif_file = "Matcha_drink_product_transition__202608150047-ezgif.com-video-to-gif-converter.gif"
    out_dir = "public/sequence"
    extract_frames(gif_file, out_dir)
