const express = require('express');
const cors = require('cors');
const XLSX = require('xlsx');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Load data from Excel files
let provinces = [];
let districts = [];
let wards = [];
let wardsDetail = [];

// Load and parse data
function loadData() {
    console.log('Loading data from Excel files...');
    
    // Load file 1: danh-muc-phuong-xa_moi.xlsx
    const workbook1 = XLSX.readFile('danh-muc-phuong-xa_moi.xlsx');
    const sheet1 = workbook1.Sheets[workbook1.SheetNames[0]];
    const data1 = XLSX.utils.sheet_to_json(sheet1);
    
    // Load file 2: danh-sach-3321-xa-phuong.xls
    const workbook2 = XLSX.readFile('danh-sach-3321-xa-phuong.xls');
    const sheet2 = workbook2.Sheets[workbook2.SheetNames[0]];
    const data2 = XLSX.utils.sheet_to_json(sheet2);
    
    // Process provinces (unique provinces)
    const provinceMap = new Map();
    data1.forEach(item => {
        const provinceCode = item['Mã tỉnh (BNV)'];
        const provinceName = item['Tên tỉnh/TP mới'];
        const provinceTMSCode = item['Mã tỉnh (TMS)'];
        
        if (!provinceMap.has(provinceCode)) {
            provinceMap.set(provinceCode, {
                code: provinceCode,
                name: provinceName,
                tmsCode: provinceTMSCode
            });
        }
    });
    provinces = Array.from(provinceMap.values());
    
    // Process districts (unique districts)
    const districtMap = new Map();
    data1.forEach(item => {
        const districtCode = item['Mã Quận huyện TMS (cũ) '];
        const districtName = item['Tên Quận huyện TMS (cũ)'];
        const provinceCode = item['Mã tỉnh (BNV)'];
        
        if (!districtMap.has(districtCode)) {
            districtMap.set(districtCode, {
                code: districtCode,
                name: districtName,
                provinceCode: provinceCode
            });
        }
    });
    districts = Array.from(districtMap.values());
    
    // Process wards from file 1
    wards = data1.map(item => ({
        stt: item['STT'],
        code: item['Mã phường/xã mới '],
        name: item['Tên Phường/Xã mới'],
        districtCode: item['Mã Quận huyện TMS (cũ) '],
        districtName: item['Tên Quận huyện TMS (cũ)'],
        provinceCode: item['Mã tỉnh (BNV)'],
        provinceName: item['Tên tỉnh/TP mới'],
        provinceTMSCode: item['Mã tỉnh (TMS)']
    }));
    
    // Process wards from file 2 (with resolution info)
    wardsDetail = data2.map(item => ({
        code: item['Mã'],
        name: item['Tên'],
        level: item['Cấp'],
        resolution: item['Nghị quyết'],
        provinceCode: item['Mã TP'],
        provinceName: item['Tỉnh / Thành Phố']
    }));
    
    console.log(`Loaded: ${provinces.length} provinces, ${districts.length} districts, ${wards.length} wards`);
}

// Load data on startup
loadData();

// API Routes

// 1. Get all provinces
app.get('/api/provinces', (req, res) => {
    res.json({
        success: true,
        total: provinces.length,
        data: provinces
    });
});

// 2. Get province by code
app.get('/api/provinces/:code', (req, res) => {
    const province = provinces.find(p => p.code === req.params.code);
    
    if (province) {
        // Get districts in this province
        const provinceDistricts = districts.filter(d => d.provinceCode === req.params.code);
        // Get wards in this province
        const provinceWards = wards.filter(w => w.provinceCode === req.params.code);
        
        res.json({
            success: true,
            data: {
                ...province,
                totalDistricts: provinceDistricts.length,
                totalWards: provinceWards.length,
                districts: provinceDistricts
            }
        });
    } else {
        res.status(404).json({
            success: false,
            message: 'Province not found'
        });
    }
});

// 3. Get all districts
app.get('/api/districts', (req, res) => {
    const provinceCode = req.query.provinceCode;
    
    let result = districts;
    if (provinceCode) {
        result = districts.filter(d => d.provinceCode === provinceCode);
    }
    
    res.json({
        success: true,
        total: result.length,
        data: result
    });
});

// 4. Get district by code
app.get('/api/districts/:code', (req, res) => {
    const district = districts.find(d => d.code === parseInt(req.params.code));
    
    if (district) {
        // Get wards in this district
        const districtWards = wards.filter(w => w.districtCode === parseInt(req.params.code));
        
        res.json({
            success: true,
            data: {
                ...district,
                totalWards: districtWards.length,
                wards: districtWards
            }
        });
    } else {
        res.status(404).json({
            success: false,
            message: 'District not found'
        });
    }
});

// 5. Get all wards
app.get('/api/wards', (req, res) => {
    const { provinceCode, districtCode, search } = req.query;
    
    let result = wards;
    
    if (provinceCode) {
        result = result.filter(w => w.provinceCode === provinceCode);
    }
    
    if (districtCode) {
        result = result.filter(w => w.districtCode === parseInt(districtCode));
    }
    
    if (search) {
        const searchLower = search.toLowerCase();
        result = result.filter(w => 
            w.name.toLowerCase().includes(searchLower) ||
            w.districtName.toLowerCase().includes(searchLower) ||
            w.provinceName.toLowerCase().includes(searchLower)
        );
    }
    
    res.json({
        success: true,
        total: result.length,
        data: result
    });
});

