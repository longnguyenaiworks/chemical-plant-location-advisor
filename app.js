/**
 * Chemical Plant Location Advisor
 * Main Application Logic
 */

// State management
let currentResults = [];
let compareList = [];
let currentLocationId = null;

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initFilters();
    // Auto search on load
    searchLocations();
});

// Navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.dataset.section;
            showSection(section);

            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function showSection(sectionName) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(s => s.classList.remove('active'));

    const target = document.getElementById(sectionName + '-section');
    if (target) {
        target.classList.add('active');
    }
}

// Filter initialization
function initFilters() {
    // Set initial weight values
    updateWeight('material');
    updateWeight('cost');
    updateWeight('infra');
    updateWeight('policy');
}

function updateWeight(type) {
    const slider = document.getElementById('weight-' + type);
    const valueSpan = document.getElementById('weight-' + type + '-val');
    if (slider && valueSpan) {
        valueSpan.textContent = slider.value + '%';
    }
    updateTotalWeight();
}

function updateTotalWeight() {
    const material = parseInt(document.getElementById('weight-material').value) || 0;
    const cost = parseInt(document.getElementById('weight-cost').value) || 0;
    const infra = parseInt(document.getElementById('weight-infra').value) || 0;
    const policy = parseInt(document.getElementById('weight-policy').value) || 0;

    const total = material + cost + infra + policy;
    const totalSpan = document.getElementById('total-weight');

    totalSpan.textContent = total + '%';
    totalSpan.className = (total === 100) ? 'valid' : 'invalid';
}

function resetFilters() {
    // Reset checkboxes
    document.querySelectorAll('input[name="product"]').forEach((cb, i) => {
        cb.checked = i === 0;
    });

    document.querySelectorAll('input[name="region"]').forEach(cb => {
        cb.checked = true;
    });

    // Reset weights
    document.getElementById('weight-material').value = 25;
    document.getElementById('weight-cost').value = 25;
    document.getElementById('weight-infra').value = 25;
    document.getElementById('weight-policy').value = 25;

    ['material', 'cost', 'infra', 'policy'].forEach(updateWeight);

    // Reset selects
    document.getElementById('port-access').value = 'any';
    document.getElementById('power-capacity').value = 'any';
    document.getElementById('waste-treatment').value = 'any';
    document.getElementById('area-required').value = 'any';

    searchLocations();
}

// Main search function
function searchLocations() {
    const filters = getFilterValues();
    let results = filterLocations(filters);
    results = calculateScores(results, filters.weights);
    results.sort((a, b) => b.totalScore - a.totalScore);

    currentResults = results;
    renderResults(results);
    updateMapMarkers(results);
}

function getFilterValues() {
    // Get selected products
    const products = [];
    document.querySelectorAll('input[name="product"]:checked').forEach(cb => {
        products.push(cb.value);
    });

    // Get selected regions
    const regions = [];
    document.querySelectorAll('input[name="region"]:checked').forEach(cb => {
        regions.push(cb.value);
    });

    // Get weights
    const weights = {
        material: parseInt(document.getElementById('weight-material').value) / 100,
        cost: parseInt(document.getElementById('weight-cost').value) / 100,
        infrastructure: parseInt(document.getElementById('weight-infra').value) / 100,
        policy: parseInt(document.getElementById('weight-policy').value) / 100
    };

    // Get additional filters
    const portAccess = document.getElementById('port-access').value;
    const powerCapacity = document.getElementById('power-capacity').value;
    const wasteTreatment = document.getElementById('waste-treatment').value;
    const areaRequired = document.getElementById('area-required').value;

    return {
        products,
        regions,
        weights,
        portAccess,
        powerCapacity,
        wasteTreatment,
        areaRequired
    };
}

