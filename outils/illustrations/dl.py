# usage: dl.py ids_csv urls_file  -> télécharge, prépare et range dans images/
import sys, subprocess, os
ids = sys.argv[1].split(","); urls = [u.strip() for u in open(sys.argv[2]) if u.strip()]
assert len(ids) == len(urls), (len(ids), len(urls))
os.makedirs("raw", exist_ok=True)
for i, u in zip(ids, urls):
    subprocess.run(["curl", "-s", "-f", "-o", f"raw/{i}.png", u], check=True)
    subprocess.run(["python3", "-I", "../prep.py", f"raw/{i}.png", f"/home/user/carnet-cocktails/images/{i}.webp"], check=True)