// 6. Get ward by code
app.get('/api/wards/:code', (req, res) => {
    const ward = wards.find(w => w.code === parseInt(req.params.code));
    const wardDetail = wardsDetail.find(w => w.code === req.params.code.padStart(5, '0'));
    
    if (ward) {
        res.json({
            success: true,
            data: {
                ...ward,
                resolution: wardDetail ? wardDetail.resolution : null,
                level: wardDetail ? wardDetail.level : null
            }
        });
    } else {
        res.status(404).json({
            success: false,
            message: 'Ward not found'
        });
    }
});

// 7. Get wards with detailed info (including resolution)
app.get('/api/wards-detail', (req, res) => {
    const { provinceCode, search, level } = req.query;
    
    let result = wardsDetail;
    
    if (provinceCode) {
        result = result.filter(w => w.provinceCode === provinceCode);
    }
    
    if (level) {
        result = result.filter(w => w.level === level);
    }
    
    if (search) {
        const searchLower = search.toLowerCase();
        result = result.filter(w => 
            w.name.toLowerCase().includes(searchLower) ||
            w.provinceName.toLowerCase().includes(searchLower)
        );
    }
    
    res.json({
        success: true,
        total: result.length,
        data: result
    });
});

// 8. Get statistics
app.get('/api/statistics', (req, res) => {
    const stats = {
        totalProvinces: provinces.length,
        totalDistricts: districts.length,
        totalWards: wards.length,
        byLevel: {
            phuong: wardsDetail.filter(w => w.level === 'Phường').length,
            xa: wardsDetail.filter(w => w.level === 'Xã').length,
            thiTran: wardsDetail.filter(w => w.level === 'Thị trấn').length
        },
        provinceStats: provinces.map(province => {
            const provinceDistricts = districts.filter(d => d.provinceCode === province.code);
            const provinceWards = wards.filter(w => w.provinceCode === province.code);
            
            return {
                code: province.code,
                name: province.name,
                totalDistricts: provinceDistricts.length,
                totalWards: provinceWards.length
            };
        })
    };
    
    res.json({
        success: true,
        data: stats
    });
});

// 9. Search across all levels
app.get('/api/search', (req, res) => {
    const { q } = req.query;
    
    if (!q) {
        return res.status(400).json({
            success: false,
            message: 'Query parameter "q" is required'
        });
    }
    
    const searchLower = q.toLowerCase();
    
    const foundProvinces = provinces.filter(p => 
        p.name.toLowerCase().includes(searchLower)
    );
    
    const foundDistricts = districts.filter(d => 
        d.name.toLowerCase().includes(searchLower)
    );
    
    const foundWards = wards.filter(w => 
        w.name.toLowerCase().includes(searchLower)
    ).slice(0, 50); // Limit to 50 results
    
    res.json({
        success: true,
        data: {
            provinces: foundProvinces,
            districts: foundDistricts,
            wards: foundWards
        }
    });
});

// Root endpoint - API documentation
app.get('/', (req, res) => {
    res.json({
        message: 'API Danh sách 3321 Xã/Phường Việt Nam',
        version: '1.0.0',
        endpoints: {
            provinces: {
                'GET /api/provinces': 'Lấy danh sách tất cả tỉnh/thành phố',
                'GET /api/provinces/:code': 'Lấy thông tin tỉnh theo mã'
            },
            districts: {
                'GET /api/districts': 'Lấy danh sách quận/huyện (query: provinceCode)',
                'GET /api/districts/:code': 'Lấy thông tin quận/huyện theo mã'
            },
            wards: {
                'GET /api/wards': 'Lấy danh sách xã/phường (query: provinceCode, districtCode, search)',
                'GET /api/wards/:code': 'Lấy thông tin xã/phường theo mã',
                'GET /api/wards-detail': 'Lấy danh sách xã/phường chi tiết (query: provinceCode, level, search)'
            },
            other: {
                'GET /api/statistics': 'Thống kê tổng quan',
                'GET /api/search?q=': 'Tìm kiếm trên tất cả cấp'
            }
        },
        examples: {
            'Lấy tất cả tỉnh': '/api/provinces',
            'Lấy thông tin Hà Nội': '/api/provinces/01',
            'Lấy quận/huyện của Hà Nội': '/api/districts?provinceCode=01',
            'Lấy xã/phường của quận Hoàn Kiếm': '/api/districts/10105',
            'Tìm kiếm xã có từ "Hoàn Kiếm"': '/api/wards?search=Hoàn Kiếm',
            'Tìm kiếm tất cả "Hà Nội"': '/api/search?q=Hà Nội',
            'Thống kê': '/api/statistics'
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`\n${'='.repeat(60)}`);
    console.log(`🚀 API Server đang chạy tại: http://localhost:${PORT}`);
    console.log(`📚 Tài liệu API: http://localhost:${PORT}`);
    console.log(`${'='.repeat(60)}\n`);
    console.log('Các endpoint có sẵn:');
    console.log(`  - GET  /api/provinces`);
    console.log(`  - GET  /api/provinces/:code`);
    console.log(`  - GET  /api/districts`);
    console.log(`  - GET  /api/districts/:code`);
    console.log(`  - GET  /api/wards`);
    console.log(`  - GET  /api/wards/:code`);
    console.log(`  - GET  /api/wards-detail`);
    console.log(`  - GET  /api/statistics`);
    console.log(`  - GET  /api/search?q=keyword`);
    console.log(`\n${'='.repeat(60)}\n`);
});