function filterLocations(filters) {
    return industrialZonesData.filter(location => {
        // Filter by region
        if (!filters.regions.includes(location.region)) {
            return false;
        }

        // Filter by product suitability
        if (filters.products.length > 0) {
            const hasMatchingProduct = filters.products.some(p =>
                location.suitableProducts.includes(p)
            );
            if (!hasMatchingProduct) {
                return false;
            }
        }

        // Filter by port access
        if (filters.portAccess === 'required' || filters.portAccess === 'deep') {
            if (!location.details.portAccess.toLowerCase().includes('cảng')) {
                return false;
            }
            if (filters.portAccess === 'deep') {
                if (!location.details.portAccess.toLowerCase().includes('nước sâu') &&
                    !location.details.portAccess.toLowerCase().includes('quốc tế')) {
                    return false;
                }
            }
        }

        // Filter by power capacity
        if (filters.powerCapacity === 'high') {
            if (!location.details.powerSupply.toLowerCase().includes('100') &&
                !location.details.powerSupply.toLowerCase().includes('150') &&
                !location.details.powerSupply.toLowerCase().includes('200') &&
                !location.details.powerSupply.toLowerCase().includes('nhà máy')) {
                return false;
            }
        }

        // Filter by waste treatment
        if (filters.wasteTreatment === 'advanced') {
            if (!location.details.wasteTreatment.toLowerCase().includes('chuyên') &&
                !location.details.wasteTreatment.toLowerCase().includes('hiện đại') &&
                !location.details.wasteTreatment.toLowerCase().includes('hoàn')) {
                return false;
            }
        }

        // Filter by area
        if (filters.areaRequired !== 'any') {
            const available = location.availableArea;
            if (filters.areaRequired === 'large' && available < 50) return false;
            if (filters.areaRequired === 'medium' && (available < 10 || available > 500)) return false;
            if (filters.areaRequired === 'small' && available > 100) return false;
        }

        return true;
    });
}

function calculateScores(locations, weights) {
    return locations.map(location => {
        const scores = location.scores;

        // Calculate weighted total score
        const totalScore = Math.round(
            scores.material * weights.material +
            scores.cost * weights.cost +
            scores.infrastructure * weights.infrastructure +
            scores.policy * weights.policy
        );

        return {
            ...location,
            totalScore,
            scoreClass: getScoreClass(totalScore)
        };
    });
}

function getScoreClass(score) {
    if (score >= 80) return 'excellent';
    if (score >= 60) return 'good';
    if (score >= 40) return 'moderate';
    return 'low';
}

