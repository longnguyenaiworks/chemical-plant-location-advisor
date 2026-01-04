/**
 * Database - Danh sách KCN/KKT Việt Nam
 * Dữ liệu tham khảo từ: MPI, MOIT, các trang quy hoạch tỉnh/thành phố
 */

const industrialZonesData = [
    // ==================== MIỀN BẮC ====================
    {
        id: "kcn-dinh-vu",
        name: "KCN Đình Vũ - Cát Hải",
        province: "Hải Phòng",
        region: "north",
        type: "KCN",
        totalArea: 1524,
        availableArea: 350,
        established: 1997,
        managementCompany: "Deep C Industrial Zones",

        // Coordinates for map (approximate)
        lat: 20.8044,
        lng: 106.7889,

        // Điểm số theo tiêu chí (thang 100)
        scores: {
            material: 85,      // Nguồn nguyên liệu
            cost: 75,          // Chi phí sản xuất
            infrastructure: 90, // Hạ tầng & Logistics
            policy: 85         // Nhân lực & Chính sách
        },

        // Thông tin chi tiết
        details: {
            // Nguồn nguyên liệu
            materialAccess: "Tiếp cận tốt nguồn nguyên liệu nhập khẩu qua cảng Hải Phòng",
            materialStability: "Ổn định - Cảng container lớn nhất miền Bắc",

            // Chi phí
            landRent: "45-70 USD/m²/thuê trọn gói 50 năm",
            laborCost: "Trung bình - 6-8 triệu VND/tháng",
            utilityCost: "Điện: 0.07 USD/kWh, Nước: 0.4 USD/m³",

            // Hạ tầng
            portAccess: "Cảng nước sâu Lạch Huyện (10km)",
            powerSupply: "Trạm 110kV, công suất đảm bảo >100MW",
            waterSupply: "Nhà máy nước 50,000 m³/ngày",
            wastewater: "Hệ thống XLNT công suất 30,000 m³/ngày",
            wasteTreatment: "Khu xử lý chất thải công nghiệp chuyên biệt",
            transportation: "QL5, cao tốc Hà Nội - Hải Phòng, sân bay Cát Bi",

            // Nhân lực & Chính sách
            laborPool: "Dồi dào - TP Hải Phòng 2 triệu dân",
            universities: "ĐH Hàng hải, ĐH Hải Phòng, các trường CĐ nghề",
            taxIncentive: "Thuế TNDN 10% trong 15 năm, miễn 4 năm đầu",
            landIncentive: "Miễn tiền thuê đất 11 năm",
            specialPolicy: "Khu kinh tế Đình Vũ - Cát Hải được ưu đãi đặc biệt"
        },

        // Phù hợp với nhóm sản phẩm
        suitableProducts: ["petrochemical", "industrial", "plastic"],

        // Điểm nổi bật
        highlights: [
            "Cảng nước sâu quốc tế",
            "KKT trọng điểm quốc gia",
            "Hạ tầng hoàn thiện",
            "Xử lý chất thải chuyên biệt"
        ],

        // Rủi ro và hạn chế
        risks: [
            "Giá thuê đất cao so với khu vực",
            "Cạnh tranh với các doanh nghiệp FDI lớn"
        ],

        // Nguồn tham khảo
        sources: [
            "https://deepc.com/locations/dinh-vu-cat-hai/",
            "https://haiphong.gov.vn"
        ]
    },

    {
        id: "kcn-yen-phong",
        name: "KCN Yên Phong I, II",
        province: "Bắc Ninh",
        region: "north",
        type: "KCN",
        totalArea: 659,
        availableArea: 120,
        established: 2006,
        managementCompany: "Viglacera",

        lat: 21.1833,
        lng: 106.0667,

        scores: {
            material: 70,
            cost: 80,
            infrastructure: 85,
            policy: 85
        },

        details: {
            materialAccess: "Gần Hà Nội, tiếp cận nguồn cung từ thủ đô",
            materialStability: "Trung bình - phụ thuộc vận chuyển đường bộ",

            landRent: "65-90 USD/m²/50 năm",
            laborCost: "Trung bình cao - 7-9 triệu VND/tháng",
            utilityCost: "Điện: 0.07 USD/kWh, Nước: 0.35 USD/m³",

            portAccess: "Cảng Hải Phòng (100km)",
            powerSupply: "Trạm 110kV, công suất ổn định",
            waterSupply: "Nhà máy nước 30,000 m³/ngày",
            wastewater: "XLNT tập trung 20,000 m³/ngày",
            wasteTreatment: "Có hệ thống xử lý chất thải công nghiệp",
            transportation: "QL18, cao tốc Hà Nội - Bắc Ninh - Lạng Sơn",

            laborPool: "Dồi dào - vùng công nghiệp Samsung",
            universities: "Gần Hà Nội với nhiều trường ĐH lớn",
            taxIncentive: "Thuế TNDN 17% (vùng khuyến khích đầu tư)",
            landIncentive: "Miễn tiền thuê đất 7 năm",
            specialPolicy: "Tỉnh có kinh nghiệm thu hút FDI"
        },

        suitableProducts: ["industrial", "specialty", "plastic"],

        highlights: [
            "Gần Hà Nội",
            "Hạ tầng hiện đại",
            "Nhân lực dồi dào"
        ],

        risks: [
            "Không có cảng biển trực tiếp",
            "Chi phí đất cao"
        ],

        sources: [
            "https://viglacera-izc.com.vn/",
            "https://bacninh.gov.vn"
        ]
    },

    {
        id: "kcn-tien-hai",
        name: "KCN Tiền Hải",
        province: "Thái Bình",
        region: "north",
        type: "KCN",
        totalArea: 466,
        availableArea: 280,
        established: 2015,
        managementCompany: "Tiền Hải IZ",

        lat: 20.4167,
        lng: 106.5333,

        scores: {
            material: 65,
            cost: 85,
            infrastructure: 70,
            policy: 75
        },

        details: {
            materialAccess: "Trung bình - cách cảng Hải Phòng 70km",
            materialStability: "Ổn định qua đường bộ",

            landRent: "35-50 USD/m²/50 năm",
            laborCost: "Thấp - 5-6 triệu VND/tháng",
            utilityCost: "Điện: 0.07 USD/kWh, Nước: 0.3 USD/m³",

            portAccess: "Cảng Diêm Điền (20km), Hải Phòng (70km)",
            powerSupply: "Trạm 110kV đang nâng cấp",
            waterSupply: "Nhà máy nước 15,000 m³/ngày",
            wastewater: "XLNT 10,000 m³/ngày",
            wasteTreatment: "Đang hoàn thiện",
            transportation: "QL39, đường ven biển",

            laborPool: "Trung bình - tỉnh nông nghiệp",
            universities: "ĐH Thái Bình",
            taxIncentive: "Thuế TNDN 10% trong 15 năm",
            landIncentive: "Miễn tiền thuê đất 15 năm",
            specialPolicy: "Vùng khó khăn - nhiều ưu đãi"
        },

        suitableProducts: ["fertilizer", "industrial"],

        highlights: [
            "Chi phí thấp",
            "Nhiều ưu đãi",
            "Diện tích còn trống lớn"
        ],

        risks: [
            "Hạ tầng chưa hoàn thiện",
            "Nhân lực kỹ thuật cao hạn chế"
        ],

        sources: [
            "https://thaibinh.gov.vn"
        ]
    },

    // ==================== MIỀN TRUNG ====================
    {
        id: "kkt-nghi-son",
        name: "KKT Nghi Sơn",
        province: "Thanh Hóa",
        region: "central",
        type: "KKT",
        totalArea: 106000,
        availableArea: 25000,
        established: 2006,
        managementCompany: "Ban Quản lý KKT Nghi Sơn",

        lat: 19.3500,
        lng: 105.8000,

        scores: {
            material: 95,
            cost: 80,
            infrastructure: 85,
            policy: 90
        },

        details: {
            materialAccess: "Rất tốt - Nhà máy lọc hóa dầu Nghi Sơn ngay tại KKT",
            materialStability: "Rất ổn định - nguồn dầu thô từ Kuwait",

            landRent: "30-50 USD/m²/50 năm",
            laborCost: "Thấp - 5-7 triệu VND/tháng",
            utilityCost: "Điện: 0.065 USD/kWh, Nước: 0.35 USD/m³",

            portAccess: "Cảng nước sâu Nghi Sơn (tại KKT)",
            powerSupply: "Nhà máy nhiệt điện Nghi Sơn 1,200MW",
            waterSupply: "Hồ Yên Mỹ 100,000 m³/ngày",
            wastewater: "XLNT công nghiệp 50,000 m³/ngày",
            wasteTreatment: "Khu xử lý chất thải tập trung hiện đại",
            transportation: "QL1A, đường bộ ven biển, đường sắt Bắc-Nam",

            laborPool: "Dồi dào - Thanh Hóa 3.6 triệu dân",
            universities: "ĐH Hồng Đức, các trường CĐ",
            taxIncentive: "Thuế TNDN 10% trong 15 năm, miễn 4 năm đầu",
            landIncentive: "Miễn tiền thuê đất 15 năm",
            specialPolicy: "KKT trọng điểm quốc gia, ưu đãi đặc biệt"
        },

        suitableProducts: ["petrochemical", "plastic", "industrial", "fertilizer"],

        highlights: [
            "Nhà máy lọc dầu 10 triệu tấn/năm",
            "Cảng nước sâu",
            "KKT trọng điểm quốc gia",
            "Nguồn điện dồi dào"
        ],

        risks: [
            "Cạnh tranh nguồn nhân lực kỹ thuật cao"
        ],

        sources: [
            "https://nghison-economic-zone.gov.vn/",
            "https://thanhhoa.gov.vn"
        ]
    },

    {
        id: "kkt-vung-ang",
        name: "KKT Vũng Áng",
        province: "Hà Tĩnh",
        region: "central",
        type: "KKT",
        totalArea: 227800,
        availableArea: 15000,
        established: 2006,
        managementCompany: "Ban Quản lý KKT Vũng Áng",

        lat: 18.1000,
        lng: 106.3500,

        scores: {
            material: 75,
            cost: 85,
            infrastructure: 80,
            policy: 90
        },

        details: {
            materialAccess: "Tốt - Cảng Sơn Dương, đường sắt Lào",
            materialStability: "Ổn định - kết nối quốc tế",

            landRent: "25-45 USD/m²/50 năm",
            laborCost: "Thấp - 4.5-6 triệu VND/tháng",
            utilityCost: "Điện: 0.065 USD/kWh, Nước: 0.3 USD/m³",

            portAccess: "Cảng Sơn Dương (tại KKT)",
            powerSupply: "Nhà máy nhiệt điện Vũng Áng 1,200MW",
            waterSupply: "Hồ Kẻ Gỗ, đập Ngàn Trươi",
            wastewater: "XLNT 30,000 m³/ngày",
            wasteTreatment: "Đang hoàn thiện hệ thống xử lý chuyên biệt",
            transportation: "QL1A, đường sắt Bắc-Nam, cao tốc quy hoạch",

            laborPool: "Trung bình - Hà Tĩnh 1.3 triệu dân",
            universities: "ĐH Hà Tĩnh",
            taxIncentive: "Thuế TNDN 10% trong 15 năm, miễn 4 năm",
            landIncentive: "Miễn tiền thuê đất 15 năm",
            specialPolicy: "KKT trọng điểm, hành lang kinh tế Đông-Tây"
        },

        suitableProducts: ["industrial", "fertilizer", "petrochemical"],

        highlights: [
            "Kết nối Lào - Thái Lan",
            "Chi phí thấp",
            "Nhiều ưu đãi",
            "Nguồn điện dồi dào"
        ],

        risks: [
            "Nhân lực kỹ thuật cao cần đào tạo",
            "Một số dự án chậm tiến độ"
        ],

        sources: [
            "https://vungangez.gov.vn/",
            "https://hatinh.gov.vn"
        ]
    },

    {
        id: "kkt-dung-quat",
        name: "KKT Dung Quất",
        province: "Quảng Ngãi",
        region: "central",
        type: "KKT",
        totalArea: 45332,
        availableArea: 8000,
        established: 1996,
        managementCompany: "Ban Quản lý KKT Dung Quất",

        lat: 15.4167,
        lng: 108.8000,

        scores: {
            material: 92,
            cost: 78,
            infrastructure: 88,
            policy: 85
        },

        details: {
            materialAccess: "Rất tốt - Nhà máy lọc dầu Dung Quất 6.5 triệu tấn/năm",
            materialStability: "Rất ổn định - nguồn dầu trong nước",

            landRent: "35-55 USD/m²/50 năm",
            laborCost: "Thấp - 5-7 triệu VND/tháng",
            utilityCost: "Điện: 0.065 USD/kWh, Nước: 0.35 USD/m³",

            portAccess: "Cảng Dung Quất (tại KKT)",
            powerSupply: "Nhà máy điện Dung Quất 750MW",
            waterSupply: "Hồ Dung Quất 80,000 m³/ngày",
            wastewater: "XLNT 40,000 m³/ngày",
            wasteTreatment: "Khu xử lý chất thải công nghiệp hiện đại",
            transportation: "QL1A, sân bay Chu Lai (30km)",

            laborPool: "Trung bình - Quảng Ngãi 1.2 triệu dân",
            universities: "ĐH Phạm Văn Đồng",
            taxIncentive: "Thuế TNDN 10% trong 15 năm",
            landIncentive: "Miễn tiền thuê đất 15 năm",
            specialPolicy: "KKT đầu tiên của Việt Nam"
        },

        suitableProducts: ["petrochemical", "plastic", "industrial"],

        highlights: [
            "Nhà máy lọc dầu đầu tiên VN",
            "Hạ tầng hoàn thiện",
            "Cảng nước sâu",
            "Sân bay gần"
        ],

        risks: [
            "Quy mô nhân lực địa phương hạn chế"
        ],

        sources: [
            "https://dungquat.gov.vn/",
            "https://quangngai.gov.vn"
        ]
    },

    {
        id: "kkt-chu-lai",
        name: "KKT mở Chu Lai",
        province: "Quảng Nam",
        region: "central",
        type: "KKT",
        totalArea: 27040,
        availableArea: 5000,
        established: 2003,
        managementCompany: "Ban Quản lý KKT mở Chu Lai",

        lat: 15.4000,
        lng: 108.6500,

        scores: {
            material: 70,
            cost: 80,
            infrastructure: 82,
            policy: 88
        },

        details: {
            materialAccess: "Tốt - Gần Dung Quất và cảng Kỳ Hà",
            materialStability: "Ổn định qua đường bộ và biển",

            landRent: "30-50 USD/m²/50 năm",
            laborCost: "Thấp - 5-6.5 triệu VND/tháng",
            utilityCost: "Điện: 0.065 USD/kWh, Nước: 0.3 USD/m³",

            portAccess: "Cảng Kỳ Hà (tại KKT)",
            powerSupply: "Lưới điện quốc gia ổn định",
            waterSupply: "Nhà máy nước 30,000 m³/ngày",
            wastewater: "XLNT 20,000 m³/ngày",
            wasteTreatment: "Có hệ thống xử lý chất thải",
            transportation: "QL1A, sân bay Chu Lai",

            laborPool: "Trung bình - Quảng Nam 1.5 triệu dân",
            universities: "ĐH Quảng Nam, gần ĐH Đà Nẵng",
            taxIncentive: "Thuế TNDN 10% trong 15 năm, miễn 4 năm",
            landIncentive: "Miễn tiền thuê đất 15 năm",
            specialPolicy: "KKT mở đầu tiên của VN"
        },

        suitableProducts: ["industrial", "specialty"],

        highlights: [
            "KKT mở đầu tiên VN",
            "Sân bay quốc tế",
            "Gần Đà Nẵng"
        ],

        risks: [
            "Không có nguồn nguyên liệu hóa dầu trực tiếp"
        ],

        sources: [
            "https://chulaioez.gov.vn/",
            "https://quangnam.gov.vn"
        ]
    },

    // ==================== MIỀN NAM ====================
    {
        id: "kcn-phu-my",
        name: "KCN Phú Mỹ I, II, III",
        province: "Bà Rịa - Vũng Tàu",
        region: "south",
        type: "KCN",
        totalArea: 2400,
        availableArea: 400,
        established: 1996,
        managementCompany: "IDICO, Warburg Pincus",

        lat: 10.5833,
        lng: 107.0333,

        scores: {
            material: 88,
            cost: 72,
            infrastructure: 92,
            policy: 82
        },

        details: {
            materialAccess: "Rất tốt - Gần cụm khí-điện-đạm Phú Mỹ",
            materialStability: "Rất ổn định - nguồn khí đốt Bể Cửu Long",

            landRent: "80-120 USD/m²/50 năm",
            laborCost: "Cao - 8-12 triệu VND/tháng",
            utilityCost: "Điện: 0.07 USD/kWh, Nước: 0.4 USD/m³",

            portAccess: "Cảng Cái Mép - Thị Vải (5km)",
            powerSupply: "Trung tâm điện lực Phú Mỹ 3,900MW",
            waterSupply: "Nhà máy nước 100,000 m³/ngày",
            wastewater: "XLNT công suất lớn, tiêu chuẩn cao",
            wasteTreatment: "Hệ thống xử lý chất thải hóa chất hoàn chỉnh",
            transportation: "QL51, cao tốc TPHCM-Long Thành-Dầu Giây",

            laborPool: "Dồi dào - Vùng kinh tế trọng điểm phía Nam",
            universities: "Gần TPHCM với nhiều trường ĐH kỹ thuật",
            taxIncentive: "Thuế TNDN 17% (vùng khuyến khích đầu tư)",
            landIncentive: "Miễn tiền thuê đất 7-11 năm",
            specialPolicy: "Trung tâm công nghiệp hóa chất lớn nhất VN"
        },

        suitableProducts: ["petrochemical", "fertilizer", "industrial", "plastic"],

        highlights: [
            "Trung tâm hóa chất lớn nhất VN",
            "Cảng nước sâu quốc tế",
            "Nguồn khí đốt tại chỗ",
            "Điện dồi dào"
        ],

        risks: [
            "Chi phí đất và nhân công cao",
            "Cạnh tranh gay gắt"
        ],

        sources: [
            "https://phumyiz.com/",
            "https://bariavungtau.gov.vn"
        ]
    },

    {
        id: "kcn-long-son",
        name: "KCN Long Sơn (Tổ hợp Hóa dầu)",
        province: "Bà Rịa - Vũng Tàu",
        region: "south",
        type: "KCN",
        totalArea: 1200,
        availableArea: 600,
        established: 2008,
        managementCompany: "Long Son Petrochemicals",

        lat: 10.5167,
        lng: 107.1500,

        scores: {
            material: 98,
            cost: 70,
            infrastructure: 90,
            policy: 85
        },

        details: {
            materialAccess: "Xuất sắc - Tổ hợp hóa dầu 5.4 tỷ USD tại chỗ",
            materialStability: "Rất ổn định - Liên doanh SCG-PVN",

            landRent: "100-150 USD/m²/50 năm",
            laborCost: "Cao - 10-15 triệu VND/tháng",
            utilityCost: "Điện: 0.07 USD/kWh, Nước: 0.4 USD/m³",

            portAccess: "Cảng chuyên dụng Long Sơn (tại KCN)",
            powerSupply: "Trạm điện riêng 200MW",
            waterSupply: "Nhà máy nước riêng 50,000 m³/ngày",
            wastewater: "XLNT tiêu chuẩn quốc tế",
            wasteTreatment: "Công nghệ xử lý hiện đại nhất VN",
            transportation: "Cầu Long Sơn, cao tốc Biên Hòa-Vũng Tàu",

            laborPool: "Chất lượng cao - Thu hút chuyên gia",
            universities: "Hợp tác với ĐH Bách khoa TPHCM",
            taxIncentive: "Thuế TNDN 10% trong 15 năm",
            landIncentive: "Miễn tiền thuê đất theo dự án lớn",
            specialPolicy: "Dự án quốc gia, hỗ trợ đặc biệt"
        },

        suitableProducts: ["petrochemical", "plastic", "specialty"],

        highlights: [
            "Tổ hợp hóa dầu lớn nhất VN",
            "Công nghệ hiện đại nhất",
            "Cảng chuyên dụng",
            "Đối tác SCG Thái Lan"
        ],

        risks: [
            "Chi phí đầu tư cao",
            "Yêu cầu kỹ thuật cao"
        ],

        sources: [
            "https://longsonpetrochemicals.com/",
            "https://bariavungtau.gov.vn"
        ]
    },

    {
        id: "kcn-hiep-phuoc",
        name: "KCN Hiệp Phước",
        province: "TP. Hồ Chí Minh",
        region: "south",
        type: "KCN",
        totalArea: 2000,
        availableArea: 200,
        established: 1996,
        managementCompany: "HIEPHUOC IZ",

        lat: 10.6667,
        lng: 106.7500,

        scores: {
            material: 75,
            cost: 65,
            infrastructure: 88,
            policy: 80
        },

        details: {
            materialAccess: "Tốt - Cảng Hiệp Phước, gần TPHCM",
            materialStability: "Ổn định qua cảng và đường bộ",

            landRent: "150-200 USD/m²/50 năm",
            laborCost: "Cao nhất - 10-15 triệu VND/tháng",
            utilityCost: "Điện: 0.075 USD/kWh, Nước: 0.45 USD/m³",

            portAccess: "Cảng Hiệp Phước (tại KCN)",
            powerSupply: "Lưới điện TPHCM ổn định",
            waterSupply: "Nhà máy nước 50,000 m³/ngày",
            wastewater: "XLNT 30,000 m³/ngày",
            wasteTreatment: "Khu xử lý chất thải công nghiệp",
            transportation: "QL50, Vành đai 3, cầu Phú Mỹ",

            laborPool: "Rất dồi dào - TPHCM 9 triệu dân",
            universities: "Nhiều trường ĐH hàng đầu VN",
            taxIncentive: "Thuế TNDN 20% (vùng đô thị)",
            landIncentive: "Không được miễn giảm",
            specialPolicy: "Ưu tiên công nghiệp sạch, hóa chất an toàn"
        },

        suitableProducts: ["specialty", "industrial"],

        highlights: [
            "Ngay tại TPHCM",
            "Thị trường lớn nhất VN",
            "Nhân lực chất lượng cao"
        ],

        risks: [
            "Chi phí cao nhất VN",
            "Ít ưu đãi thuế",
            "Diện tích hạn chế"
        ],

        sources: [
            "https://hiepphuociz.com.vn/",
            "https://hochiminhcity.gov.vn"
        ]
    },

    {
        id: "kcn-cai-mep",
        name: "KCN Cái Mép",
        province: "Bà Rịa - Vũng Tàu",
        region: "south",
        type: "KCN",
        totalArea: 670,
        availableArea: 350,
        established: 2015,
        managementCompany: "Gemadept",

        lat: 10.5000,
        lng: 107.0167,

        scores: {
            material: 82,
            cost: 75,
            infrastructure: 95,
            policy: 80
        },

        details: {
            materialAccess: "Tốt - Liền kề cảng Cái Mép",
            materialStability: "Rất ổn định - Cảng container quốc tế",

            landRent: "70-100 USD/m²/50 năm",
            laborCost: "Trung bình cao - 8-10 triệu VND/tháng",
            utilityCost: "Điện: 0.07 USD/kWh, Nước: 0.38 USD/m³",

            portAccess: "Cảng Cái Mép - Thị Vải (liền kề)",
            powerSupply: "Trạm 110kV, đảm bảo >150MW",
            waterSupply: "Nhà máy nước 40,000 m³/ngày",
            wastewater: "XLNT 25,000 m³/ngày",
            wasteTreatment: "Hệ thống xử lý chất thải đang hoàn thiện",
            transportation: "Cao tốc TPHCM-Long Thành-Dầu Giây",

            laborPool: "Tốt - Vùng kinh tế trọng điểm phía Nam",
            universities: "Gần TPHCM",
            taxIncentive: "Thuế TNDN 17%",
            landIncentive: "Miễn tiền thuê đất 7 năm",
            specialPolicy: "Ưu đãi logistics, hóa chất"
        },

        suitableProducts: ["industrial", "petrochemical", "plastic"],

        highlights: [
            "Cảng nước sâu lớn nhất VN",
            "Tàu 200,000 DWT cập cảng",
            "Hạ tầng logistics hiện đại"
        ],

        risks: [
            "Một số hạ tầng đang hoàn thiện"
        ],

        sources: [
            "https://gemadeptips.com.vn/",
            "https://bariavungtau.gov.vn"
        ]
    },

    {
        id: "kcn-nhon-trach",
        name: "KCN Nhơn Trạch I, II, III",
        province: "Đồng Nai",
        region: "south",
        type: "KCN",
        totalArea: 1500,
        availableArea: 250,
        established: 1996,
        managementCompany: "Sonadezi",

        lat: 10.7333,
        lng: 106.9000,

        scores: {
            material: 78,
            cost: 75,
            infrastructure: 85,
            policy: 82
        },

        details: {
            materialAccess: "Tốt - Gần TPHCM và cảng Cái Mép",
            materialStability: "Ổn định qua đường bộ",

            landRent: "90-130 USD/m²/50 năm",
            laborCost: "Trung bình cao - 7-10 triệu VND/tháng",
            utilityCost: "Điện: 0.07 USD/kWh, Nước: 0.38 USD/m³",

            portAccess: "Cảng Nhơn Trạch, Cái Mép (30km)",
            powerSupply: "Nhà máy điện Nhơn Trạch 1,500MW",
            waterSupply: "Nhà máy nước 60,000 m³/ngày",
            wastewater: "XLNT 35,000 m³/ngày",
            wasteTreatment: "Khu xử lý chất thải công nghiệp",
            transportation: "QL51, cao tốc, sân bay Long Thành (tương lai)",

            laborPool: "Dồi dào - Đồng Nai 3 triệu dân",
            universities: "ĐH Lạc Hồng, gần TPHCM",
            taxIncentive: "Thuế TNDN 17%",
            landIncentive: "Miễn tiền thuê đất 7-11 năm",
            specialPolicy: "Tỉnh công nghiệp phát triển"
        },

        suitableProducts: ["industrial", "plastic", "specialty"],

        highlights: [
            "Gần sân bay Long Thành",
            "Nguồn điện dồi dào",
            "Hạ tầng hoàn thiện"
        ],

        risks: [
            "Diện tích còn trống hạn chế"
        ],

        sources: [
            "https://sonadezi.com.vn/",
            "https://dongnai.gov.vn"
        ]
    },

    {
        id: "kcn-my-xuan",
        name: "KCN Mỹ Xuân A, A2, B1",
        province: "Bà Rịa - Vũng Tàu",
        region: "south",
        type: "KCN",
        totalArea: 900,
        availableArea: 180,
        established: 1998,
        managementCompany: "Tân Thành IZ",

        lat: 10.5500,
        lng: 107.0833,

        scores: {
            material: 80,
            cost: 78,
            infrastructure: 85,
            policy: 80
        },

        details: {
            materialAccess: "Tốt - Gần cụm KCN Phú Mỹ",
            materialStability: "Ổn định",

            landRent: "60-90 USD/m²/50 năm",
            laborCost: "Trung bình - 7-9 triệu VND/tháng",
            utilityCost: "Điện: 0.07 USD/kWh, Nước: 0.38 USD/m³",

            portAccess: "Cảng Cái Mép (15km)",
            powerSupply: "Trạm 110kV ổn định",
            waterSupply: "Nhà máy nước 30,000 m³/ngày",
            wastewater: "XLNT 20,000 m³/ngày",
            wasteTreatment: "Có hệ thống xử lý chất thải",
            transportation: "QL51, cao tốc TPHCM-Vũng Tàu",

            laborPool: "Tốt - Thị xã Phú Mỹ",
            universities: "Gần TPHCM",
            taxIncentive: "Thuế TNDN 17%",
            landIncentive: "Miễn tiền thuê đất 7-11 năm",
            specialPolicy: "Vùng công nghiệp phát triển"
        },

        suitableProducts: ["industrial", "plastic", "fertilizer"],

        highlights: [
            "Chi phí hợp lý",
            "Gần Phú Mỹ",
            "Hạ tầng tốt"
        ],

        risks: [
            "Cạnh tranh với Phú Mỹ"
        ],

        sources: [
            "https://bariavungtau.gov.vn"
        ]
    },

    {
        id: "kcn-tra-noc",
        name: "KCN Trà Nóc I, II",
        province: "Cần Thơ",
        region: "south",
        type: "KCN",
        totalArea: 300,
        availableArea: 50,
        established: 1996,
        managementCompany: "HEPZA Cần Thơ",

        lat: 10.0667,
        lng: 105.7833,

        scores: {
            material: 65,
            cost: 82,
            infrastructure: 72,
            policy: 78
        },

        details: {
            materialAccess: "Trung bình - Đường thủy sông Hậu",
            materialStability: "Ổn định qua đường thủy",

            landRent: "40-60 USD/m²/50 năm",
            laborCost: "Thấp - 5-7 triệu VND/tháng",
            utilityCost: "Điện: 0.07 USD/kWh, Nước: 0.32 USD/m³",

            portAccess: "Cảng Cần Thơ (10km)",
            powerSupply: "Lưới điện quốc gia",
            waterSupply: "Nhà máy nước 25,000 m³/ngày",
            wastewater: "XLNT 15,000 m³/ngày",
            wasteTreatment: "Cơ bản",
            transportation: "QL1A, sân bay Cần Thơ",

            laborPool: "Trung bình - ĐBSCL",
            universities: "ĐH Cần Thơ",
            taxIncentive: "Thuế TNDN 10% trong 15 năm",
            landIncentive: "Miễn tiền thuê đất 11 năm",
            specialPolicy: "Trung tâm ĐBSCL, nhiều ưu đãi"
        },

        suitableProducts: ["fertilizer", "industrial"],

        highlights: [
            "Trung tâm ĐBSCL",
            "Chi phí thấp",
            "Nhiều ưu đãi"
        ],

        risks: [
            "Hạ tầng logistics chưa hoàn thiện",
            "Xa nguồn nguyên liệu hóa dầu"
        ],

        sources: [
            "https://cantho.gov.vn"
        ]
    },

    {
        id: "kcn-song-hau",
        name: "KCN Sông Hậu",
        province: "Hậu Giang",
        region: "south",
        type: "KCN",
        totalArea: 285,
        availableArea: 150,
        established: 2007,
        managementCompany: "Hậu Giang IZ",

        lat: 9.9500,
        lng: 105.6500,

        scores: {
            material: 60,
            cost: 88,
            infrastructure: 68,
            policy: 82
        },

        details: {
            materialAccess: "Trung bình - Đường thủy sông Hậu",
            materialStability: "Ổn định qua đường thủy",

            landRent: "30-45 USD/m²/50 năm",
            laborCost: "Rất thấp - 4.5-6 triệu VND/tháng",
            utilityCost: "Điện: 0.065 USD/kWh, Nước: 0.28 USD/m³",

            portAccess: "Cảng sông Hậu (tại KCN)",
            powerSupply: "Nhà máy nhiệt điện Sông Hậu 1,200MW",
            waterSupply: "Nhà máy nước 20,000 m³/ngày",
            wastewater: "XLNT 10,000 m³/ngày",
            wasteTreatment: "Đang phát triển",
            transportation: "QL1A, đường thủy",

            laborPool: "Trung bình - Hậu Giang 750,000 dân",
            universities: "ĐH Cần Thơ (gần)",
            taxIncentive: "Thuế TNDN 10% trong 15 năm, miễn 4 năm",
            landIncentive: "Miễn tiền thuê đất 15 năm",
            specialPolicy: "Vùng đặc biệt khó khăn, ưu đãi cao nhất"
        },

        suitableProducts: ["fertilizer", "industrial"],

        highlights: [
            "Chi phí thấp nhất",
            "Ưu đãi cao nhất",
            "Điện dồi dào",
            "Diện tích lớn"
        ],

        risks: [
            "Hạ tầng chưa hoàn thiện",
            "Xa thị trường chính",
            "Nhân lực kỹ thuật hạn chế"
        ],

        sources: [
            "https://haugiang.gov.vn"
        ]
    },

    {
        id: "kcn-binh-duong",
        name: "KCN VSIP Bình Dương I, II, III",
        province: "Bình Dương",
        region: "south",
        type: "KCN",
        totalArea: 2500,
        availableArea: 300,
        established: 1996,
        managementCompany: "Vietnam Singapore IP",

        lat: 10.9833,
        lng: 106.6500,

        scores: {
            material: 72,
            cost: 70,
            infrastructure: 92,
            policy: 85
        },

        details: {
            materialAccess: "Tốt - Gần TPHCM và các cảng",
            materialStability: "Ổn định qua đường bộ",

            landRent: "120-180 USD/m²/50 năm",
            laborCost: "Cao - 8-12 triệu VND/tháng",
            utilityCost: "Điện: 0.07 USD/kWh, Nước: 0.4 USD/m³",

            portAccess: "Cảng Cát Lái (40km), Cái Mép (80km)",
            powerSupply: "Trạm 220kV, công suất lớn",
            waterSupply: "Nhà máy nước 100,000 m³/ngày",
            wastewater: "XLNT tiêu chuẩn Singapore",
            wasteTreatment: "Hệ thống xử lý chất thải hiện đại",
            transportation: "QL13, Mỹ Phước-Tân Vạn, cao tốc",

            laborPool: "Rất dồi dào - Bình Dương 2.5 triệu dân",
            universities: "ĐH Bình Dương, gần TPHCM",
            taxIncentive: "Thuế TNDN 17%",
            landIncentive: "Miễn tiền thuê đất 7 năm",
            specialPolicy: "Tiêu chuẩn quốc tế, Singapore"
        },

        suitableProducts: ["specialty", "plastic", "industrial"],

        highlights: [
            "Tiêu chuẩn quốc tế",
            "Hạ tầng hoàn hảo",
            "Gần TPHCM",
            "Quản lý Singapore"
        ],

        risks: [
            "Chi phí cao",
            "Diện tích hạn chế",
            "Ít phù hợp hóa chất nặng"
        ],

        sources: [
            "https://www.vsip.com.vn/",
            "https://binhduong.gov.vn"
        ]
    }
];

