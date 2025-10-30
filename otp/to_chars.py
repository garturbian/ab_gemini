import os

file_path = os.path.join("C:", os.sep, "Users", "User", "Documents", "ab_gemini", "otp", "master_key.txt")

with open(file_path, 'r') as f:
    data = f.read()

# Strip trailing comma if it exists
if data.endswith(','):
    data = data[:-1]

# Handle potential empty strings from splitting if there are trailing/leading/double commas
parts = [p for p in data.split(',') if p]
chars = [chr(int(i)) for i in parts]
result = "".join(chars)

with open(file_path, 'w') as f:
    f.write(result)

print(f"Conversion complete. The file {file_path} has been updated.")
