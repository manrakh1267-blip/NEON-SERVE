import glob

# approved HTML pages (exclude hostel and serviceman pages)
files = glob.glob("c:/NEON-SERVE/*.html")
exclude_keywords = ["hostel", "serviceman"]

for file_path in files:
    if any(k in file_path.lower() for k in exclude_keywords):
        print(f"Skipping {file_path}")
        continue
    
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()
    
    modified = False
    
    # Replace data-theme="dark" with data-theme="light"
    if 'data-theme="dark"' in content:
        content = content.replace('data-theme="dark"', 'data-theme="light"')
        modified = True
        
    # Replace localStorage.getItem('ns-theme') || 'dark' with 'light'
    if "localStorage.getItem('ns-theme') || 'dark'" in content:
        content = content.replace("localStorage.getItem('ns-theme') || 'dark'", "localStorage.getItem('ns-theme') || 'light'")
        modified = True
        
    if "localStorage.getItem('ns-theme')||'dark'" in content:
        content = content.replace("localStorage.getItem('ns-theme')||'dark'", "localStorage.getItem('ns-theme')||'light'")
        modified = True

    if "localStorage.getItem('ns-theme') || \"dark\"" in content:
        content = content.replace("localStorage.getItem('ns-theme') || \"dark\"", "localStorage.getItem('ns-theme') || \"light\"")
        modified = True

    if "localStorage.getItem('ns-theme')||\"dark\"" in content:
        content = content.replace("localStorage.getItem('ns-theme')||\"dark\"", "localStorage.getItem('ns-theme')||\"light\"")
        modified = True
        
    if modified:
        with open(file_path, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Updated {file_path}")