// Thông tin về nhóm sản phẩm hóa chất
const productTypes = {
    petrochemical: {
        name: "Hóa dầu (Petrochemical)",
        description: "Ethylene, Propylene, Benzene, các sản phẩm từ lọc dầu",
        requirements: {
            material: "Cần gần nguồn dầu/khí hoặc cảng nhập khẩu",
            infrastructure: "Yêu cầu cảng nước sâu, điện công suất lớn",
            safety: "Yêu cầu cao về an toàn, xử lý chất thải"
        }
    },
    fertilizer: {
        name: "Phân bón (Fertilizer)",
        description: "Urê, DAP, NPK, phân bón hữu cơ",
        requirements: {
            material: "Cần nguồn khí tự nhiên hoặc than",
            infrastructure: "Cảng cho xuất khẩu, điện ổn định",
            safety: "Trung bình"
        }
    },
    industrial: {
        name: "Hóa chất công nghiệp",
        description: "Axit, kiềm, dung môi, hóa chất cơ bản",
        requirements: {
            material: "Đa dạng, phụ thuộc sản phẩm",
            infrastructure: "Xử lý chất thải tốt",
            safety: "Cao"
        }
    },
    plastic: {
        name: "Nhựa & Polymer",
        description: "PE, PP, PVC, nhựa kỹ thuật",
        requirements: {
            material: "Cần gần nguồn hóa dầu",
            infrastructure: "Điện, nước ổn định",
            safety: "Trung bình"
        }
    },
    specialty: {
        name: "Hóa chất đặc biệt",
        description: "Hóa chất tinh khiết, dược phẩm, mỹ phẩm",
        requirements: {
            material: "Nhập khẩu là chính",
            infrastructure: "Yêu cầu cao về chất lượng nước, không khí",
            safety: "Cao về chất lượng"
        }
    }
};

// Thông tin vùng miền
const regions = {
    north: {
        name: "Miền Bắc",
        provinces: ["Hà Nội", "Hải Phòng", "Quảng Ninh", "Bắc Ninh", "Thái Bình", "Nam Định", "Hưng Yên", "Hải Dương"],
        characteristics: "Gần Trung Quốc, cảng Hải Phòng, nhân lực dồi dào"
    },
    central: {
        name: "Miền Trung",
        provinces: ["Thanh Hóa", "Nghệ An", "Hà Tĩnh", "Quảng Bình", "Quảng Trị", "Đà Nẵng", "Quảng Nam", "Quảng Ngãi", "Bình Định"],
        characteristics: "Có nhà máy lọc dầu, KKT ven biển, chi phí thấp"
    },
    south: {
        name: "Miền Nam",
        provinces: ["TP.HCM", "Bà Rịa - Vũng Tàu", "Đồng Nai", "Bình Dương", "Long An", "Cần Thơ", "Hậu Giang"],
        characteristics: "Trung tâm kinh tế, cảng Cái Mép, nguồn khí đốt"
    }
};

// Export data
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { industrialZonesData, productTypes, regions };
}
