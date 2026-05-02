import sys

try:
    import pandas as pd
    import openpyxl
except ImportError:
    print("Installing required packages...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "openpyxl", "pandas", "xlrd"])
    import pandas as pd
    import openpyxl

# Read the first Excel file (.xlsx)
print("=" * 80)
print("Reading: danh-muc-phuong-xa_moi.xlsx")
print("=" * 80)
df1 = pd.read_excel("danh-muc-phuong-xa_moi.xlsx", engine='openpyxl')
print(f"\nShape: {df1.shape} (rows x columns)")
print(f"\nColumns: {list(df1.columns)}")
print(f"\nFirst 10 rows:")
print(df1.head(10).to_string())
print(f"\n\nLast 5 rows:")
print(df1.tail(5).to_string())
print(f"\n\nData info:")
print(df1.info())
print(f"\n\nBasic statistics:")
print(df1.describe(include='all').to_string())

# Save full content to text file
with open("file1_full_content.txt", "w", encoding="utf-8") as f:
    f.write(f"File: danh-muc-phuong-xa_moi.xlsx\n")
    f.write(f"Shape: {df1.shape}\n")
    f.write(f"Columns: {list(df1.columns)}\n\n")
    f.write(df1.to_string())

print("\n" + "=" * 80)
print("Reading: danh-sach-3321-xa-phuong.xls")
print("=" * 80)

# Read the second Excel file (.xls)
df2 = pd.read_excel("danh-sach-3321-xa-phuong.xls", engine='xlrd')
print(f"\nShape: {df2.shape} (rows x columns)")
print(f"\nColumns: {list(df2.columns)}")
print(f"\nFirst 10 rows:")
print(df2.head(10).to_string())
print(f"\n\nLast 5 rows:")
print(df2.tail(5).to_string())
print(f"\n\nData info:")
print(df2.info())
print(f"\n\nBasic statistics:")
print(df2.describe(include='all').to_string())

# Save full content to text file
with open("file2_full_content.txt", "w", encoding="utf-8") as f:
    f.write(f"File: danh-sach-3321-xa-phuong.xls\n")
    f.write(f"Shape: {df2.shape}\n")
    f.write(f"Columns: {list(df2.columns)}\n\n")
    f.write(df2.to_string())

print("\n" + "=" * 80)
print("Summary")
print("=" * 80)
print(f"File 1 (danh-muc-phuong-xa_moi.xlsx): {df1.shape[0]} rows, {df1.shape[1]} columns")
print(f"File 2 (danh-sach-3321-xa-phuong.xls): {df2.shape[0]} rows, {df2.shape[1]} columns")
print("\nFull content saved to: file1_full_content.txt and file2_full_content.txt")
