import codecs
import glob

files = glob.glob('c:/NEON SERVE/*.js') + glob.glob('c:/NEON SERVE/*.css')
for file_path in files:
    try:
        with open(file_path, 'rb') as f:
            raw = f.read()
        
        if raw.startswith(codecs.BOM_UTF16_LE):
            enc = 'utf-16-le'
            raw = raw[len(codecs.BOM_UTF16_LE):]
        elif raw.startswith(codecs.BOM_UTF16_BE):
            enc = 'utf-16-be'
            raw = raw[len(codecs.BOM_UTF16_BE):]
        elif raw.startswith(codecs.BOM_UTF8):
            enc = 'utf-8-sig'
        else:
            enc = 'utf-8'
            
        try:
            content = raw.decode(enc)
        except UnicodeDecodeError:
            content = raw.decode(enc, errors='replace')
        
        content = content.replace('\x00', '')
        
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)
    except Exception as e:
        print(f"Failed {file_path}: {e}")
