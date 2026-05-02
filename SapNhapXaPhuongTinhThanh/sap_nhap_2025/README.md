# API Danh sách 3321 Xã/Phường Việt Nam

API RESTful để truy vấn dữ liệu hành chính Việt Nam (Tỉnh/Thành phố - Quận/Huyện - Xã/Phường/Thị trấn)

## Cài đặt

```bash
npm install
```

## Chạy server

```bash
node api-server.js
```

Server sẽ chạy tại: `http://localhost:3000`

## API Endpoints

### 1. Tỉnh/Thành phố

#### Lấy tất cả tỉnh/thành phố
```
GET /api/provinces
```

**Response:**
```json
{
  "success": true,
  "total": 63,
  "data": [
    {
      "code": "01",
      "name": "Thành phố Hà Nội",
      "tmsCode": "101"
    }
  ]
}
```

#### Lấy thông tin tỉnh theo mã
```
GET /api/provinces/:code
```

**Ví dụ:** `GET /api/provinces/01`

**Response:**
```json
{
  "success": true,
  "data": {
    "code": "01",
    "name": "Thành phố Hà Nội",
    "tmsCode": "101",
    "totalDistricts": 30,
    "totalWards": 579,
    "districts": [...]
  }
}
```

### 2. Quận/Huyện

#### Lấy tất cả quận/huyện
```
GET /api/districts
GET /api/districts?provinceCode=01
```

**Query Parameters:**
- `provinceCode` (optional): Lọc theo mã tỉnh

**Response:**
```json
{
  "success": true,
  "total": 10,
  "data": [
    {
      "code": 10105,
      "name": "Quận Hoàn Kiếm",
      "provinceCode": "01"
    }
  ]
}
```

#### Lấy thông tin quận/huyện theo mã
```
GET /api/districts/:code
```

**Ví dụ:** `GET /api/districts/10105`

**Response:**
```json
{
  "success": true,
  "data": {
    "code": 10105,
    "name": "Quận Hoàn Kiếm",
    "provinceCode": "01",
    "totalWards": 18,
    "wards": [...]
  }
}
```

### 3. Xã/Phường/Thị trấn

#### Lấy danh sách xã/phường
```
GET /api/wards
GET /api/wards?provinceCode=01
GET /api/wards?districtCode=10105
GET /api/wards?search=Hoàn Kiếm
```

**Query Parameters:**
- `provinceCode` (optional): Lọc theo mã tỉnh
- `districtCode` (optional): Lọc theo mã quận/huyện
- `search` (optional): Tìm kiếm theo tên

**Response:**
```json
{
  "success": true,
  "total": 18,
  "data": [
    {
      "stt": 1,
      "code": 10105001,
      "name": "Phường Hoàn Kiếm",
      "districtCode": 10105,
      "districtName": "Quận Hoàn Kiếm",
      "provinceCode": "01",
      "provinceName": "Thành phố Hà Nội",
      "provinceTMSCode": "101"
    }
  ]
}
```

#### Lấy thông tin xã/phường theo mã
```
GET /api/wards/:code
```

**Ví dụ:** `GET /api/wards/10105001`

**Response:**
```json
{
  "success": true,
  "data": {
    "stt": 1,
    "code": 10105001,
    "name": "Phường Hoàn Kiếm",
    "districtCode": 10105,
    "districtName": "Quận Hoàn Kiếm",
    "provinceCode": "01",
    "provinceName": "Thành phố Hà Nội",
    "provinceTMSCode": "101",
    "resolution": "Số: 1656/NQ-UBTVQH15; Ngày: 16/06/2025",
    "level": "Phường"
  }
}
```

#### Lấy danh sách xã/phường chi tiết
```
GET /api/wards-detail
GET /api/wards-detail?provinceCode=01
GET /api/wards-detail?level=Phường
GET /api/wards-detail?search=Ba Đình
```

**Query Parameters:**
- `provinceCode` (optional): Lọc theo mã tỉnh
- `level` (optional): Lọc theo cấp (Phường, Xã, Thị trấn)
- `search` (optional): Tìm kiếm theo tên

**Response:**
```json
{
  "success": true,
  "total": 1532,
  "data": [
    {
      "code": "00004",
      "name": "Phường Ba Đình",
      "level": "Phường",
      "resolution": "Số: 1656/NQ-UBTVQH15; Ngày: 16/06/2025",
      "provinceCode": "01",
      "provinceName": "Thành phố Hà Nội"
    }
  ]
}
```

### 4. Thống kê

```
GET /api/statistics
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalProvinces": 63,
    "totalDistricts": 713,
    "totalWards": 3321,
    "byLevel": {
      "phuong": 1532,
      "xa": 1789,
      "thiTran": 0
    },
    "provinceStats": [
      {
        "code": "01",
        "name": "Thành phố Hà Nội",
        "totalDistricts": 30,
        "totalWards": 579
      }
    ]
  }
}
```

### 5. Tìm kiếm

```
GET /api/search?q=Hà Nội
```

**Query Parameters:**
- `q` (required): Từ khóa tìm kiếm

**Response:**
```json
{
  "success": true,
  "data": {
    "provinces": [...],
    "districts": [...],
    "wards": [...]
  }
}
```

## Ví dụ sử dụng

### JavaScript (Fetch API)
```javascript
// Lấy tất cả tỉnh
fetch('http://localhost:3000/api/provinces')
  .then(res => res.json())
  .then(data => console.log(data));

// Lấy thông tin Hà Nội
fetch('http://localhost:3000/api/provinces/01')
  .then(res => res.json())
  .then(data => console.log(data));

// Tìm kiếm
fetch('http://localhost:3000/api/search?q=Hoàn Kiếm')
  .then(res => res.json())
  .then(data => console.log(data));
```

### cURL
```bash
# Lấy tất cả tỉnh
curl http://localhost:3000/api/provinces

# Lấy quận/huyện của Hà Nội
curl http://localhost:3000/api/districts?provinceCode=01

# Tìm kiếm
curl "http://localhost:3000/api/search?q=Hoàn%20Kiếm"
```

## Cấu trúc dữ liệu

- **Tỉnh/Thành phố**: 63 đơn vị
- **Quận/Huyện**: 713 đơn vị
- **Xã/Phường/Thị trấn**: 3,321 đơn vị

## Nguồn dữ liệu

- `danh-muc-phuong-xa_moi.xlsx`: Danh mục xã/phường mới
- `danh-sach-3321-xa-phuong.xls`: Danh sách 3321 xã/phường với nghị quyết

## License

MIT
