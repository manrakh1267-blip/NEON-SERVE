import subprocess
import os

print("Looking for git.exe...")
git_paths = [
    "git",
    r"C:\Program Files\Git\cmd\git.exe",
    r"C:\Program Files\Git\bin\git.exe",
    r"C:\Program Files (x86)\Git\cmd\git.exe",
    r"C:\Program Files (x86)\Git\bin\git.exe",
]

git_found = None
for path in git_paths:
    try:
        res = subprocess.run([path, "--version"], capture_output=True, text=True)
        if res.returncode == 0:
            print(f"Found git at {path}: {res.stdout.strip()}")
            git_found = path
            break
    except Exception as e:
        pass

if git_found:
    print(f"Reverting index.html using {git_found}...")
    res = subprocess.run([git_found, "checkout", "index.html"], capture_output=True, text=True)
    print("Stdout:", res.stdout)
    print("Stderr:", res.stderr)
    print("Done!")
else:
    print("Git not found. Scanning transcript.jsonl for index.html contents...")
    # Let's locate transcript.jsonl
    log_dir = r"C:\Users\lenovo\.gemini\antigravity\brain\e45681c8-e71c-4701-b49c-bc3682c5a057\.system_generated\logs"
    transcript_path = os.path.join(log_dir, "transcript.jsonl")
    if os.path.exists(transcript_path):
        print("Found transcript.jsonl!")
    else:
        print("transcript.jsonl not found at standard path.")