// Render results
function renderResults(results) {
    const container = document.getElementById('results-list');
    const countSpan = document.getElementById('results-count');

    countSpan.textContent = results.length + ' địa điểm phù hợp';

    if (results.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-search"></i>
                <p>Không tìm thấy địa điểm phù hợp với tiêu chí đã chọn.</p>
                <p>Hãy thử mở rộng điều kiện lọc.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = results.map((location, index) => `
        <div class="location-card ${compareList.includes(location.id) ? 'selected' : ''}"
             data-id="${location.id}"
             onclick="showLocationDetail('${location.id}')">
            <div class="card-header">
                <div class="card-title">
                    <h3>${location.name}</h3>
                    <span class="location-tag">${location.type}</span>
                    <span class="province">${location.province}</span>
                </div>
                <div class="score-badge">
                    <div class="score-value ${location.scoreClass}">${location.totalScore}</div>
                    <div class="score-label">Điểm tổng hợp</div>
                </div>
            </div>

            <div class="card-scores">
                <div class="score-item">
                    <span class="label">Nguyên liệu</span>
                    <span class="value">${location.scores.material}</span>
                </div>
                <div class="score-item">
                    <span class="label">Chi phí</span>
                    <span class="value">${location.scores.cost}</span>
                </div>
                <div class="score-item">
                    <span class="label">Hạ tầng</span>
                    <span class="value">${location.scores.infrastructure}</span>
                </div>
                <div class="score-item">
                    <span class="label">Chính sách</span>
                    <span class="value">${location.scores.policy}</span>
                </div>
            </div>

            <div class="card-highlights">
                ${location.highlights.slice(0, 4).map(h => `
                    <span class="highlight-tag"><i class="fas fa-check"></i> ${h}</span>
                `).join('')}
            </div>

            <div class="card-actions">
                <button class="btn-action primary" onclick="event.stopPropagation(); showLocationDetail('${location.id}')">
                    <i class="fas fa-info-circle"></i> Chi tiết
                </button>
                <button class="btn-action secondary" onclick="event.stopPropagation(); toggleCompare('${location.id}')">
                    <i class="fas ${compareList.includes(location.id) ? 'fa-minus' : 'fa-plus'}"></i>
                    ${compareList.includes(location.id) ? 'Bỏ so sánh' : 'So sánh'}
                </button>
            </div>
        </div>
    `).join('');
}

// Sort results
function sortResults() {
    const sortBy = document.getElementById('sort-by').value;

    currentResults.sort((a, b) => {
        switch(sortBy) {
            case 'material':
                return b.scores.material - a.scores.material;
            case 'cost':
                return b.scores.cost - a.scores.cost;
            case 'infra':
                return b.scores.infrastructure - a.scores.infrastructure;
            case 'policy':
                return b.scores.policy - a.scores.policy;
            default:
                return b.totalScore - a.totalScore;
        }
    });

    renderResults(currentResults);
}

// Location detail modal
function showLocationDetail(locationId) {
    currentLocationId = locationId;
    const location = industrialZonesData.find(l => l.id === locationId);
    if (!location) return;

    const modal = document.getElementById('location-modal');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');

    title.textContent = location.name;

    body.innerHTML = `
        <div class="detail-section">
            <h4><i class="fas fa-info-circle"></i> Thông tin chung</h4>
            <div class="detail-grid">
                <div class="detail-item">
                    <span class="label">Loại hình</span>
                    <span class="value">${location.type}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Tỉnh/Thành phố</span>
                    <span class="value">${location.province}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Tổng diện tích</span>
                    <span class="value">${location.totalArea.toLocaleString()} ha</span>
                </div>
                <div class="detail-item">
                    <span class="label">Diện tích còn trống</span>
                    <span class="value">${location.availableArea.toLocaleString()} ha</span>
                </div>
                <div class="detail-item">
                    <span class="label">Năm thành lập</span>
                    <span class="value">${location.established}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Đơn vị quản lý</span>
                    <span class="value">${location.managementCompany}</span>
                </div>
            </div>
        </div>

        <div class="detail-section">
            <h4><i class="fas fa-chart-bar"></i> Điểm đánh giá</h4>
            ${createScoreBar('Nguồn nguyên liệu', location.scores.material)}
            ${createScoreBar('Chi phí sản xuất', location.scores.cost)}
            ${createScoreBar('Hạ tầng & Logistics', location.scores.infrastructure)}
            ${createScoreBar('Nhân lực & Chính sách', location.scores.policy)}
        </div>

        <div class="detail-section">
            <h4><i class="fas fa-box"></i> Nguồn nguyên liệu</h4>
            <div class="detail-grid">
                <div class="detail-item">
                    <span class="label">Khả năng tiếp cận</span>
                    <span class="value">${location.details.materialAccess}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Độ ổn định</span>
                    <span class="value">${location.details.materialStability}</span>
                </div>
            </div>
        </div>

        <div class="detail-section">
            <h4><i class="fas fa-dollar-sign"></i> Chi phí</h4>
            <div class="detail-grid">
                <div class="detail-item">
                    <span class="label">Giá thuê đất</span>
                    <span class="value">${location.details.landRent}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Chi phí nhân công</span>
                    <span class="value">${location.details.laborCost}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Chi phí tiện ích</span>
                    <span class="value">${location.details.utilityCost}</span>
                </div>
            </div>
        </div>

        <div class="detail-section">
            <h4><i class="fas fa-building"></i> Hạ tầng & Logistics</h4>
            <div class="detail-grid">
                <div class="detail-item">
                    <span class="label">Tiếp cận cảng biển</span>
                    <span class="value">${location.details.portAccess}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Nguồn điện</span>
                    <span class="value">${location.details.powerSupply}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Cấp nước</span>
                    <span class="value">${location.details.waterSupply}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Xử lý nước thải</span>
                    <span class="value">${location.details.wastewater}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Xử lý chất thải</span>
                    <span class="value">${location.details.wasteTreatment}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Giao thông</span>
                    <span class="value">${location.details.transportation}</span>
                </div>
            </div>
        </div>

        <div class="detail-section">
            <h4><i class="fas fa-users"></i> Nhân lực & Chính sách</h4>
            <div class="detail-grid">
                <div class="detail-item">
                    <span class="label">Nguồn nhân lực</span>
                    <span class="value">${location.details.laborPool}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Đào tạo</span>
                    <span class="value">${location.details.universities}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Ưu đãi thuế TNDN</span>
                    <span class="value">${location.details.taxIncentive}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Ưu đãi thuê đất</span>
                    <span class="value">${location.details.landIncentive}</span>
                </div>
                <div class="detail-item" style="grid-column: span 2;">
                    <span class="label">Chính sách đặc biệt</span>
                    <span class="value">${location.details.specialPolicy}</span>
                </div>
            </div>
        </div>

        <div class="detail-section">
            <h4><i class="fas fa-flask"></i> Sản phẩm phù hợp</h4>
            <div class="card-highlights">
                ${location.suitableProducts.map(p => `
                    <span class="highlight-tag"><i class="fas fa-check"></i> ${productTypes[p].name}</span>
                `).join('')}
            </div>
        </div>

        <div class="detail-section">
            <h4><i class="fas fa-star"></i> Điểm nổi bật</h4>
            <div class="card-highlights">
                ${location.highlights.map(h => `
                    <span class="highlight-tag"><i class="fas fa-star"></i> ${h}</span>
                `).join('')}
            </div>
        </div>

        <div class="detail-section">
            <h4><i class="fas fa-exclamation-triangle"></i> Rủi ro & Hạn chế</h4>
            <ul style="margin-left: 20px; color: #e74c3c;">
                ${location.risks.map(r => `<li>${r}</li>`).join('')}
            </ul>
        </div>

        ${location.sources && location.sources.length > 0 ? `
        <div class="detail-section">
            <h4><i class="fas fa-link"></i> Nguồn tham khảo</h4>
            <ul style="margin-left: 20px;">
                ${location.sources.map(s => `<li><a href="${s}" target="_blank">${s}</a></li>`).join('')}
            </ul>
        </div>
        ` : ''}
    `;

    modal.classList.add('active');
}

function createScoreBar(label, score) {
    const scoreClass = getScoreClass(score);
    return `
        <div class="score-bar">
            <span class="label">${label}</span>
            <div class="bar">
                <div class="fill ${scoreClass}" style="width: ${score}%"></div>
            </div>
            <span class="score">${score}/100</span>
        </div>
    `;
}

function closeModal() {
    const modal = document.getElementById('location-modal');
    modal.classList.remove('active');
    currentLocationId = null;
}

// Compare functionality
function toggleCompare(locationId) {
    const index = compareList.indexOf(locationId);
    if (index > -1) {
        compareList.splice(index, 1);
    } else {
        if (compareList.length >= 3) {
            alert('Chỉ có thể so sánh tối đa 3 địa điểm!');
            return;
        }
        compareList.push(locationId);
    }

    renderResults(currentResults);
    updateCompareTable();
}

function addToCompare() {
    if (currentLocationId) {
        toggleCompare(currentLocationId);
        closeModal();
    }
}

function updateCompareTable() {
    const placeholder = document.getElementById('compare-placeholder');
    const tableWrapper = document.getElementById('compare-table-wrapper');
    const table = document.getElementById('compare-table');

    if (compareList.length === 0) {
        placeholder.style.display = 'block';
        tableWrapper.style.display = 'none';
        return;
    }

    placeholder.style.display = 'none';
    tableWrapper.style.display = 'block';

    const locations = compareList.map(id => industrialZonesData.find(l => l.id === id));

    table.innerHTML = `
        <thead>
            <tr>
                <th>Tiêu chí</th>
                ${locations.map(l => `
                    <th class="compare-header">
                        ${l.name}
                        <button onclick="toggleCompare('${l.id}')" style="margin-left: 10px; background: none; border: none; color: white; cursor: pointer;">
                            <i class="fas fa-times"></i>
                        </button>
                    </th>
                `).join('')}
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>Tỉnh/Thành phố</strong></td>
                ${locations.map(l => `<td>${l.province}</td>`).join('')}
            </tr>
            <tr>
                <td><strong>Loại hình</strong></td>
                ${locations.map(l => `<td>${l.type}</td>`).join('')}
            </tr>
            <tr>
                <td><strong>Diện tích còn trống</strong></td>
                ${locations.map(l => `<td>${l.availableArea.toLocaleString()} ha</td>`).join('')}
            </tr>
            <tr>
                <td><strong>Điểm tổng hợp</strong></td>
                ${locations.map(l => {
                    const score = currentResults.find(r => r.id === l.id)?.totalScore || 0;
                    return `<td class="compare-score ${getScoreClass(score)}">${score}</td>`;
                }).join('')}
            </tr>
            <tr>
                <td><strong>Điểm nguyên liệu</strong></td>
                ${locations.map(l => `<td class="compare-score ${getScoreClass(l.scores.material)}">${l.scores.material}</td>`).join('')}
            </tr>
            <tr>
                <td><strong>Điểm chi phí</strong></td>
                ${locations.map(l => `<td class="compare-score ${getScoreClass(l.scores.cost)}">${l.scores.cost}</td>`).join('')}
            </tr>
            <tr>
                <td><strong>Điểm hạ tầng</strong></td>
                ${locations.map(l => `<td class="compare-score ${getScoreClass(l.scores.infrastructure)}">${l.scores.infrastructure}</td>`).join('')}
            </tr>
            <tr>
                <td><strong>Điểm chính sách</strong></td>
                ${locations.map(l => `<td class="compare-score ${getScoreClass(l.scores.policy)}">${l.scores.policy}</td>`).join('')}
            </tr>
            <tr>
                <td><strong>Giá thuê đất</strong></td>
                ${locations.map(l => `<td>${l.details.landRent}</td>`).join('')}
            </tr>
            <tr>
                <td><strong>Chi phí nhân công</strong></td>
                ${locations.map(l => `<td>${l.details.laborCost}</td>`).join('')}
            </tr>
            <tr>
                <td><strong>Tiếp cận cảng</strong></td>
                ${locations.map(l => `<td>${l.details.portAccess}</td>`).join('')}
            </tr>
            <tr>
                <td><strong>Nguồn điện</strong></td>
                ${locations.map(l => `<td>${l.details.powerSupply}</td>`).join('')}
            </tr>
            <tr>
                <td><strong>Xử lý chất thải</strong></td>
                ${locations.map(l => `<td>${l.details.wasteTreatment}</td>`).join('')}
            </tr>
            <tr>
                <td><strong>Ưu đãi thuế</strong></td>
                ${locations.map(l => `<td>${l.details.taxIncentive}</td>`).join('')}
            </tr>
            <tr>
                <td><strong>Sản phẩm phù hợp</strong></td>
                ${locations.map(l => `<td>${l.suitableProducts.map(p => productTypes[p].name).join(', ')}</td>`).join('')}
            </tr>
            <tr>
                <td><strong>Điểm nổi bật</strong></td>
                ${locations.map(l => `<td>${l.highlights.join(', ')}</td>`).join('')}
            </tr>
            <tr>
                <td><strong>Rủi ro</strong></td>
                ${locations.map(l => `<td style="color: #e74c3c;">${l.risks.join(', ')}</td>`).join('')}
            </tr>
        </tbody>
    `;
}

// Map markers - SVG version with interactive markers
function updateMapMarkers(results) {
    const svgMarkersContainer = document.getElementById('svg-markers');
    const locationsListContainer = document.getElementById('map-locations-list');
    const tooltip = document.getElementById('map-tooltip');

    if (!svgMarkersContainer) return;

    // Clear existing markers
    svgMarkersContainer.innerHTML = '';
    if (locationsListContainer) {
        locationsListContainer.innerHTML = '';
    }

    // SVG coordinates for each location (x, y in SVG viewBox 300x600)
    // Positions aligned with the S-shape Vietnam map
    const svgPositions = {
        'kcn-dinh-vu': { x: 195, y: 100 },      // Hải Phòng - Northeast coast
        'kcn-yen-phong': { x: 160, y: 82 },     // Bắc Ninh - Near Hanoi
        'kcn-tien-hai': { x: 175, y: 135 },     // Thái Bình - Red River Delta
        'kkt-nghi-son': { x: 160, y: 220 },     // Thanh Hóa - North Central
        'kkt-vung-ang': { x: 152, y: 280 },     // Hà Tĩnh - North Central Coast
        'kkt-dung-quat': { x: 165, y: 395 },    // Quảng Ngãi - South Central
        'kkt-chu-lai': { x: 160, y: 360 },      // Quảng Nam - Central
        'kcn-phu-my': { x: 168, y: 510 },       // BR-VT - Southeast
        'kcn-long-son': { x: 175, y: 525 },     // BR-VT - Southeast coast
        'kcn-hiep-phuoc': { x: 148, y: 485 },   // TPHCM - South
        'kcn-cai-mep': { x: 172, y: 518 },      // BR-VT - Deep port
        'kcn-nhon-trach': { x: 158, y: 495 },   // Đồng Nai - Near HCMC
        'kcn-my-xuan': { x: 165, y: 508 },      // BR-VT - Industrial
        'kcn-tra-noc': { x: 108, y: 550 },      // Cần Thơ - Mekong Delta
        'kcn-song-hau': { x: 95, y: 568 },      // Hậu Giang - Mekong Delta
        'kcn-binh-duong': { x: 142, y: 468 }    // Bình Dương - Near HCMC
    };

    // Sort results by score for display
    const sortedResults = [...results].sort((a, b) => b.totalScore - a.totalScore);

    sortedResults.forEach((location, index) => {
        const pos = svgPositions[location.id];
        if (!pos) return;

        // Create SVG marker group
        const marker = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        marker.setAttribute('class', `svg-marker ${location.scoreClass}`);
        marker.setAttribute('data-id', location.id);
        marker.style.cursor = 'pointer';

        // Create circle
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', pos.x);
        circle.setAttribute('cy', pos.y);
        circle.setAttribute('r', '12');

        // Create number text
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', pos.x);
        text.setAttribute('y', pos.y);
        text.textContent = index + 1;

        marker.appendChild(circle);
        marker.appendChild(text);

        // Add event listeners
        marker.addEventListener('mouseenter', (e) => {
            showMapTooltip(e, location);
            highlightListItem(location.id);
        });

        marker.addEventListener('mouseleave', () => {
            hideMapTooltip();
            unhighlightListItem();
        });

        marker.addEventListener('click', () => {
            showLocationDetail(location.id);
        });

        svgMarkersContainer.appendChild(marker);

        // Add to locations list
        if (locationsListContainer) {
            const listItem = document.createElement('div');
            listItem.className = 'map-location-item';
            listItem.setAttribute('data-id', location.id);
            listItem.innerHTML = `
                <span class="location-marker ${location.scoreClass}"></span>
                <div class="location-info">
                    <div class="location-name">${index + 1}. ${location.name}</div>
                    <div class="location-province">${location.province}</div>
                </div>
                <span class="location-score ${location.scoreClass}">${location.totalScore}</span>
            `;

            listItem.addEventListener('mouseenter', () => {
                highlightSvgMarker(location.id);
            });

            listItem.addEventListener('mouseleave', () => {
                unhighlightSvgMarker();
            });

            listItem.addEventListener('click', () => {
                showLocationDetail(location.id);
            });

            locationsListContainer.appendChild(listItem);
        }
    });
}

function showMapTooltip(event, location) {
    const tooltip = document.getElementById('map-tooltip');
    if (!tooltip) return;

    tooltip.innerHTML = `
        <div class="tooltip-title">${location.name}</div>
        <div class="tooltip-province">${location.type} - ${location.province}</div>
        <div class="tooltip-score">
            <span>Điểm tổng hợp:</span>
            <span class="tooltip-score-value ${location.scoreClass}">${location.totalScore}</span>
        </div>
    `;

    // Position tooltip
    const mapWrapper = document.getElementById('map-wrapper');
    const rect = mapWrapper.getBoundingClientRect();
    const svgRect = document.getElementById('vietnam-svg-map').getBoundingClientRect();

    // Calculate position relative to map wrapper
    let left = event.clientX - rect.left + 15;
    let top = event.clientY - rect.top - 10;

    // Keep tooltip in bounds
    if (left + 280 > rect.width) {
        left = event.clientX - rect.left - 290;
    }
    if (top + 100 > rect.height) {
        top = event.clientY - rect.top - 100;
    }

    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
    tooltip.classList.add('visible');
}

function hideMapTooltip() {
    const tooltip = document.getElementById('map-tooltip');
    if (tooltip) {
        tooltip.classList.remove('visible');
    }
}

function highlightListItem(locationId) {
    const items = document.querySelectorAll('.map-location-item');
    items.forEach(item => {
        if (item.dataset.id === locationId) {
            item.classList.add('active');
            item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });
}

function unhighlightListItem() {
    const items = document.querySelectorAll('.map-location-item');
    items.forEach(item => item.classList.remove('active'));
}

function highlightSvgMarker(locationId) {
    const markers = document.querySelectorAll('.svg-marker');
    markers.forEach(marker => {
        if (marker.dataset.id === locationId) {
            marker.style.transform = 'scale(1.4)';
            marker.style.transformOrigin = 'center';
        }
    });
}

function unhighlightSvgMarker() {
    const markers = document.querySelectorAll('.svg-marker');
    markers.forEach(marker => {
        marker.style.transform = '';
    });
}

// Close modal on outside click
document.getElementById('location-modal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});
