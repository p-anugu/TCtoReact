// Component-specific JavaScript for ThriveCart Design System

// Slider Functions
function updateSingleSlider(input) {
    const value = input.value;
    const fill = document.getElementById('price-fill');
    const display = document.getElementById('price-value');
    
    fill.style.width = value + '%';
    display.textContent = value;
}

function updateRangeSlider(input, type) {
    const startInput = input.parentElement.querySelector('input[value="20"]');
    const endInput = input.parentElement.querySelector('input[value="50"]');
    const fill = document.getElementById('date-fill');
    const display = document.getElementById('date-range');
    
    const start = parseInt(startInput.value);
    const end = parseInt(endInput.value);
    
    fill.style.left = start + '%';
    fill.style.width = (end - start) + '%';
    
    display.textContent = `Jan ${start} - Jan ${end}`;
}

// Rating Functions
document.addEventListener('DOMContentLoaded', function() {
    const rating = document.getElementById('interactive-rating');
    if (rating) {
        const stars = rating.querySelectorAll('.star');
        
        stars.forEach(star => {
            star.addEventListener('click', function() {
                const rating = this.dataset.rating;
                updateRating(rating);
            });
            
            star.addEventListener('mouseenter', function() {
                const rating = this.dataset.rating;
                highlightStars(rating);
            });
            
            star.addEventListener('mouseleave', function() {
                clearHighlight();
            });
        });
    }
});

function updateRating(rating) {
    const stars = document.querySelectorAll('#interactive-rating .star');
    const text = document.querySelector('#interactive-rating + .rating-text');
    
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('filled');
        } else {
            star.classList.remove('filled');
        }
    });
    
    text.textContent = `You rated ${rating} out of 5 stars`;
}

function highlightStars(rating) {
    const stars = document.querySelectorAll('#interactive-rating .star');
    
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('hover');
        } else {
            star.classList.remove('hover');
        }
    });
}

function clearHighlight() {
    const stars = document.querySelectorAll('#interactive-rating .star');
    stars.forEach(star => {
        star.classList.remove('hover');
    });
}

// Tag Input Functions
function handleTagInput(event) {
    if (event.key === 'Enter' || event.key === ',') {
        event.preventDefault();
        const input = event.target;
        const value = input.value.trim();
        
        if (value) {
            addTag(value);
            input.value = '';
        }
    }
}

function addTag(text) {
    const tagsList = document.getElementById('tags-list');
    const tag = document.createElement('div');
    tag.className = 'tag-chip';
    tag.innerHTML = `
        <span>${text}</span>
        <button class="tag-remove" onclick="removeTag(this)">×</button>
    `;
    tagsList.appendChild(tag);
}

function removeTag(button) {
    button.parentElement.remove();
}

// Chip Selection Functions
function toggleChip(chip) {
    const chips = chip.parentElement.querySelectorAll('.chip-option');
    
    if (chip.textContent === 'All') {
        // If "All" is clicked, deselect others and select "All"
        chips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
    } else {
        // If other chip is clicked, deselect "All" and select this one
        const allChip = chip.parentElement.querySelector('.chip-option:first-child');
        allChip.classList.remove('active');
        chip.classList.toggle('active');
        
        // If no chips are selected, select "All"
        const activeChips = chip.parentElement.querySelectorAll('.chip-option.active');
        if (activeChips.length === 0) {
            allChip.classList.add('active');
        }
    }
}

// Drag and Drop Functions
function handleFileUpload(event) {
    const files = event.target.files;
    const container = document.getElementById('uploaded-files');
    
    Array.from(files).forEach(file => {
        const fileElement = document.createElement('div');
        fileElement.className = 'uploaded-file';
        
        const icon = getFileIcon(file.name);
        const size = formatFileSize(file.size);
        
        fileElement.innerHTML = `
            <div class="file-icon">${icon}</div>
            <div class="file-info">
                <div class="file-name">${file.name}</div>
                <div class="file-size">${size}</div>
            </div>
            <button class="file-remove" onclick="removeFile(this)">×</button>
        `;
        
        container.appendChild(fileElement);
    });
    
    showToast('success', 'Files Uploaded', `${files.length} file(s) uploaded successfully`);
}

function getFileIcon(filename) {
    const ext = filename.split('.').pop().toLowerCase();
    const iconMap = {
        pdf: '📄',
        doc: '📝',
        docx: '📝',
        jpg: '🖼️',
        jpeg: '🖼️',
        png: '🖼️',
        gif: '🖼️',
        xls: '📊',
        xlsx: '📊',
        txt: '📄'
    };
    return iconMap[ext] || '📄';
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function removeFile(button) {
    button.parentElement.remove();
}

// Sortable List Functions
let draggedElement = null;

function dragStart(event) {
    draggedElement = event.target;
    event.target.classList.add('dragging');
}

function dragOver(event) {
    event.preventDefault();
    const target = event.target.closest('.sortable-item');
    if (target && target !== draggedElement) {
        const rect = target.getBoundingClientRect();
        const midpoint = rect.top + rect.height / 2;
        
        if (event.clientY < midpoint) {
            target.style.borderTop = '2px solid var(--primary-turquoise)';
            target.style.borderBottom = '';
        } else {
            target.style.borderTop = '';
            target.style.borderBottom = '2px solid var(--primary-turquoise)';
        }
    }
}

function drop(event) {
    event.preventDefault();
    const target = event.target.closest('.sortable-item');
    
    if (target && draggedElement) {
        const rect = target.getBoundingClientRect();
        const midpoint = rect.top + rect.height / 2;
        
        if (event.clientY < midpoint) {
            target.parentNode.insertBefore(draggedElement, target);
        } else {
            target.parentNode.insertBefore(draggedElement, target.nextSibling);
        }
        
        // Clear borders
        document.querySelectorAll('.sortable-item').forEach(item => {
            item.style.borderTop = '';
            item.style.borderBottom = '';
        });
    }
    
    if (draggedElement) {
        draggedElement.classList.remove('dragging');
        draggedElement = null;
    }
}

// Context Menu Functions
let contextMenuTarget = null;

window.showContextMenu = function showContextMenu(event, element) {
    event.preventDefault();
    event.stopPropagation();
    
    console.log('Context menu triggered', { event, element }); // Debug log
    
    const menu = document.getElementById('context-menu');
    
    if (!menu) {
        console.error('Context menu element not found');
        return false;
    }
    
    // Hide any existing context menu first
    hideContextMenu();
    
    // Store reference to clicked element
    contextMenuTarget = element;
    
    // Show menu first to calculate dimensions
    menu.style.display = 'block';
    menu.style.opacity = '0';
    menu.style.visibility = 'hidden'; // Allow measurement without showing
    
    // Force reflow to ensure accurate measurements
    menu.offsetHeight;
    
    // Get mouse position relative to viewport
    const mouseX = event.clientX;
    const mouseY = event.clientY;
    
    // Calculate menu dimensions
    const menuRect = menu.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Start with mouse position with small offset to avoid cursor overlap
    let x = mouseX + 5;
    let y = mouseY + 5;
    
    // Check if menu would go outside viewport on the right
    if (x + menuRect.width > viewportWidth) {
        // Position to the left of cursor instead
        x = mouseX - menuRect.width - 5;
        // If still outside, align to right edge
        if (x < 0) {
            x = viewportWidth - menuRect.width - 10;
        }
    }
    
    // Check if menu would go outside viewport on the bottom
    if (y + menuRect.height > viewportHeight) {
        // Position above cursor instead
        y = mouseY - menuRect.height - 5;
        // If still outside, align to bottom edge
        if (y < 0) {
            y = viewportHeight - menuRect.height - 10;
        }
    }
    
    // Convert viewport coordinates to page coordinates for positioning
    const scrollX = window.pageXOffset || document.documentElement.scrollLeft;
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    
    // Position menu and make visible
    menu.style.left = (x + scrollX) + 'px';
    menu.style.top = (y + scrollY) + 'px';
    menu.style.visibility = 'visible';
    menu.style.opacity = '1';
    
    console.log('Context menu positioned at:', { x: x + scrollX, y: y + scrollY }); // Debug log
    
    // Add click listener to hide menu when clicking outside
    setTimeout(() => {
        document.addEventListener('click', hideContextMenu, { once: true });
        document.addEventListener('contextmenu', hideContextMenu, { once: true });
    }, 10);
    
    return false; // Prevent default context menu
}

window.hideContextMenu = function hideContextMenu() {
    const menu = document.getElementById('context-menu');
    if (menu) {
        menu.style.display = 'none';
        menu.style.opacity = '0';
        menu.style.visibility = 'hidden';
    }
    
    // Remove event listeners
    document.removeEventListener('click', hideContextMenu);
    document.removeEventListener('contextmenu', hideContextMenu);
    
    contextMenuTarget = null;
    
    console.log('Context menu hidden'); // Debug log
}

function contextMenuAction(action) {
    if (!contextMenuTarget) {
        showToast('error', 'Error', 'No item selected');
        hideContextMenu();
        return;
    }
    
    const fileNameElement = contextMenuTarget.querySelector('.item-name');
    const fileName = fileNameElement ? fileNameElement.textContent : 'Unknown file';
    
    hideContextMenu();
    
    switch(action) {
        case 'open':
            showToast('info', 'Open', `Opening ${fileName}`);
            break;
        case 'edit':
            showToast('info', 'Edit', `Editing ${fileName}`);
            break;
        case 'download':
            showToast('success', 'Download', `Downloading ${fileName}`);
            break;
        case 'delete':
            showToast('error', 'Delete', `Deleting ${fileName}`);
            break;
        default:
            showToast('info', 'Action', `${action} on ${fileName}`);
    }
}

// Table Functions
function toggleFilterMenu() {
    const menu = document.getElementById('filter-menu');
    menu.classList.toggle('active');
}

function filterTable(filter) {
    showToast('info', 'Filter Applied', `Showing ${filter} products`);
    document.getElementById('filter-menu').classList.remove('active');
}

function sortTable(header, column) {
    const table = header.closest('table');
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    
    // Remove existing sort classes
    table.querySelectorAll('th').forEach(th => {
        th.classList.remove('sort-asc', 'sort-desc');
    });
    
    // Add sort class
    if (header.classList.contains('sort-asc')) {
        header.classList.remove('sort-asc');
        header.classList.add('sort-desc');
    } else {
        header.classList.remove('sort-desc');
        header.classList.add('sort-asc');
    }
    
    // Sort rows
    rows.sort((a, b) => {
        const aValue = a.querySelector(`td:nth-child(${getColumnIndex(column)})`).textContent;
        const bValue = b.querySelector(`td:nth-child(${getColumnIndex(column)})`).textContent;
        
        if (header.classList.contains('sort-asc')) {
            return aValue.localeCompare(bValue);
        } else {
            return bValue.localeCompare(aValue);
        }
    });
    
    // Reorder rows
    rows.forEach(row => tbody.appendChild(row));
    
    showToast('info', 'Sorted', `Table sorted by ${column}`);
}

function getColumnIndex(column) {
    const columnMap = {
        'name': 2,
        'category': 3,
        'price': 4,
        'status': 5
    };
    return columnMap[column] || 2;
}

function toggleAllRows(checkbox) {
    const rowCheckboxes = document.querySelectorAll('.row-checkbox');
    rowCheckboxes.forEach(cb => {
        cb.checked = checkbox.checked;
    });
    updateBulkActions();
}

function updateBulkActions() {
    const checkedBoxes = document.querySelectorAll('.row-checkbox:checked');
    const bulkActions = document.getElementById('bulk-actions');
    const selectedCount = document.querySelector('.selected-count');
    
    if (checkedBoxes.length > 0) {
        bulkActions.classList.add('active');
        selectedCount.textContent = `${checkedBoxes.length} item(s) selected`;
    } else {
        bulkActions.classList.remove('active');
    }
}

// Chart Data
const chartData = {
    month: {
        barChart: [
            { label: 'Jan', value: 12.5, height: '60%' },
            { label: 'Feb', value: 16.8, height: '80%' },
            { label: 'Mar', value: 9.2, height: '45%' },
            { label: 'Apr', value: 22.1, height: '95%' },
            { label: 'May', value: 14.3, height: '70%' },
            { label: 'Jun', value: 18.7, height: '85%' }
        ],
        lineChart: {
            path: "M 20 150 Q 60 120 100 100 Q 140 80 180 60 Q 220 40 260 30",
            areaPath: "M 20 150 Q 60 120 100 100 Q 140 80 180 60 Q 220 40 260 30 L 260 150 L 20 150 Z",
            points: [
                { x: 20, y: 150 }, { x: 60, y: 120 }, { x: 100, y: 100 },
                { x: 140, y: 80 }, { x: 180, y: 60 }, { x: 220, y: 40 }, { x: 260, y: 30 }
            ]
        }
    },
    quarter: {
        barChart: [
            { label: 'Q1', value: 38.5, height: '65%' },
            { label: 'Q2', value: 55.1, height: '88%' },
            { label: 'Q3', value: 42.8, height: '72%' },
            { label: 'Q4', value: 61.2, height: '98%' }
        ],
        lineChart: {
            path: "M 40 140 Q 100 110 160 85 Q 220 55 260 25",
            areaPath: "M 40 140 Q 100 110 160 85 Q 220 55 260 25 L 260 150 L 40 150 Z",
            points: [
                { x: 40, y: 140 }, { x: 100, y: 110 }, { x: 160, y: 85 }, { x: 260, y: 25 }
            ]
        }
    },
    year: {
        barChart: [
            { label: '2021', value: 145.2, height: '58%' },
            { label: '2022', value: 198.6, height: '79%' },
            { label: '2023', value: 267.3, height: '92%' },
            { label: '2024', value: 324.7, height: '100%' }
        ],
        lineChart: {
            path: "M 50 130 Q 110 105 170 75 Q 230 40 270 20",
            areaPath: "M 50 130 Q 110 105 170 75 Q 230 40 270 20 L 270 150 L 50 150 Z",
            points: [
                { x: 50, y: 130 }, { x: 110, y: 105 }, { x: 170, y: 75 }, { x: 270, y: 20 }
            ]
        }
    }
};

// Chart Functions
function switchChartPeriod(button, period) {
    // Remove active class from all buttons
    const buttons = button.parentElement.querySelectorAll('.chart-control-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    button.classList.add('active');
    
    // Update chart title based on selected period
    const chartTitle = document.getElementById('revenue-chart-title');
    if (chartTitle) {
        const titleMap = {
            'month': 'Revenue by Month',
            'quarter': 'Revenue by Quarter', 
            'year': 'Revenue by Year'
        };
        chartTitle.textContent = titleMap[period] || 'Revenue';
    }
    
    // Update chart data
    updateBarChart(period);
    updateLineChart(period);
    
    showToast('success', 'Chart Updated', `Switched to ${period} view`);
}

function updateBarChart(period) {
    const barChart = document.querySelector('.bar-chart');
    if (!barChart) {
        console.warn('Bar chart element not found');
        return;
    }
    
    const data = chartData[period].barChart;
    if (!data) {
        console.warn(`No chart data found for period: ${period}`);
        return;
    }
    
    // Clear existing bars
    barChart.innerHTML = '';
    
    // Create new bars with animation
    data.forEach((item, index) => {
        setTimeout(() => {
            const bar = document.createElement('div');
            bar.className = 'bar animated';
            bar.style.height = item.height;
            bar.style.animationDelay = `${index * 0.1}s`;
            
            const value = document.createElement('div');
            value.className = 'bar-value';
            value.textContent = period === 'year' ? `$${item.value}K` : `$${item.value}K`;
            
            const label = document.createElement('div');
            label.className = 'bar-label';
            label.textContent = item.label;
            
            bar.appendChild(value);
            bar.appendChild(label);
            barChart.appendChild(bar);
            
            // Force a reflow to ensure the bar is rendered
            bar.offsetHeight;
        }, index * 100);
    });
    
    console.log(`Bar chart updated for ${period} with ${data.length} bars`);
}

function updateLineChart(period) {
    const svg = document.getElementById('line-chart-svg');
    if (!svg) {
        console.warn('Line chart SVG element not found');
        return;
    }
    
    const data = chartData[period].lineChart;
    if (!data) {
        console.warn(`No line chart data found for period: ${period}`);
        return;
    }
    
    // Create or update chart area
    let chartArea = svg.querySelector('.chart-area');
    if (!chartArea) {
        chartArea = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        chartArea.setAttribute('class', 'chart-area');
        chartArea.setAttribute('fill', 'url(#areaGradient)');
        svg.appendChild(chartArea);
    }
    chartArea.setAttribute('d', data.areaPath);
    
    // Create or update chart line
    let chartLine = svg.querySelector('.chart-line');
    if (!chartLine) {
        chartLine = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        chartLine.setAttribute('class', 'chart-line');
        chartLine.setAttribute('stroke', 'url(#lineGradient)');
        chartLine.setAttribute('stroke-width', '3');
        chartLine.setAttribute('fill', 'none');
        chartLine.setAttribute('stroke-linecap', 'round');
        chartLine.setAttribute('stroke-linejoin', 'round');
        svg.appendChild(chartLine);
    }
    
    // Reset animation and update path
    chartLine.style.animation = 'none';
    chartLine.setAttribute('d', data.path);
    
    // Trigger reflow and restart animation
    chartLine.offsetHeight;
    chartLine.style.animation = 'drawLine 1.5s ease-out forwards';
    
    // Remove existing data points
    const existingPoints = svg.querySelectorAll('.data-point');
    existingPoints.forEach(point => point.remove());
    
    // Add new data points with animation
    data.points.forEach((point, index) => {
        setTimeout(() => {
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', point.x);
            circle.setAttribute('cy', point.y);
            circle.setAttribute('r', '4');
            circle.setAttribute('fill', 'var(--primary-turquoise)');
            circle.setAttribute('stroke', 'var(--neutral-white)');
            circle.setAttribute('stroke-width', '2');
            circle.setAttribute('class', 'data-point');
            circle.style.opacity = '0';
            circle.style.transition = 'opacity 0.3s ease';
            
            svg.appendChild(circle);
            
            // Fade in the point
            setTimeout(() => {
                circle.style.opacity = '1';
            }, 50);
        }, index * 150);
    });
    
    console.log(`Line chart updated for ${period} with ${data.points.length} data points`);
}

// Initialize charts on page load
function initializeCharts() {
    // Set default period to month view
    updateBarChart('month');
    updateLineChart('month');
    
    // Set initial chart title
    const chartTitle = document.getElementById('revenue-chart-title');
    if (chartTitle) {
        chartTitle.textContent = 'Revenue by Month';
    }
    
    // Ensure the month button is marked as active
    const chartControls = document.querySelector('.chart-controls');
    if (chartControls) {
        const buttons = chartControls.querySelectorAll('.chart-control-btn');
        buttons.forEach(btn => btn.classList.remove('active'));
        const monthButton = chartControls.querySelector('[onclick*="month"]');
        if (monthButton) {
            monthButton.classList.add('active');
        }
    }
    
    console.log('Charts initialized with month view');
}

// Make chart functions globally available
window.switchChartPeriod = switchChartPeriod;
window.updateBarChart = updateBarChart;
window.updateLineChart = updateLineChart;

// Filter Functions
function removeFilterTag(button) {
    const tag = button.parentElement;
    tag.remove();
    showToast('info', 'Filter Removed', 'Filter tag has been removed');
}

// List View Functions
function updateListSelection() {
    const checkboxes = document.querySelectorAll('.row-checkbox');
    const selectedCount = Array.from(checkboxes).filter(cb => cb.checked).length;
    const bulkActions = document.getElementById('list-bulk-actions');
    const selectedCountElement = document.getElementById('list-selected-count');
    
    // Update visual selection state for list items
    checkboxes.forEach(checkbox => {
        const listItem = checkbox.closest('.list-item');
        if (listItem) {
            if (checkbox.checked) {
                listItem.classList.add('selected');
            } else {
                listItem.classList.remove('selected');
            }
        }
    });
    
    // Update count display
    if (selectedCountElement) {
        selectedCountElement.textContent = `${selectedCount} members selected`;
    }
    
    // Show/hide bulk actions
    if (bulkActions) {
        if (selectedCount > 0) {
            bulkActions.classList.add('active');
        } else {
            bulkActions.classList.remove('active');
        }
    }
}

function bulkListAction(action) {
    const checkboxes = document.querySelectorAll('.row-checkbox:checked');
    const count = checkboxes.length;
    
    if (count === 0) {
        showToast('warning', 'No Selection', 'Please select items first');
        return;
    }
    
    showToast('success', 'Action Complete', `${action} applied to ${count} item(s)`);
    
    // Clear selection after action
    checkboxes.forEach(cb => {
        cb.checked = false;
        const listItem = cb.closest('.list-item');
        if (listItem) {
            listItem.classList.remove('selected');
        }
    });
    updateListSelection();
}

function clearListSelection() {
    const checkboxes = document.querySelectorAll('.row-checkbox');
    checkboxes.forEach(cb => {
        cb.checked = false;
        const listItem = cb.closest('.list-item');
        if (listItem) {
            listItem.classList.remove('selected');
        }
    });
    updateListSelection();
}

function editListItem(button) {
    const item = button.closest('.list-item');
    const title = item.querySelector('.list-item-title').textContent;
    showToast('info', 'Edit Mode', `Editing ${title}`);
}

function viewListItem(button) {
    const item = button.closest('.list-item');
    const title = item.querySelector('.list-item-title').textContent;
    showToast('info', 'View Details', `Viewing ${title}`);
}

// Calendar Functions
const today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();

const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

function previousMonth() {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    generateCalendar();
}

function nextMonth() {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    generateCalendar();
}

function generateCalendar() {
    const monthYearElement = document.getElementById('calendar-month-year');
    if (monthYearElement) {
        monthYearElement.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    }
    
    const calendarGrid = document.querySelector('.calendar-grid');
    if (!calendarGrid) return;
    
    // Clear existing days (keep headers)
    const headers = calendarGrid.querySelectorAll('.calendar-day-header');
    calendarGrid.innerHTML = '';
    headers.forEach(header => calendarGrid.appendChild(header));
    
    // Get first day of month and number of days
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    // Get previous month's last days
    const prevMonth = new Date(currentYear, currentMonth, 0);
    const daysInPrevMonth = prevMonth.getDate();
    
    // Add previous month's trailing days
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
        const dayNum = daysInPrevMonth - i;
        const dayElement = createCalendarDay(dayNum, true);
        calendarGrid.appendChild(dayElement);
    }
    
    // Add current month's days
    for (let day = 1; day <= daysInMonth; day++) {
        const isToday = (currentYear === today.getFullYear() && 
                        currentMonth === today.getMonth() && 
                        day === today.getDate());
        const dayElement = createCalendarDay(day, false, isToday);
        
        // Add sample events for demo
        if (day === 3) {
            addEventToDay(dayElement, 'Team Meeting');
        } else if (day === 5) {
            addEventToDay(dayElement, 'Product Launch', 'event-success');
        } else if (day === 8) {
            addEventToDay(dayElement, 'Deadline', 'event-warning');
        } else if (day === 15) {
            addEventToDay(dayElement, 'Client Call');
        }
        
        calendarGrid.appendChild(dayElement);
    }
    
    // Add next month's leading days
    const remainingCells = 42 - (startingDayOfWeek + daysInMonth);
    for (let day = 1; day <= remainingCells; day++) {
        const dayElement = createCalendarDay(day, true);
        calendarGrid.appendChild(dayElement);
    }
}

function createCalendarDay(dayNumber, isOtherMonth = false, isToday = false) {
    const dayElement = document.createElement('div');
    dayElement.className = 'calendar-day';
    if (isOtherMonth) dayElement.classList.add('other-month');
    if (isToday) dayElement.classList.add('today');
    
    dayElement.onclick = () => selectDate(dayElement);
    
    const dayNumberElement = document.createElement('div');
    dayNumberElement.className = 'calendar-day-number';
    dayNumberElement.textContent = dayNumber;
    dayElement.appendChild(dayNumberElement);
    
    return dayElement;
}

function addEventToDay(dayElement, eventText, eventClass = '') {
    const eventElement = document.createElement('div');
    eventElement.className = `calendar-event ${eventClass}`.trim();
    eventElement.textContent = eventText;
    dayElement.appendChild(eventElement);
}

function selectDate(dayElement) {
    // Remove previous selection
    const selected = document.querySelector('.calendar-day.selected');
    if (selected) {
        selected.classList.remove('selected');
    }
    
    // Add selection to clicked day
    dayElement.classList.add('selected');
    
    const dayNumber = dayElement.querySelector('.calendar-day-number').textContent;
    showToast('info', 'Date Selected', `Selected ${monthNames[currentMonth]} ${dayNumber}, ${currentYear}`);
}

// Manual context menu initialization function for testing
window.initializeContextMenus = function initializeContextMenus() {
    console.log('Manually initializing context menus...');
    
    // Disable default context menu on context items
    const contextItems = document.querySelectorAll('.context-item');
    console.log('Found context items:', contextItems.length);
    
    contextItems.forEach((item, index) => {
        console.log(`Initializing context menu for item ${index}:`, item);
        
        // Remove any existing listeners
        item.removeEventListener('contextmenu', showContextMenu);
        
        // Add new listener
        item.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Right-click detected on context item:', this);
            showContextMenu(e, this);
            return false;
        });
        
        // Also add data attribute for styling
        item.setAttribute('data-context-enabled', 'true');
    });
    
    // Hide context menu when pressing Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            hideContextMenu();
        }
    });
    
    console.log('Context menu initialization complete');
}

// Initialize context menu functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize context menus
    initializeContextMenus();
    
    // Initialize calendar
    generateCalendar();
    
    // Initialize dashboard components
    initializeDashboard();
    
    // Initialize charts
    initializeCharts();
    
    // Initialize advanced table with error handling
    try {
        initializeAdvancedTable();
    } catch (error) {
        console.error('Error initializing advanced table:', error);
        // Retry after a short delay
        setTimeout(() => {
            try {
                initializeAdvancedTable();
            } catch (retryError) {
                console.error('Failed to initialize advanced table on retry:', retryError);
            }
        }, 500);
    }
    
    // Force table layout refresh after a brief delay to ensure CSS takes effect
    setTimeout(() => {
        const table = document.getElementById('advanced-table');
        if (table) {
            // Force all table headers to use table-cell display
            const headers = table.querySelectorAll('.table-header');
            headers.forEach(header => {
                header.style.display = 'table-cell';
            });
            
            table.style.display = 'none';
            table.offsetHeight; // Force reflow
            table.style.display = '';
            
            // Re-run alignment after layout refresh
            setTimeout(() => {
                if (window.forceTableRealignment) {
                    forceTableRealignment();
                }
            }, 100);
        }
    }, 1000);
    
    // Initialize user management components
    initializeUserManagement();
    
    // Initialize documentation components
    initializeDocumentation();
    
    // Initialize responsive components
    initializeResponsiveComponents();
    
    // Initialize advanced interaction patterns
    initializeAdvancedPatterns();
    
    // Initialize utility components
    initializeUtilityComponents();
    
    // Initialize state management components
    initializeStateManagement();
});

// Dashboard Functions

// Mini Charts
function initializeMiniCharts() {
    // Initialize traffic chart
    const trafficChart = document.getElementById('traffic-chart');
    if (trafficChart) {
        drawMiniChart(trafficChart, [25, 30, 35, 40, 45, 50, 48, 52, 55, 60], '#00C8C8');
    }
    
    // Initialize sales chart
    const salesChart = document.getElementById('sales-chart');
    if (salesChart) {
        drawMiniChart(salesChart, [20, 25, 30, 28, 35, 40, 45, 50, 55, 60], '#22c55e');
    }
    
    // Initialize bounce chart
    const bounceChart = document.getElementById('bounce-chart');
    if (bounceChart) {
        drawMiniChart(bounceChart, [60, 55, 50, 52, 48, 45, 40, 42, 38, 35], '#ef4444');
    }
}

function drawMiniChart(canvas, data, color) {
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Set up chart properties
    const padding = 10;
    const chartWidth = width - (padding * 2);
    const chartHeight = height - (padding * 2);
    
    const maxValue = Math.max(...data);
    const minValue = Math.min(...data);
    const valueRange = maxValue - minValue || 1;
    
    // Draw line
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    
    data.forEach((value, index) => {
        const x = padding + (index / (data.length - 1)) * chartWidth;
        const y = padding + chartHeight - ((value - minValue) / valueRange) * chartHeight;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.stroke();
    
    // Add gradient fill
    ctx.globalAlpha = 0.1;
    ctx.fillStyle = color;
    ctx.lineTo(padding + chartWidth, padding + chartHeight);
    ctx.lineTo(padding, padding + chartHeight);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
}

// Real-time Data Updates
let realtimeInterval;

function startRealtimeUpdates() {
    realtimeInterval = setInterval(updateRealtimeData, 5000); // Update every 5 seconds
}

function stopRealtimeUpdates() {
    if (realtimeInterval) {
        clearInterval(realtimeInterval);
    }
}

function updateRealtimeData() {
    // Update active users
    const activeUsers = document.getElementById('active-users');
    if (activeUsers) {
        const currentValue = parseInt(activeUsers.textContent.replace(',', ''));
        const change = Math.floor(Math.random() * 50) - 25; // Random change between -25 and +25
        const newValue = Math.max(1000, currentValue + change);
        activeUsers.textContent = newValue.toLocaleString();
    }
    
    // Update page views
    const pageViews = document.getElementById('page-views');
    if (pageViews) {
        const currentValue = parseInt(pageViews.textContent.replace(',', ''));
        const change = Math.floor(Math.random() * 200) + 50; // Random increase between 50 and 250
        const newValue = currentValue + change;
        pageViews.textContent = newValue.toLocaleString();
    }
    
    // Update sales today
    const salesToday = document.getElementById('sales-today');
    if (salesToday) {
        const currentValue = parseFloat(salesToday.textContent.replace('$', '').replace(',', ''));
        const change = Math.floor(Math.random() * 500) + 100; // Random increase between $100 and $600
        const newValue = currentValue + change;
        salesToday.textContent = '$' + newValue.toLocaleString();
    }
    
    // Update server load
    const serverLoad = document.getElementById('server-load');
    if (serverLoad) {
        const change = Math.floor(Math.random() * 10) - 5; // Random change between -5% and +5%
        const currentValue = parseInt(serverLoad.textContent.replace('%', ''));
        const newValue = Math.max(0, Math.min(100, currentValue + change));
        serverLoad.textContent = newValue + '%';
    }
    
    // Add new activity
    addRealtimeActivity();
}

function addRealtimeActivity() {
    const activityFeed = document.getElementById('activity-feed');
    if (!activityFeed) return;
    
    const activities = [
        'New user registration from California',
        '$97 sale - ThriveCart Basic plan',
        'API endpoint /products accessed 156 times',
        'Email campaign sent to 2,847 subscribers',
        'Database maintenance completed',
        'New affiliate signup from Texas',
        '$297 sale - ThriveCart Pro plan',
        'Security scan completed successfully'
    ];
    
    const activity = activities[Math.floor(Math.random() * activities.length)];
    
    // Create new activity item
    const activityItem = document.createElement('div');
    activityItem.className = 'activity-item';
    activityItem.innerHTML = `
        <span class="activity-time">Just now</span>
        <span class="activity-text">${activity}</span>
    `;
    
    // Add to top of feed
    activityFeed.insertBefore(activityItem, activityFeed.firstChild);
    
    // Remove old items (keep only 4)
    while (activityFeed.children.length > 4) {
        activityFeed.removeChild(activityFeed.lastChild);
    }
    
    // Update time stamps
    const timeStamps = activityFeed.querySelectorAll('.activity-time');
    timeStamps.forEach((stamp, index) => {
        if (index === 0) return; // Skip the "Just now" item
        const minutes = index + 1;
        stamp.textContent = `${minutes} min ago`;
    });
}

// Notification Functions
function filterNotifications(filter) {
    const filters = document.querySelectorAll('.notification-filter');
    const notifications = document.querySelectorAll('.notification-item');
    
    // Update filter buttons
    filters.forEach(f => f.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filter notifications
    notifications.forEach(notification => {
        let show = true;
        
        switch(filter) {
            case 'unread':
                show = notification.classList.contains('unread');
                break;
            case 'important':
                show = notification.classList.contains('important');
                break;
            case 'all':
            default:
                show = true;
                break;
        }
        
        notification.style.display = show ? 'flex' : 'none';
    });
    
    showToast('info', 'Filter Applied', `Showing ${filter} notifications`);
}

function markAllAsRead() {
    const notifications = document.querySelectorAll('.notification-item.unread');
    
    notifications.forEach(notification => {
        notification.classList.remove('unread');
        notification.classList.add('read');
    });
    
    // Update unread count
    const unreadFilter = document.querySelector('.notification-filter:nth-child(2)');
    if (unreadFilter) {
        unreadFilter.textContent = 'Unread (0)';
    }
    
    showToast('success', 'All Read', 'All notifications marked as read');
}

function dismissNotification(button) {
    const notification = button.closest('.notification-item');
    if (notification) {
        notification.style.animation = 'slideOut 0.3s ease-out forwards';
        setTimeout(() => {
            notification.remove();
        }, 300);
        showToast('info', 'Dismissed', 'Notification dismissed');
    }
}

function handleNotificationAction(action, button) {
    const notification = button.closest('.notification-item');
    const title = notification.querySelector('.notification-text strong').textContent;
    
    // Mark as read
    notification.classList.remove('unread');
    notification.classList.add('read');
    
    showToast('success', 'Action Completed', `${action} action completed for: ${title}`);
}

// Initialize Dashboard
function initializeDashboard() {
    // Initialize mini charts
    initializeMiniCharts();
    
    // Start real-time updates
    startRealtimeUpdates();
    
    // Add CSS animation for slideOut
    if (!document.querySelector('#dashboard-animations')) {
        const style = document.createElement('style');
        style.id = 'dashboard-animations';
        style.textContent = `
            @keyframes slideOut {
                from { opacity: 1; transform: translateX(0); }
                to { opacity: 0; transform: translateX(100%); }
            }
        `;
        document.head.appendChild(style);
    }
}

// Advanced Table Functions

// Table data
let tableData = [
    { id: 1, name: 'John Smith', email: 'john.smith@example.com', role: 'Admin', status: 'Active', created: '2023-01-15' },
    { id: 2, name: 'Sarah Johnson', email: 'sarah.j@example.com', role: 'Editor', status: 'Active', created: '2023-02-20' },
    { id: 3, name: 'Mike Wilson', email: 'mike.w@example.com', role: 'User', status: 'Inactive', created: '2023-03-10' },
    { id: 4, name: 'Emma Davis', email: 'emma.davis@example.com', role: 'Viewer', status: 'Active', created: '2023-04-05' },
    { id: 5, name: 'Alex Chen', email: 'alex.chen@example.com', role: 'Editor', status: 'Pending', created: '2023-05-12' },
    { id: 6, name: 'Lisa Brown', email: 'lisa.brown@example.com', role: 'User', status: 'Active', created: '2023-06-18' },
    { id: 7, name: 'David Miller', email: 'david.m@example.com', role: 'Admin', status: 'Active', created: '2023-07-22' },
    { id: 8, name: 'Rachel Green', email: 'rachel.g@example.com', role: 'Viewer', status: 'Inactive', created: '2023-08-30' }
];

let selectedRows = new Set();
let columnOrder = ['select', 'id', 'name', 'email', 'role', 'status', 'created', 'actions'];
let columnWidths = {};
let pinnedColumns = { left: ['select'], right: ['actions'] };
let sortState = { column: null, direction: 'asc' };
let currentEditRow = null;

// Initialize Advanced Table
function initializeAdvancedTable() {
    // First render headers with proper structure
    renderTableHeaders();
    
    // Then render table data
    renderTable();
    
    // Force initial column width synchronization
    setTimeout(() => {
        syncColumnWidths();
        // Run debug to check alignment
        debugTableAlignment();
    }, 200);
    
    // Setup interactive features
    setupColumnResizing();
    setupColumnDragDrop();
}

// Render Table
function renderTable() {
    const tbody = document.getElementById('table-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    // Sort data if needed
    let sortedData = [...tableData];
    if (sortState.column) {
        sortedData.sort((a, b) => {
            const aVal = a[sortState.column];
            const bVal = b[sortState.column];
            const modifier = sortState.direction === 'asc' ? 1 : -1;
            return aVal < bVal ? -modifier : aVal > bVal ? modifier : 0;
        });
    }
    
    sortedData.forEach(row => {
        const tr = document.createElement('tr');
        tr.className = 'table-row';
        tr.dataset.id = row.id;
        
        if (selectedRows.has(row.id)) {
            tr.classList.add('selected');
        }
        
        columnOrder.forEach((column, columnIndex) => {
            const td = document.createElement('td');
            td.className = 'table-cell';
            td.dataset.column = column;
            td.dataset.columnIndex = columnIndex;
            
            // Add pinning classes
            if (pinnedColumns.left.includes(column)) {
                td.classList.add('pinned-left');
            } else if (pinnedColumns.right.includes(column)) {
                td.classList.add('pinned-right');
            }
            
            // Set cell content
            switch (column) {
                case 'select':
                    td.innerHTML = `<input type="checkbox" onchange="toggleRowSelection(${row.id}, this.checked)" ${selectedRows.has(row.id) ? 'checked' : ''}>`;
                    break;
                case 'status':
                    td.innerHTML = `<span class="status-badge ${row.status.toLowerCase()}">${row.status}</span>`;
                    break;
                case 'actions':
                    td.innerHTML = `
                        <div class="action-buttons">
                            <button class="action-btn primary" onclick="editRow(${row.id})">Edit</button>
                            <button class="action-btn" onclick="deleteRow(${row.id})">Delete</button>
                        </div>
                    `;
                    break;
                default:
                    td.textContent = row[column];
                    td.classList.add('editable');
                    td.onclick = () => editCell(row.id, column, td);
                    break;
            }
            
            tr.appendChild(td);
        });
        
        tbody.appendChild(tr);
    });
    
    updateSelectionUI();
    
    // Force column width synchronization immediately after rendering
    requestAnimationFrame(() => {
        syncColumnWidths();
        
        // Double-check alignment after a brief delay
        setTimeout(() => {
            debugTableAlignment();
        }, 50);
    });
}

// Synchronize column widths between headers and cells
function syncColumnWidths() {
    const table = document.getElementById('advanced-table');
    if (!table) {
        console.warn('Advanced table not found for width synchronization');
        return;
    }
    
    const headers = table.querySelectorAll('.table-header');
    const allRows = table.querySelectorAll('.table-row');
    
    if (!headers.length) {
        console.warn('No table headers found');
        return;
    }
    
    // Define column widths mapping
    const columnWidths = {
        'select': '60px',
        'id': '80px', 
        'name': '200px',
        'email': '250px',
        'role': '100px',
        'status': '100px',
        'created': '140px',
        'actions': '120px'
    };
    
    console.log(`Synchronizing ${headers.length} columns across ${allRows.length} rows`);
    
    // First, ensure table layout is reset
    table.style.tableLayout = 'auto';
    
    // Apply widths to headers
    headers.forEach((header, index) => {
        const column = header.dataset.column;
        const width = columnWidths[column];
        
        if (width && column) {
            // Clear existing styles first
            header.style.width = '';
            header.style.minWidth = '';
            header.style.maxWidth = '';
            
            // Apply new width
            header.style.width = width;
            header.style.minWidth = width;
            header.style.maxWidth = width;
            
            console.log(`Header ${index} (${column}): set to ${width}`);
        }
    });
    
    // Apply widths to all body cells
    allRows.forEach((row, rowIndex) => {
        const cells = row.querySelectorAll('.table-cell');
        cells.forEach((cell, cellIndex) => {
            const column = cell.dataset.column;
            const width = columnWidths[column];
            
            if (width && column) {
                // Clear existing styles first
                cell.style.width = '';
                cell.style.minWidth = '';
                cell.style.maxWidth = '';
                
                // Apply new width
                cell.style.width = width;
                cell.style.minWidth = width;
                cell.style.maxWidth = width;
            }
        });
    });
    
    // Force table layout to fixed and trigger reflow
    requestAnimationFrame(() => {
        table.style.tableLayout = 'fixed';
        table.offsetHeight; // Trigger reflow
        console.log('✅ Column widths synchronized successfully');
    });
}

// Debug function to show column alignment
function debugTableAlignment() {
    const table = document.getElementById('advanced-table');
    if (!table) {
        console.log('❌ Table not found');
        return;
    }
    
    const headers = table.querySelectorAll('.table-header');
    const firstRowCells = table.querySelector('.table-row')?.querySelectorAll('.table-cell');
    
    console.log('=== 🔧 Table Alignment Debug ===');
    console.log('📋 Headers:', headers.length);
    console.log('📋 Body cells:', firstRowCells?.length || 0);
    console.log('📏 Table layout:', table.style.tableLayout);
    console.log('📏 Table width:', table.offsetWidth + 'px');
    
    let allAligned = true;
    
    headers.forEach((header, index) => {
        const cell = firstRowCells?.[index];
        const headerColumn = header.dataset.column;
        const cellColumn = cell?.dataset.column;
        const headerIndex = header.dataset.columnIndex;
        const cellIndex = cell?.dataset.columnIndex;
        const headerRect = header.getBoundingClientRect();
        const cellRect = cell?.getBoundingClientRect();
        
        const columnMatch = headerColumn === cellColumn;
        const indexMatch = headerIndex === cellIndex;
        const positionMatch = cellRect ? Math.abs(headerRect.left - cellRect.left) < 2 : false;
        const isAligned = columnMatch && indexMatch && positionMatch;
        
        if (!isAligned) allAligned = false;
        
        console.log(`${isAligned ? '✅' : '❌'} Column ${index} (${headerColumn}):`, {
            headerColumn,
            cellColumn,
            headerIndex: parseInt(headerIndex),
            cellIndex: cellIndex ? parseInt(cellIndex) : 'N/A',
            columnMatch,
            indexMatch,
            positionMatch,
            headerLeft: Math.round(headerRect.left),
            cellLeft: cellRect ? Math.round(cellRect.left) : 'N/A',
            headerWidth: Math.round(headerRect.width),
            cellWidth: cellRect ? Math.round(cellRect.width) : 'N/A',
            leftDiff: cellRect ? Math.round(headerRect.left - cellRect.left) : 'N/A',
            widthDiff: cellRect ? Math.round(headerRect.width - cellRect.width) : 'N/A'
        });
    });
    
    console.log(allAligned ? '✅ All columns aligned correctly!' : '❌ Column alignment issues detected');
    return allAligned;
}

// Make debug function globally available
window.debugTableAlignment = debugTableAlignment;

// Force table realignment - useful for troubleshooting
function forceTableRealignment() {
    console.log('🔧 Forcing table realignment...');
    
    const table = document.getElementById('advanced-table');
    if (!table) {
        console.error('❌ Advanced table not found');
        return;
    }
    
    // Clear any existing inline styles that might interfere
    const headers = table.querySelectorAll('.table-header');
    const cells = table.querySelectorAll('.table-cell');
    
    [...headers, ...cells].forEach(element => {
        element.style.width = '';
        element.style.minWidth = '';
        element.style.maxWidth = '';
    });
    
    // Reset table layout
    table.style.tableLayout = 'auto';
    table.offsetHeight; // Force reflow
    
    // Re-render headers and table data
    renderTableHeaders();
    renderTable();
    
    // Apply alignment in stages
    setTimeout(() => {
        syncColumnWidths();
        
        setTimeout(() => {
            const isAligned = debugTableAlignment();
            if (isAligned) {
                showToast('success', 'Table Fixed', 'Column alignment has been corrected');
            } else {
                showToast('warning', 'Alignment Issue', 'Check console for detailed alignment info');
                
                // Try one more aggressive fix
                setTimeout(() => {
                    syncColumnWidths();
                    debugTableAlignment();
                }, 200);
            }
        }, 150);
    }, 100);
}

// Make realignment function globally available
window.forceTableRealignment = forceTableRealignment;

// Row Selection
function toggleRowSelection(id, checked) {
    if (checked) {
        selectedRows.add(id);
    } else {
        selectedRows.delete(id);
    }
    
    const row = document.querySelector(`tr[data-id="${id}"]`);
    if (row) {
        row.classList.toggle('selected', checked);
    }
    
    updateSelectionUI();
}

function toggleAllRows(checked) {
    selectedRows.clear();
    
    if (checked) {
        tableData.forEach(row => selectedRows.add(row.id));
    }
    
    const checkboxes = document.querySelectorAll('#table-body input[type="checkbox"]');
    checkboxes.forEach(cb => {
        cb.checked = checked;
        const row = cb.closest('tr');
        row.classList.toggle('selected', checked);
    });
    
    updateSelectionUI();
}

function updateSelectionUI() {
    const selectionActions = document.getElementById('selection-actions');
    const selectionCount = document.getElementById('selection-count');
    const selectAllCheckbox = document.getElementById('select-all');
    
    if (selectedRows.size > 0) {
        selectionActions.style.display = 'flex';
        selectionCount.textContent = `${selectedRows.size} selected`;
    } else {
        selectionActions.style.display = 'none';
    }
    
    // Update select all checkbox state
    if (selectAllCheckbox) {
        if (selectedRows.size === 0) {
            selectAllCheckbox.indeterminate = false;
            selectAllCheckbox.checked = false;
        } else if (selectedRows.size === tableData.length) {
            selectAllCheckbox.indeterminate = false;
            selectAllCheckbox.checked = true;
        } else {
            selectAllCheckbox.indeterminate = true;
            selectAllCheckbox.checked = false;
        }
    }
}

function clearSelection() {
    selectedRows.clear();
    const checkboxes = document.querySelectorAll('#table-body input[type="checkbox"], #select-all');
    checkboxes.forEach(cb => cb.checked = false);
    
    const rows = document.querySelectorAll('.table-row');
    rows.forEach(row => row.classList.remove('selected'));
    
    updateSelectionUI();
    showToast('info', 'Selection Cleared', 'All row selections have been cleared');
}

// Column Sorting
function sortColumn(column) {
    if (sortState.column === column) {
        sortState.direction = sortState.direction === 'asc' ? 'desc' : 'asc';
    } else {
        sortState.column = column;
        sortState.direction = 'asc';
    }
    
    // Update sort indicators using CSS classes
    const headers = document.querySelectorAll('.table-header.sortable');
    headers.forEach(header => {
        header.classList.remove('sort-asc', 'sort-desc');
    });
    
    const currentHeader = document.querySelector(`th[data-column="${column}"]`);
    if (currentHeader) {
        currentHeader.classList.add(sortState.direction === 'asc' ? 'sort-asc' : 'sort-desc');
    }
    
    renderTable();
    showToast('info', 'Column Sorted', `Sorted by ${column} ${sortState.direction === 'asc' ? 'ascending' : 'descending'}`);
}

// Column Resizing
let resizing = false;
let resizeColumn = null;
let startX = 0;
let startWidth = 0;

function setupColumnResizing() {
    document.addEventListener('mouseup', stopResize);
    document.addEventListener('mousemove', handleResize);
}

function startResize(event, column) {
    resizing = true;
    resizeColumn = column;
    startX = event.clientX;
    
    const header = document.querySelector(`th[data-column="${column}"]`);
    startWidth = header.offsetWidth;
    
    event.preventDefault();
}

function handleResize(event) {
    if (!resizing || !resizeColumn) return;
    
    const diff = event.clientX - startX;
    const newWidth = Math.max(100, startWidth + diff);
    
    const header = document.querySelector(`th[data-column="${resizeColumn}"]`);
    if (header) {
        header.style.width = newWidth + 'px';
        header.style.minWidth = newWidth + 'px';
        header.style.maxWidth = newWidth + 'px';
    }
    
    // Apply to all cells in this column
    const cells = document.querySelectorAll(`td[data-column="${resizeColumn}"]`);
    cells.forEach(cell => {
        cell.style.width = newWidth + 'px';
        cell.style.minWidth = newWidth + 'px';
        cell.style.maxWidth = newWidth + 'px';
    });
    
    columnWidths[resizeColumn] = newWidth;
}

function stopResize() {
    if (resizing) {
        resizing = false;
        resizeColumn = null;
        showToast('info', 'Column Resized', 'Column width has been adjusted');
    }
}

// Column Drag and Drop
function setupColumnDragDrop() {
    const headers = document.querySelectorAll('.table-header.draggable');
    headers.forEach(header => {
        header.draggable = true;
        header.addEventListener('dragstart', handleDragStart);
        header.addEventListener('dragover', handleDragOver);
        header.addEventListener('drop', handleDrop);
        header.addEventListener('dragend', handleDragEnd);
    });
}

function handleDragStart(event) {
    event.dataTransfer.setData('text/plain', event.target.dataset.column);
    event.target.classList.add('column-dragging');
}

function handleDragOver(event) {
    event.preventDefault();
    event.target.classList.add('column-drag-over');
}

function handleDrop(event) {
    event.preventDefault();
    const draggedColumn = event.dataTransfer.getData('text/plain');
    const targetColumn = event.target.closest('.table-header').dataset.column;
    
    if (draggedColumn !== targetColumn) {
        reorderColumns(draggedColumn, targetColumn);
    }
    
    // Clean up drag indicators
    document.querySelectorAll('.column-drag-over').forEach(el => {
        el.classList.remove('column-drag-over');
    });
}

function handleDragEnd(event) {
    event.target.classList.remove('column-dragging');
    document.querySelectorAll('.column-drag-over').forEach(el => {
        el.classList.remove('column-drag-over');
    });
}

function reorderColumns(draggedColumn, targetColumn) {
    const draggedIndex = columnOrder.indexOf(draggedColumn);
    const targetIndex = columnOrder.indexOf(targetColumn);
    
    if (draggedIndex > -1 && targetIndex > -1) {
        columnOrder.splice(draggedIndex, 1);
        columnOrder.splice(targetIndex, 0, draggedColumn);
        
        // Re-render table with new column order
        renderTableHeaders();
        renderTable();
        
        showToast('success', 'Columns Reordered', `Moved ${draggedColumn} column`);
    }
}

function renderTableHeaders() {
    const headerRow = document.querySelector('.table-header-row');
    if (!headerRow) return;
    
    // Clear existing headers
    headerRow.innerHTML = '';
    
    columnOrder.forEach((column, columnIndex) => {
        const th = document.createElement('th');
        th.className = 'table-header';
        th.dataset.column = column;
        th.dataset.columnIndex = columnIndex;
        
        // Add appropriate classes
        if (pinnedColumns.left.includes(column)) {
            th.classList.add('pinned-left');
        } else if (pinnedColumns.right.includes(column)) {
            th.classList.add('pinned-right');
        } else {
            th.classList.add('resizable', 'sortable', 'draggable');
            th.draggable = true;
        }
        
        // Force table-cell display to override any flex display from generic CSS
        th.style.display = 'table-cell';
        
        // Set header content with consistent structure
        switch (column) {
            case 'select':
                th.innerHTML = `
                    <div class="header-content">
                        <input type="checkbox" id="select-all" onchange="toggleAllRows(this.checked)">
                    </div>
                `;
                break;
            case 'actions':
                th.innerHTML = `
                    <div class="header-content">
                        <span class="header-text">Actions</span>
                    </div>
                `;
                break;
            default:
                const columnName = column.charAt(0).toUpperCase() + column.slice(1);
                const displayName = {
                    'id': 'ID',
                    'name': 'Name', 
                    'email': 'Email',
                    'role': 'Role',
                    'status': 'Status',
                    'created': 'Created Date'
                }[column] || columnName;
                
                th.innerHTML = `
                    <div class="header-content">
                        <span class="header-text">${displayName}</span>
                    </div>
                    <div class="resize-handle" onmousedown="startResize(event, '${column}')"></div>
                `;
                
                // Add click handler for sorting
                th.onclick = () => sortColumn(column);
                break;
        }
        
        headerRow.appendChild(th);
    });
    
    // Re-setup drag and drop
    setupColumnDragDrop();
    
    // Force immediate synchronization of column widths
    setTimeout(() => {
        syncColumnWidths();
    }, 0);
    
    // Re-render table body to ensure alignment
    renderTable();
}

// Column Visibility and Pinning
function toggleColumnPicker() {
    const picker = document.getElementById('column-picker');
    picker.style.display = picker.style.display === 'none' ? 'block' : 'none';
}

function pinColumn(column, position) {
    // Remove from current position
    pinnedColumns.left = pinnedColumns.left.filter(col => col !== column);
    pinnedColumns.right = pinnedColumns.right.filter(col => col !== column);
    
    // Add to new position
    if (position === 'left') {
        pinnedColumns.left.push(column);
    } else if (position === 'right') {
        pinnedColumns.right.push(column);
    }
    
    // Update UI
    const pinButtons = document.querySelectorAll(`[data-column="${column}"] .pin-btn`);
    pinButtons.forEach(btn => btn.classList.remove('active'));
    
    const activeBtn = document.querySelector(`[data-column="${column}"] .pin-btn[onclick*="${position}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
    
    // Re-render table
    renderTableHeaders();
    renderTable();
    
    showToast('info', 'Column Pinned', `${column} column pinned to ${position}`);
}

function resetColumns() {
    columnOrder = ['select', 'id', 'name', 'email', 'role', 'status', 'created', 'actions'];
    pinnedColumns = { left: ['select'], right: ['actions'] };
    columnWidths = {};
    sortState = { column: null, direction: 'asc' };
    
    renderTableHeaders();
    renderTable();
    
    showToast('info', 'Columns Reset', 'All column settings have been reset to defaults');
}

// Inline Editing
function editCell(id, column, cell) {
    if (currentEditRow && currentEditRow !== id) return;
    
    const row = tableData.find(r => r.id === id);
    if (!row) return;
    
    const originalValue = row[column];
    const input = document.createElement('input');
    input.type = 'text';
    input.value = originalValue;
    input.className = 'inline-edit-input';
    input.style.width = '100%';
    input.style.border = '1px solid var(--primary-turquoise)';
    input.style.padding = 'var(--space-1)';
    input.style.borderRadius = 'var(--radius-sm)';
    
    // Replace cell content with input
    cell.innerHTML = '';
    cell.appendChild(input);
    input.focus();
    input.select();
    
    currentEditRow = id;
    
    function saveEdit() {
        const newValue = input.value.trim();
        if (newValue !== originalValue) {
            row[column] = newValue;
            showToast('success', 'Cell Updated', `${column} updated to "${newValue}"`);
        }
        
        // Restore cell content
        cell.textContent = newValue;
        cell.classList.add('editable');
        cell.onclick = () => editCell(id, column, cell);
        currentEditRow = null;
    }
    
    function cancelEdit() {
        cell.textContent = originalValue;
        cell.classList.add('editable');
        cell.onclick = () => editCell(id, column, cell);
        currentEditRow = null;
    }
    
    input.addEventListener('blur', saveEdit);
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            saveEdit();
        } else if (e.key === 'Escape') {
            e.preventDefault();
            cancelEdit();
        }
    });
}

function editRow(id) {
    const row = tableData.find(r => r.id === id);
    if (!row) return;
    
    // Populate edit form
    document.getElementById('edit-name').value = row.name;
    document.getElementById('edit-email').value = row.email;
    document.getElementById('edit-role').value = row.role;
    document.getElementById('edit-status').value = row.status;
    
    // Show modal
    document.getElementById('inline-edit-modal').style.display = 'flex';
    currentEditRow = id;
}

function closeInlineEdit() {
    document.getElementById('inline-edit-modal').style.display = 'none';
    currentEditRow = null;
}

function saveInlineEdit() {
    if (!currentEditRow) return;
    
    const row = tableData.find(r => r.id === currentEditRow);
    if (!row) return;
    
    row.name = document.getElementById('edit-name').value;
    row.email = document.getElementById('edit-email').value;
    row.role = document.getElementById('edit-role').value;
    row.status = document.getElementById('edit-status').value;
    
    renderTable();
    closeInlineEdit();
    
    showToast('success', 'Row Updated', 'User information has been updated successfully');
}

function deleteRow(id) {
    if (confirm('Are you sure you want to delete this user?')) {
        tableData = tableData.filter(row => row.id !== id);
        selectedRows.delete(id);
        renderTable();
        showToast('success', 'Row Deleted', 'User has been deleted successfully');
    }
}

// Bulk Operations
function bulkEdit() {
    if (selectedRows.size === 0) return;
    
    showToast('info', 'Bulk Edit', `Editing ${selectedRows.size} selected rows`);
    // Here you would implement bulk edit functionality
}

function bulkExport() {
    if (selectedRows.size === 0) return;
    
    const selectedData = tableData.filter(row => selectedRows.has(row.id));
    exportData(selectedData, 'csv');
}

// Export Functionality
function exportTable(format) {
    exportData(tableData, format);
}

function exportData(data, format) {
    let content, filename, mimeType;
    
    if (format === 'csv') {
        content = convertToCSV(data);
        filename = 'table-export.csv';
        mimeType = 'text/csv';
    } else if (format === 'json') {
        content = JSON.stringify(data, null, 2);
        filename = 'table-export.json';
        mimeType = 'application/json';
    }
    
    // Create download link
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    
    URL.revokeObjectURL(url);
    showToast('success', 'Export Complete', `Data exported as ${format.toUpperCase()}`);
}

function convertToCSV(data) {
    if (data.length === 0) return '';
    
    const headers = Object.keys(data[0]);
    const csvContent = [
        headers.join(','),
        ...data.map(row => headers.map(header => {
            const value = row[header];
            return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
        }).join(','))
    ].join('\n');
    
    return csvContent;
}

// Saved Views
function loadSavedView(viewName) {
    const views = {
        'all-users': {
            filter: () => true,
            sort: { column: 'name', direction: 'asc' }
        },
        'active-users': {
            filter: row => row.status === 'Active',
            sort: { column: 'created', direction: 'desc' }
        },
        'recent-signups': {
            filter: row => new Date(row.created) > new Date('2023-06-01'),
            sort: { column: 'created', direction: 'desc' }
        }
    };
    
    const view = views[viewName];
    if (!view) return;
    
    // Apply filter (for demonstration, we'll just sort)
    sortState = view.sort;
    renderTable();
    
    showToast('info', 'View Loaded', `Loaded "${viewName}" view`);
}

function saveCurrentView() {
    document.getElementById('save-view-modal').style.display = 'flex';
}

function closeSaveViewModal() {
    document.getElementById('save-view-modal').style.display = 'none';
    document.getElementById('view-name').value = '';
    document.getElementById('view-description').value = '';
}

function confirmSaveView() {
    const name = document.getElementById('view-name').value.trim();
    if (!name) {
        showToast('error', 'Error', 'Please enter a view name');
        return;
    }
    
    // Here you would save the view configuration
    closeSaveViewModal();
    showToast('success', 'View Saved', `View "${name}" has been saved`);
}

function manageViews() {
    showToast('info', 'Manage Views', 'Opening view management interface...');
    // Here you would open a view management interface
}

// User Management Functions

// Initialize User Management
function initializeUserManagement() {
    // Set up event listeners and initialize components
    setupOrganizationSelector();
}

// Organization Selector Functions
function toggleOrgSelector() {
    const dropdown = document.getElementById('org-dropdown');
    const arrow = document.querySelector('.selector-arrow');
    
    if (dropdown.style.display === 'none') {
        dropdown.style.display = 'block';
        arrow.style.transform = 'rotate(180deg)';
        
        // Add click outside listener
        setTimeout(() => {
            document.addEventListener('click', closeOrgDropdown);
        }, 100);
    } else {
        closeOrgDropdown();
    }
}

function closeOrgDropdown() {
    const dropdown = document.getElementById('org-dropdown');
    const arrow = document.querySelector('.selector-arrow');
    
    dropdown.style.display = 'none';
    arrow.style.transform = 'rotate(0deg)';
    
    document.removeEventListener('click', closeOrgDropdown);
}

function setupOrganizationSelector() {
    // Prevent dropdown from closing when clicking inside
    const dropdown = document.getElementById('org-dropdown');
    if (dropdown) {
        dropdown.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
    
    // Add search functionality
    const searchInput = dropdown?.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            filterOrganizations(e.target.value);
        });
    }
}

function filterOrganizations(searchTerm) {
    const orgItems = document.querySelectorAll('.org-item');
    const term = searchTerm.toLowerCase();
    
    orgItems.forEach(item => {
        const orgName = item.querySelector('.org-name').textContent.toLowerCase();
        const orgRole = item.querySelector('.org-role').textContent.toLowerCase();
        
        if (orgName.includes(term) || orgRole.includes(term)) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

function switchOrganization(orgId) {
    // Simulate organization switching
    const currentOrgName = document.querySelector('.current-org .org-name');
    const currentOrgPlan = document.querySelector('.current-org .org-plan');
    const currentOrgAvatar = document.querySelector('.current-org .org-avatar img');
    
    const orgData = {
        'acme': {
            name: 'Acme Corporation',
            plan: 'Pro Plan',
            avatar: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iIzMzODBGRiIvPgo8dGV4dCB4PSIyMCIgeT0iMjYiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5BQzwvdGV4dD4KPHN2Zz4K'
        },
        'startup': {
            name: 'Startup Inc.',
            plan: 'Basic Plan',
            avatar: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iIzEwQjk4MSIvPgo8dGV4dCB4PSIyMCIgeT0iMjYiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5TVDwvdGV4dD4KPHN2Zz4K'
        }
    };
    
    const org = orgData[orgId];
    if (org && currentOrgName && currentOrgPlan && currentOrgAvatar) {
        currentOrgName.textContent = org.name;
        currentOrgPlan.textContent = org.plan;
        currentOrgAvatar.src = org.avatar;
        
        // Update active states
        const orgItems = document.querySelectorAll('.org-item');
        orgItems.forEach(item => {
            item.classList.remove('active');
            const status = item.querySelector('.org-status');
            if (status) status.remove();
        });
        
        // Close dropdown
        closeOrgDropdown();
        
        showToast('success', 'Organization Switched', `Switched to ${org.name}`);
    }
}

function createOrganization() {
    showToast('info', 'Create Organization', 'Opening organization creation form...');
    closeOrgDropdown();
}

// Team Selector Functions
function selectTeam(teamId) {
    // Remove active class from all team cards
    const teamCards = document.querySelectorAll('.team-card');
    teamCards.forEach(card => {
        card.classList.remove('active');
        const status = card.querySelector('.team-status');
        if (status) status.remove();
    });
    
    // Add active class to selected team
    const selectedCard = document.querySelector(`.team-card[onclick*="${teamId}"]`);
    if (selectedCard) {
        selectedCard.classList.add('active');
        
        // Add current status
        const teamHeader = selectedCard.querySelector('.team-header');
        const statusElement = document.createElement('div');
        statusElement.className = 'team-status active';
        statusElement.textContent = 'Current';
        teamHeader.appendChild(statusElement);
        
        // Update breadcrumb
        const breadcrumb = document.querySelector('.breadcrumb-item.current');
        const teamName = selectedCard.querySelector('.team-name').textContent;
        if (breadcrumb) {
            breadcrumb.textContent = teamName + ' Team';
        }
        
        showToast('success', 'Team Selected', `Switched to ${teamName} team`);
    }
}

// Billing Functions
function upgradePlan(planName = '') {
    if (planName) {
        showToast('success', 'Plan Upgrade', `Upgrading to ${planName} plan...`);
    } else {
        showToast('info', 'Upgrade Plan', 'Opening plan selection...');
    }
}

function contactSales() {
    showToast('info', 'Contact Sales', 'Opening sales contact form...');
}

function manageBilling() {
    showToast('info', 'Manage Billing', 'Opening billing management interface...');
}

function downloadInvoices() {
    showToast('success', 'Download Started', 'Downloading all invoices...');
}

function downloadInvoice(invoiceId) {
    showToast('success', 'Download Started', `Downloading invoice ${invoiceId}...`);
}

function retryPayment(invoiceId) {
    showToast('info', 'Payment Retry', `Retrying payment for invoice ${invoiceId}...`);
    
    // Simulate successful retry
    setTimeout(() => {
        const invoiceItem = document.querySelector(`[onclick*="${invoiceId}"]`).closest('.invoice-item');
        const statusElement = invoiceItem.querySelector('.invoice-status');
        const actionsElement = invoiceItem.querySelector('.invoice-actions');
        
        if (statusElement) {
            statusElement.className = 'invoice-status paid';
            statusElement.textContent = 'Paid';
        }
        
        if (actionsElement) {
            actionsElement.innerHTML = '<button class="btn btn-ghost btn-sm" onclick="downloadInvoice(\'inv_004\')">Download</button>';
        }
        
        showToast('success', 'Payment Successful', 'Payment has been processed successfully');
    }, 2000);
}

// Documentation & Governance Functions

// Initialize Documentation Components
function initializeDocumentation() {
    // Set up keyboard shortcuts
    setupKeyboardShortcuts();
    
    // Initialize animation examples
    initializeAnimationExamples();
    
    // Initialize focus traps for modals
    setupModalFocusTraps();
}

// Animation Examples
function playAnimation(animationType) {
    console.log('playAnimation called with:', animationType);
    
    // Map animation types to class names
    const classMap = {
        'fadeIn': 'fade-in-demo',
        'slideUp': 'slide-up-demo',
        'scale': 'scale-demo'
    };
    
    const className = classMap[animationType];
    console.log('Looking for element with class:', className);
    
    const demoElement = document.querySelector(`.${className}`);
    console.log('Found demo element:', demoElement);
    
    if (demoElement) {
        // Remove existing animation class
        demoElement.classList.remove('animate');
        
        // Force reflow
        demoElement.offsetHeight;
        
        // Add animation class
        demoElement.classList.add('animate');
        console.log('Added animate class to:', className);
        
        // Remove animation class after animation completes
        const duration = animationType === 'scale' ? 150 : animationType === 'fadeIn' ? 300 : 500;
        setTimeout(() => {
            demoElement.classList.remove('animate');
            console.log('Removed animate class from:', className);
        }, duration);
        
        showToast('info', 'Animation Demo', `${animationType} animation played`);
    } else {
        console.error('Animation element not found for type:', animationType);
        showToast('error', 'Animation Error', `Could not find element for ${animationType} animation`);
    }
}

// Initialize animation examples
function initializeAnimationExamples() {
    console.log('Initializing animation examples...');
    
    const animationDemos = document.querySelectorAll('.animation-demo');
    console.log('Found animation demos:', animationDemos.length);
    
    animationDemos.forEach((demo, index) => {
        console.log(`Animation demo ${index + 1}:`, demo);
        
        // Add event listener as backup to onclick
        const onclick = demo.getAttribute('onclick');
        if (onclick) {
            const match = onclick.match(/playAnimation\('([^']+)'\)/);
            if (match) {
                const animationType = match[1];
                console.log(`Setting up backup listener for ${animationType}`);
                
                demo.removeEventListener('click', () => playAnimation(animationType));
                demo.addEventListener('click', function(e) {
                    e.preventDefault();
                    console.log(`Animation demo clicked: ${animationType}`);
                    playAnimation(animationType);
                });
            }
        }
    });
    
    console.log('Animation examples initialization complete');
}

// Make animation functions globally available
window.playAnimation = playAnimation;
window.initializeAnimationExamples = initializeAnimationExamples;

// Keyboard Shortcuts
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(event) {
        // Handle Ctrl+/ for shortcuts help
        if (event.ctrlKey && event.key === '/') {
            event.preventDefault();
            showShortcutsModal();
            return;
        }
        
        // Handle Alt + number for section navigation
        if (event.altKey && event.key >= '1' && event.key <= '9') {
            event.preventDefault();
            const sections = [
                'brand', 'colors', 'typography', 'components', 
                'forms', 'data-display', 'dashboard', 'user-management', 
                'interactive', 'feedback', 'responsive', 'advanced', 'utility', 'state-management', 'documentation'
            ];
            const sectionIndex = parseInt(event.key) - 1;
            if (sections[sectionIndex]) {
                navigateToSection(sections[sectionIndex]);
            }
            return;
        }
        
        // Handle Ctrl+K for command palette (placeholder)
        if (event.ctrlKey && event.key === 'k') {
            event.preventDefault();
            showToast('info', 'Command Palette', 'Command palette would open here');
            return;
        }
        
        // Handle ? for help
        if (event.key === '?' && !event.ctrlKey && !event.altKey) {
            if (document.activeElement.tagName !== 'INPUT' && 
                document.activeElement.tagName !== 'TEXTAREA') {
                event.preventDefault();
                showShortcutsModal();
            }
            return;
        }
        
        // Handle Escape to close modals
        if (event.key === 'Escape') {
            closeShortcutsModal();
            closeAccessibleModal();
            return;
        }
    });
}

function navigateToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        showToast('success', 'Navigation', `Navigated to ${sectionId} section`);
    }
}

function showShortcutsModal() {
    const modal = document.getElementById('shortcuts-modal');
    if (modal) {
        modal.style.display = 'flex';
        
        // Focus the close button
        const closeBtn = modal.querySelector('.close-btn');
        if (closeBtn) {
            closeBtn.focus();
        }
        
        // Set up focus trap
        setupFocusTrap(modal);
        
        showToast('info', 'Shortcuts Help', 'Keyboard shortcuts help opened');
    }
}

function closeShortcutsModal() {
    const modal = document.getElementById('shortcuts-modal');
    if (modal && modal.style.display === 'flex') {
        modal.style.display = 'none';
        removeFocusTrap(modal);
    }
}

// Accessible Modal Demo
function openAccessibleModal() {
    const modal = document.getElementById('accessible-modal');
    if (modal) {
        modal.style.display = 'flex';
        
        // Focus the first input
        const firstInput = modal.querySelector('#demo-input');
        if (firstInput) {
            firstInput.focus();
        }
        
        // Set up focus trap
        setupFocusTrap(modal);
        
        showToast('success', 'Modal Opened', 'Accessible modal with focus trap opened');
    }
}

function closeAccessibleModal() {
    const modal = document.getElementById('accessible-modal');
    if (modal && modal.style.display === 'flex') {
        modal.style.display = 'none';
        removeFocusTrap(modal);
        
        // Return focus to the trigger button
        const triggerBtn = document.querySelector('button[onclick="openAccessibleModal()"]');
        if (triggerBtn) {
            triggerBtn.focus();
        }
        
        showToast('info', 'Modal Closed', 'Focus returned to trigger element');
    }
}

// Focus Trap Implementation
function setupModalFocusTraps() {
    // Add event listeners for modal clicks outside content
    const modals = document.querySelectorAll('.shortcuts-modal, .accessible-modal');
    modals.forEach(modal => {
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                if (modal.id === 'shortcuts-modal') {
                    closeShortcutsModal();
                } else if (modal.id === 'accessible-modal') {
                    closeAccessibleModal();
                }
            }
        });
        
        // Prevent clicks inside modal content from closing modal
        const content = modal.querySelector('.modal-content');
        if (content) {
            content.addEventListener('click', function(event) {
                event.stopPropagation();
            });
        }
    });
}

let activeFocusTraps = new Map();

function setupFocusTrap(element) {
    const focusableSelectors = [
        'button:not([disabled])',
        '[href]',
        'input:not([disabled])',
        'select:not([disabled])',
        'textarea:not([disabled])',
        '[tabindex]:not([tabindex="-1"]):not([disabled])'
    ].join(', ');
    
    const focusableElements = element.querySelectorAll(focusableSelectors);
    
    if (focusableElements.length === 0) return;
    
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];
    
    function trapFocus(event) {
        if (event.key === 'Tab') {
            if (event.shiftKey) {
                // Shift + Tab
                if (document.activeElement === firstFocusable) {
                    event.preventDefault();
                    lastFocusable.focus();
                }
            } else {
                // Tab
                if (document.activeElement === lastFocusable) {
                    event.preventDefault();
                    firstFocusable.focus();
                }
            }
        }
    }
    
    element.addEventListener('keydown', trapFocus);
    activeFocusTraps.set(element, trapFocus);
}

function removeFocusTrap(element) {
    const trapFunction = activeFocusTraps.get(element);
    if (trapFunction) {
        element.removeEventListener('keydown', trapFunction);
             activeFocusTraps.delete(element);
 }

// Responsive Patterns Functions

// Initialize Responsive Components
function initializeResponsiveComponents() {
    // Initialize mobile drawer
    initializeMobileDrawer();
    
    // Initialize responsive table
    initializeResponsiveTable();
    
    // Initialize touch sliders
    initializeTouchSliders();
    
    // Initialize swipe gestures
    initializeSwipeGestures();
    
    // Initialize mobile tabs
    initializeMobileTabs();
}

// Initialize Mobile Drawer
function initializeMobileDrawer() {
    console.log('Initializing mobile drawer...');
    
    // Verify elements exist
    const drawer = document.getElementById('mobile-drawer');
    const overlay = document.getElementById('mobile-drawer-overlay');
    const menuBtn = document.querySelector('.mobile-menu-btn');
    
    console.log('Mobile drawer elements:', { drawer, overlay, menuBtn });
    
    if (!drawer || !overlay || !menuBtn) {
        console.error('Mobile drawer elements missing:', { 
            drawer: !!drawer, 
            overlay: !!overlay, 
            menuBtn: !!menuBtn 
        });
        return;
    }
    
    // Ensure functions are globally available
    window.toggleMobileDrawer = toggleMobileDrawer;
    window.openMobileDrawer = openMobileDrawer;
    window.closeMobileDrawer = closeMobileDrawer;
    
    // Add event listeners as backup to onclick
    menuBtn.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Mobile menu button clicked');
        toggleMobileDrawer();
    });
    
    // Add event listener to overlay
    overlay.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Mobile drawer overlay clicked');
        closeMobileDrawer();
    });
    
    // Add close button listener
    const closeBtn = document.querySelector('.drawer-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Mobile drawer close button clicked');
            closeMobileDrawer();
        });
    }
    
    // Add keyboard support
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const drawer = document.getElementById('mobile-drawer');
            if (drawer && drawer.classList.contains('show')) {
                closeMobileDrawer();
            }
        }
    });
    
    console.log('Mobile drawer initialization complete');
}

// Mobile Drawer Navigation
function toggleMobileDrawer() {
    console.log('toggleMobileDrawer called');
    
    const drawer = document.getElementById('mobile-drawer');
    const overlay = document.getElementById('mobile-drawer-overlay');
    const menuBtn = document.querySelector('.mobile-menu-btn');
    
    console.log('Toggle elements:', { drawer, overlay, menuBtn });
    
    if (drawer && overlay) {
        const isOpen = drawer.classList.contains('show');
        console.log('Drawer is currently open:', isOpen);
        
        if (isOpen) {
            closeMobileDrawer();
        } else {
            openMobileDrawer();
        }
    } else {
        console.error('Mobile drawer elements not found:', { drawer, overlay, menuBtn });
        showToast('error', 'Navigation Error', 'Mobile drawer elements not found');
    }
}

function openMobileDrawer() {
    console.log('openMobileDrawer called');
    
    const drawer = document.getElementById('mobile-drawer');
    const overlay = document.getElementById('mobile-drawer-overlay');
    const menuBtn = document.querySelector('.mobile-menu-btn');
    
    console.log('Open elements:', { drawer, overlay, menuBtn });
    
    if (drawer && overlay) {
        drawer.classList.add('show');
        overlay.classList.add('show');
        menuBtn?.classList.add('active');
        
        console.log('Added show classes to drawer and overlay');
        console.log('Drawer classes:', drawer.className);
        console.log('Overlay classes:', overlay.className);
        
        // Don't disable body scroll for demo
        // document.body.style.overflow = 'hidden';
        
        showToast('info', 'Navigation', 'Mobile drawer opened');
    } else {
        console.error('Could not open mobile drawer - elements missing');
    }
}

function closeMobileDrawer() {
    console.log('closeMobileDrawer called');
    
    const drawer = document.getElementById('mobile-drawer');
    const overlay = document.getElementById('mobile-drawer-overlay');
    const menuBtn = document.querySelector('.mobile-menu-btn');
    
    console.log('Close elements:', { drawer, overlay, menuBtn });
    
    if (drawer && overlay) {
        drawer.classList.remove('show');
        overlay.classList.remove('show');
        menuBtn?.classList.remove('active');
        
        console.log('Removed show classes from drawer and overlay');
        console.log('Drawer classes:', drawer.className);
        console.log('Overlay classes:', overlay.className);
        
        // Don't modify body scroll for demo
        // document.body.style.overflow = '';
        
        showToast('info', 'Navigation', 'Mobile drawer closed');
    } else {
        console.error('Could not close mobile drawer - elements missing');
    }
}

// Make mobile drawer functions globally available for debugging
window.toggleMobileDrawer = toggleMobileDrawer;
window.openMobileDrawer = openMobileDrawer;
window.closeMobileDrawer = closeMobileDrawer;
window.initializeMobileDrawer = initializeMobileDrawer;

// Responsive Table View Switching
function switchTableView(view) {
    console.log('switchTableView called with view:', view);
    
    const container = document.getElementById('responsive-table-container');
    
    if (!container) {
        console.error('Responsive table container not found');
        showToast('error', 'Table Error', 'Table container not found');
        return;
    }
    
    console.log('Container found:', container);
    
    const desktopTable = container.querySelector('.desktop-table');
    const mobileCards = container.querySelector('.mobile-cards');
    
    console.log('Elements found:', { desktopTable, mobileCards });
    
    if (!desktopTable) {
        console.error('Desktop table not found in container');
        showToast('error', 'Table Error', 'Desktop table not found');
        return;
    }
    
    if (!mobileCards) {
        console.error('Mobile cards not found in container');
        showToast('error', 'Table Error', 'Mobile cards not found');
        return;
    }
    
    // Hide all views first
    desktopTable.style.display = 'none';
    desktopTable.style.visibility = 'hidden';
    mobileCards.classList.remove('show');
    mobileCards.style.display = 'none';
    mobileCards.style.visibility = 'hidden';
    
    console.log('Hidden all views');
    
    // Remove any existing container classes
    container.classList.remove('desktop-view', 'tablet-view', 'mobile-view');
    
    console.log('Removed existing container classes');
    
    // Show appropriate view and add corresponding class
    switch (view) {
        case 'desktop':
            desktopTable.style.display = 'block';
            desktopTable.style.visibility = 'visible';
            container.classList.add('desktop-view');
            console.log('Switched to desktop view');
            break;
        case 'tablet':
            desktopTable.style.display = 'block';
            desktopTable.style.visibility = 'visible';
            container.classList.add('tablet-view');
            console.log('Switched to tablet view');
            break;
        case 'mobile':
            mobileCards.style.display = 'flex';
            mobileCards.style.visibility = 'visible';
            mobileCards.classList.add('show');
            container.classList.add('mobile-view');
            console.log('Switched to mobile view');
            break;
        default:
            console.error('Invalid view type:', view);
            showToast('error', 'Table Error', `Invalid view type: ${view}`);
            return;
    }
    
    console.log('Final container classes:', container.className);
    console.log('Desktop table display:', desktopTable.style.display);
    console.log('Mobile cards display:', mobileCards.style.display);
    console.log('Mobile cards classes:', mobileCards.className);
    
    showToast('success', 'View Changed', `Switched to ${view} view`);
}

// Initialize responsive table to default state
function initializeResponsiveTable() {
    console.log('Initializing responsive table...');
    
    // Verify elements exist
    const container = document.getElementById('responsive-table-container');
    const desktopTable = container?.querySelector('.desktop-table');
    const mobileCards = container?.querySelector('.mobile-cards');
    const radioButtons = document.querySelectorAll('input[name="table-view"]');
    
    console.log('Initialization elements:', { 
        container, 
        desktopTable, 
        mobileCards, 
        radioButtons: radioButtons.length 
    });
    
    if (!container) {
        console.error('Cannot initialize responsive table - container not found');
        return;
    }
    
    // Setup event listeners
    setupResponsiveTableListeners();
    
    // Set default view to desktop
    switchTableView('desktop');
    
    // Ensure the desktop radio button is checked
    const desktopRadio = document.querySelector('input[name="table-view"][value="desktop"]');
    if (desktopRadio) {
        desktopRadio.checked = true;
        console.log('Set desktop radio to checked');
    }
    
    console.log('Responsive table initialization complete');
}

// Make responsive table functions globally available
window.switchTableView = switchTableView;
window.initializeResponsiveTable = initializeResponsiveTable;

// Add event listeners to radio buttons as backup to onchange attributes
function setupResponsiveTableListeners() {
    console.log('Setting up responsive table event listeners...');
    
    const radioButtons = document.querySelectorAll('input[name="table-view"]');
    
    radioButtons.forEach((radio, index) => {
        console.log(`Setting up listener for radio ${index}:`, radio.value);
        
        // Remove any existing listeners
        radio.removeEventListener('change', handleTableViewChange);
        
        // Add new listener
        radio.addEventListener('change', handleTableViewChange);
    });
    
    console.log('Responsive table event listeners setup complete');
}

function handleTableViewChange(event) {
    const view = event.target.value;
    console.log('Radio button changed to:', view);
    switchTableView(view);
}

// Touch Sliders
function initializeTouchSliders() {
    console.log('Initializing touch sliders...');
    
    const volumeSlider = document.getElementById('volume-slider');
    const brightnessSlider = document.getElementById('brightness-slider');
    const volumeValue = document.getElementById('volume-value');
    const brightnessValue = document.getElementById('brightness-value');
    
    console.log('Found slider elements:', { 
        volumeSlider, 
        brightnessSlider, 
        volumeValue, 
        brightnessValue 
    });
    
    if (volumeSlider) {
        console.log('Setting up volume slider - initial value:', volumeSlider.value);
        
        // Create progress fill for volume slider
        createSliderProgressFill(volumeSlider);
        
        // Remove any existing event listeners
        volumeSlider.removeEventListener('input', handleVolumeSliderChange);
        volumeSlider.removeEventListener('change', handleVolumeSliderChange);
        volumeSlider.removeEventListener('touchmove', handleVolumeSliderChange);
        volumeSlider.removeEventListener('touchend', handleVolumeSliderChange);
        
        // Add new event listeners for better coverage
        volumeSlider.addEventListener('input', handleVolumeSliderChange);
        volumeSlider.addEventListener('change', handleVolumeSliderChange);
        volumeSlider.addEventListener('touchmove', handleVolumeSliderChange);
        volumeSlider.addEventListener('touchend', handleVolumeSliderChange);
        
        // Initialize the progress fill and label
        updateSliderProgress(volumeSlider);
        updateVolumeLabel(volumeSlider.value);
        
        console.log('Volume slider initialized');
    } else {
        console.error('Volume slider not found');
    }
    
    if (brightnessSlider) {
        console.log('Setting up brightness slider - initial value:', brightnessSlider.value);
        
        // Create progress fill for brightness slider
        createSliderProgressFill(brightnessSlider);
        
        // Remove any existing event listeners
        brightnessSlider.removeEventListener('input', handleBrightnessSliderChange);
        brightnessSlider.removeEventListener('change', handleBrightnessSliderChange);
        brightnessSlider.removeEventListener('touchmove', handleBrightnessSliderChange);
        brightnessSlider.removeEventListener('touchend', handleBrightnessSliderChange);
        
        // Add new event listeners for better coverage
        brightnessSlider.addEventListener('input', handleBrightnessSliderChange);
        brightnessSlider.addEventListener('change', handleBrightnessSliderChange);
        brightnessSlider.addEventListener('touchmove', handleBrightnessSliderChange);
        brightnessSlider.addEventListener('touchend', handleBrightnessSliderChange);
        
        // Initialize the progress fill and label
        updateSliderProgress(brightnessSlider);
        updateBrightnessLabel(brightnessSlider.value);
        
        console.log('Brightness slider initialized');
    } else {
        console.error('Brightness slider not found');
    }
    
    console.log('Touch sliders initialization complete');
    showToast('success', 'Touch Sliders', 'Touch-optimized sliders initialized');
}

// Separate event handlers for better debugging
function handleVolumeSliderChange() {
    console.log('Volume slider changed to:', this.value);
    updateVolumeLabel(this.value);
    updateSliderProgress(this);
}

function handleBrightnessSliderChange() {
    console.log('Brightness slider changed to:', this.value);
    updateBrightnessLabel(this.value);
    updateSliderProgress(this);
}

function updateVolumeLabel(value) {
    const valueSpan = document.getElementById('volume-value');
    if (valueSpan) {
        valueSpan.textContent = value;
        console.log('Updated volume label to:', value);
    } else {
        console.error('Volume value span not found');
    }
}

function updateBrightnessLabel(value) {
    const valueSpan = document.getElementById('brightness-value');
    if (valueSpan) {
        valueSpan.textContent = value;
        console.log('Updated brightness label to:', value);
    } else {
        console.error('Brightness value span not found');
    }
}

function createSliderProgressFill(slider) {
    const sliderContainer = slider.parentElement;
    if (!sliderContainer.querySelector('.slider-progress')) {
        const progressFill = document.createElement('div');
        progressFill.className = 'slider-progress';
        sliderContainer.appendChild(progressFill);
    }
}

function updateSliderProgress(slider) {
    const progressFill = slider.parentElement.querySelector('.slider-progress');
    if (progressFill) {
        const value = parseFloat(slider.value);
        const max = parseFloat(slider.max) || 100;
        const min = parseFloat(slider.min) || 0;
        const percentage = ((value - min) / (max - min)) * 100;
        progressFill.style.width = percentage + '%';
        console.log('Updated slider progress:', { value, min, max, percentage: percentage + '%' });
    } else {
        console.error('Progress fill not found for slider:', slider.id);
    }
}

// Test function to manually update all slider values
function testSliderUpdates() {
    console.log('Testing slider updates...');
    
    const volumeSlider = document.getElementById('volume-slider');
    const brightnessSlider = document.getElementById('brightness-slider');
    
    if (volumeSlider) {
        const testValue = Math.floor(Math.random() * 100);
        volumeSlider.value = testValue;
        console.log('Set volume slider to:', testValue);
        updateVolumeLabel(testValue);
        updateSliderProgress(volumeSlider);
    }
    
    if (brightnessSlider) {
        const testValue = Math.floor(Math.random() * 100);
        brightnessSlider.value = testValue;
        console.log('Set brightness slider to:', testValue);
        updateBrightnessLabel(testValue);
        updateSliderProgress(brightnessSlider);
    }
    
    console.log('Slider test complete');
}

// Make touch slider functions globally available for testing
window.initializeTouchSliders = initializeTouchSliders;
window.updateVolumeLabel = updateVolumeLabel;
window.updateBrightnessLabel = updateBrightnessLabel;
window.updateSliderProgress = updateSliderProgress;
window.testSliderUpdates = testSliderUpdates;

// Swipe Gestures
let currentSwipeIndex = 0;
let swipeStartX = 0;
let swipeStartY = 0;
let isSwipeGesture = false;

function initializeSwipeGestures() {
    console.log('Initializing swipe gestures...');
    
    const swipeDemo = document.getElementById('swipe-demo');
    if (!swipeDemo) {
        console.error('Swipe demo element not found');
        showToast('error', 'Swipe Error', 'Swipe demo element not found');
        return;
    }
    
    console.log('Swipe demo element found:', swipeDemo);
    
    // Force swipe demo container to be visible and interactable
    swipeDemo.style.display = 'block';
    swipeDemo.style.position = 'relative';
    swipeDemo.style.height = '200px';
    swipeDemo.style.width = '100%';
    swipeDemo.style.backgroundColor = '#f0f0f0';
    swipeDemo.style.border = '2px solid #007acc';
    swipeDemo.style.borderRadius = '8px';
    swipeDemo.style.overflow = 'hidden';
    swipeDemo.style.cursor = 'grab';
    
    // Verify cards and dots exist
    const cards = document.querySelectorAll('.swipe-card');
    const dots = document.querySelectorAll('.swipe-dot');
    
    console.log('Found elements:', { cards: cards.length, dots: dots.length });
    
    if (cards.length === 0) {
        console.error('No swipe cards found');
        showToast('error', 'Swipe Error', 'No swipe cards found');
        return;
    }
    
    // Force each card to be properly styled
    cards.forEach((card, index) => {
        card.style.position = 'absolute';
        card.style.top = '0';
        card.style.left = '0';
        card.style.width = '100%';
        card.style.height = '100%';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.alignItems = 'center';
        card.style.justifyContent = 'center';
        card.style.textAlign = 'center';
        card.style.padding = '20px';
        card.style.boxSizing = 'border-box';
        card.style.color = 'white';
        card.style.fontWeight = 'bold';
        card.style.fontSize = '18px';
        card.style.transition = 'all 0.3s ease';
        card.style.cursor = 'grab';
        
        // Set different background colors for each card
        const colors = [
            'linear-gradient(135deg, #007acc 0%, #003d66 100%)', // Blue
            'linear-gradient(135deg, #ff6b35 0%, #cc3700 100%)', // Orange  
            'linear-gradient(135deg, #28a745 0%, #155724 100%)'  // Green
        ];
        card.style.background = colors[index] || colors[0];
        
        console.log(`Forced styling for card ${index}`);
    });
    
    // Reset swipe state
    currentSwipeIndex = 0;
    isSwipeGesture = false;
    
    // Force first card to be visible
    forceCardVisibility();
    
    // Remove any existing event listeners first
    swipeDemo.removeEventListener('touchstart', handleSwipeStart);
    swipeDemo.removeEventListener('touchmove', handleSwipeMove);
    swipeDemo.removeEventListener('touchend', handleSwipeEnd);
    swipeDemo.removeEventListener('mousedown', handleSwipeStart);
    swipeDemo.removeEventListener('mousemove', handleSwipeMove);
    swipeDemo.removeEventListener('mouseup', handleSwipeEnd);
    swipeDemo.removeEventListener('mouseleave', handleSwipeEnd);
    
    // Touch events
    swipeDemo.addEventListener('touchstart', handleSwipeStart, { passive: false });
    swipeDemo.addEventListener('touchmove', handleSwipeMove, { passive: false });
    swipeDemo.addEventListener('touchend', handleSwipeEnd, { passive: false });
    
    console.log('Added touch event listeners');
    
    // Mouse events for desktop testing
    swipeDemo.addEventListener('mousedown', handleSwipeStart);
    swipeDemo.addEventListener('mousemove', handleSwipeMove);
    swipeDemo.addEventListener('mouseup', handleSwipeEnd);
    swipeDemo.addEventListener('mouseleave', handleSwipeEnd);
    
    // Add simple click test
    swipeDemo.addEventListener('click', function(e) {
        console.log('Swipe demo clicked!', e);
        showToast('info', 'Swipe Test', 'Swipe demo area clicked');
    });
    
    console.log('Added mouse event listeners');
    
    // Prevent context menu on long press
    swipeDemo.addEventListener('contextmenu', (e) => e.preventDefault());
    
    // Initialize dot click handlers
    dots.forEach((dot, index) => {
        console.log(`Setting up dot ${index} click handler`);
        
        // Remove existing listeners
        dot.removeEventListener('click', () => goToSwipeCard(index));
        
        // Add new listener
        dot.addEventListener('click', function() {
            console.log(`Dot ${index} clicked`);
            goToSwipeCard(index);
        });
    });
    
    // Add simple test buttons for navigation
    addSwipeTestButtons();
    
    console.log('Swipe gestures initialization complete');
    showToast('success', 'Swipe Gestures', 'Swipe gestures initialized successfully');
}

// Add test buttons for manual swipe testing
function addSwipeTestButtons() {
    const swipeDemo = document.getElementById('swipe-demo');
    if (!swipeDemo) return;
    
    // Create button container
    const buttonContainer = document.createElement('div');
    buttonContainer.style.position = 'absolute';
    buttonContainer.style.top = '10px';
    buttonContainer.style.right = '10px';
    buttonContainer.style.zIndex = '100';
    buttonContainer.style.display = 'flex';
    buttonContainer.style.gap = '5px';
    
    // Previous button
    const prevBtn = document.createElement('button');
    prevBtn.textContent = '◀';
    prevBtn.style.padding = '5px 10px';
    prevBtn.style.backgroundColor = '#007acc';
    prevBtn.style.color = 'white';
    prevBtn.style.border = 'none';
    prevBtn.style.borderRadius = '4px';
    prevBtn.style.cursor = 'pointer';
    prevBtn.onclick = () => {
        console.log('Previous button clicked');
        const newIndex = currentSwipeIndex > 0 ? currentSwipeIndex - 1 : 2;
        goToSwipeCard(newIndex);
    };
    
    // Next button  
    const nextBtn = document.createElement('button');
    nextBtn.textContent = '▶';
    nextBtn.style.padding = '5px 10px';
    nextBtn.style.backgroundColor = '#007acc';
    nextBtn.style.color = 'white';
    nextBtn.style.border = 'none';
    nextBtn.style.borderRadius = '4px';
    nextBtn.style.cursor = 'pointer';
    nextBtn.onclick = () => {
        console.log('Next button clicked');
        const newIndex = currentSwipeIndex < 2 ? currentSwipeIndex + 1 : 0;
        goToSwipeCard(newIndex);
    };
    
    // Test button
    const testBtn = document.createElement('button');
    testBtn.textContent = 'Test';
    testBtn.style.padding = '5px 10px';
    testBtn.style.backgroundColor = '#28a745';
    testBtn.style.color = 'white';
    testBtn.style.border = 'none';
    testBtn.style.borderRadius = '4px';
    testBtn.style.cursor = 'pointer';
    testBtn.onclick = () => {
        console.log('Test button clicked');
        testSwipeDemo();
    };
    
    buttonContainer.appendChild(prevBtn);
    buttonContainer.appendChild(nextBtn);
    buttonContainer.appendChild(testBtn);
    swipeDemo.appendChild(buttonContainer);
    
    console.log('Added test buttons to swipe demo');
}

function handleSwipeStart(event) {
    console.log('Swipe start detected:', event.type);
    
    const clientX = event.touches ? event.touches[0].clientX : event.clientX;
    const clientY = event.touches ? event.touches[0].clientY : event.clientY;
    
    swipeStartX = clientX;
    swipeStartY = clientY;
    isSwipeGesture = true;
    
    console.log('Swipe start position:', { x: swipeStartX, y: swipeStartY });
    
    // Add visual feedback for grab
    const swipeDemo = document.getElementById('swipe-demo');
    if (swipeDemo) {
        swipeDemo.style.cursor = 'grabbing';
    }
    
    event.preventDefault();
}

function handleSwipeMove(event) {
    if (!isSwipeGesture) return;
    
    const clientX = event.touches ? event.touches[0].clientX : event.clientX;
    const clientY = event.touches ? event.touches[0].clientY : event.clientY;
    
    const deltaX = clientX - swipeStartX;
    const deltaY = clientY - swipeStartY;
    
    // Log movement for debugging (throttled)
    if (Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5) {
        console.log('Swipe movement:', { deltaX, deltaY, type: event.type });
    }
    
    // If vertical movement is greater than horizontal, cancel swipe
    if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 20) {
        console.log('Cancelling swipe - vertical movement detected');
        isSwipeGesture = false;
        resetSwipeVisualFeedback();
        return;
    }
    
    // Enhanced visual feedback during swipe
    const activeCard = document.querySelector('.swipe-card.active');
    if (activeCard && Math.abs(deltaX) > 10) {
        const cards = document.querySelectorAll('.swipe-card');
        const swipeProgress = Math.min(Math.abs(deltaX) / 100, 1); // Progress from 0 to 1
        
        // Move active card
        const transform = `translateX(${deltaX * 0.3}px)`;
        activeCard.style.transform = transform;
        activeCard.style.transition = 'none';
        activeCard.style.opacity = 1 - (swipeProgress * 0.3); // Slightly fade out
        
        console.log('Applied visual feedback:', transform, 'progress:', swipeProgress);
        
        // Show next/prev card preview
        const targetIndex = deltaX < 0 ? currentSwipeIndex + 1 : currentSwipeIndex - 1;
        
        // Handle circular navigation
        let nextIndex = targetIndex;
        if (nextIndex < 0) nextIndex = cards.length - 1;
        if (nextIndex >= cards.length) nextIndex = 0;
        
        const nextCard = cards[nextIndex];
        if (nextCard) {
            nextCard.style.transition = 'none';
            nextCard.style.zIndex = '1';
            nextCard.style.opacity = swipeProgress * 0.7; // Fade in preview
            
            if (deltaX < 0) {
                // Swiping left - next card comes from right
                nextCard.style.transform = `translateX(${100 - (swipeProgress * 50)}px)`;
            } else {
                // Swiping right - prev card comes from left  
                nextCard.style.transform = `translateX(${-100 + (swipeProgress * 50)}px)`;
            }
            
            console.log(`Preview card ${nextIndex} shown with opacity ${swipeProgress * 0.7}`);
        }
    }
    
    event.preventDefault();
}

function handleSwipeEnd(event) {
    console.log('Swipe end detected:', event.type);
    
    if (!isSwipeGesture) {
        console.log('No active swipe gesture');
        resetSwipeVisualFeedback();
        return;
    }
    
    const clientX = event.changedTouches ? event.changedTouches[0].clientX : event.clientX;
    const deltaX = clientX - swipeStartX;
    const threshold = 50; // Minimum swipe distance
    
    console.log('Swipe end - deltaX:', deltaX, 'threshold:', threshold);
    
    // Reset visual feedback
    resetSwipeVisualFeedback();
    
    if (Math.abs(deltaX) > threshold) {
        if (deltaX > 0) {
            // Swipe right - go to previous card
            console.log('Swipe right detected - going to previous card');
            goToSwipeCard(currentSwipeIndex - 1);
        } else {
            // Swipe left - go to next card
            console.log('Swipe left detected - going to next card');
            goToSwipeCard(currentSwipeIndex + 1);
        }
    } else {
        // If swipe wasn't strong enough, snap back to current position
        console.log('Swipe too weak - snapping back');
        updateSwipeCards();
    }
    
    isSwipeGesture = false;
}

function resetSwipeVisualFeedback() {
    console.log('Resetting swipe visual feedback');
    
    const swipeDemo = document.getElementById('swipe-demo');
    if (swipeDemo) {
        swipeDemo.style.cursor = 'grab';
    }
    
    // Reset all cards to clean state
    const cards = document.querySelectorAll('.swipe-card');
    cards.forEach((card, index) => {
        card.style.transition = '';
        card.style.transform = '';
        card.style.opacity = '';
        card.style.zIndex = '';
    });
    
    // Reapply proper card states
    updateSwipeCards();
}

function goToSwipeCard(index) {
    const cards = document.querySelectorAll('.swipe-card');
    
    if (cards.length === 0) {
        console.error('No swipe cards found');
        return;
    }
    
    // Ensure index is within bounds
    if (index < 0) index = cards.length - 1;
    if (index >= cards.length) index = 0;
    
    currentSwipeIndex = index;
    updateSwipeCards();
    
    showToast('info', 'Swipe Navigation', `Card ${index + 1} of ${cards.length}`);
}

// Force card visibility with direct inline styles
function forceCardVisibility() {
    console.log('Forcing card visibility...');
    
    const cards = document.querySelectorAll('.swipe-card');
    
    cards.forEach((card, index) => {
        if (index === currentSwipeIndex) {
            // Active card - fully visible
            card.style.opacity = '1';
            card.style.transform = 'translateX(0)';
            card.style.zIndex = '10';
            card.style.visibility = 'visible';
            card.style.display = 'flex';
            console.log(`Card ${index} made active`);
        } else {
            // Hidden cards
            card.style.opacity = '0';
            card.style.transform = 'translateX(100%)';
            card.style.zIndex = '1';
            card.style.visibility = 'hidden';
            card.style.display = 'flex';
            console.log(`Card ${index} hidden`);
        }
    });
    
    // Update dots
    const dots = document.querySelectorAll('.swipe-dot');
    dots.forEach((dot, index) => {
        if (index === currentSwipeIndex) {
            dot.classList.add('active');
            dot.style.backgroundColor = '#007acc';
        } else {
            dot.classList.remove('active');
            dot.style.backgroundColor = '#ccc';
        }
    });
    
    console.log(`Forced visibility complete - active card: ${currentSwipeIndex}`);
}

function updateSwipeCards() {
    console.log('Updating swipe cards - current index:', currentSwipeIndex);
    
    const cards = document.querySelectorAll('.swipe-card');
    const dots = document.querySelectorAll('.swipe-dot');
    
    console.log('Found elements for update:', { cards: cards.length, dots: dots.length });
    
    if (cards.length === 0) {
        console.error('No cards found for update');
        return;
    }
    
    // Use the forced visibility approach
    forceCardVisibility();
    
    // Update dots with ARIA attributes
    dots.forEach((dot, i) => {
        const isActive = i === currentSwipeIndex;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-selected', isActive.toString());
        console.log(`Dot ${i} active state:`, isActive);
    });
    
    console.log('Swipe cards update complete');
}

// Test function for manual swipe testing
function testSwipeDemo() {
    console.log('Testing swipe demo...');
    
    const swipeDemo = document.getElementById('swipe-demo');
    if (!swipeDemo) {
        console.error('Swipe demo not found for testing');
        return;
    }
    
    const cards = document.querySelectorAll('.swipe-card');
    console.log(`Found ${cards.length} cards`);
    
    cards.forEach((card, index) => {
        console.log(`Card ${index}:`, {
            classes: card.className,
            display: window.getComputedStyle(card).display,
            opacity: window.getComputedStyle(card).opacity,
            transform: window.getComputedStyle(card).transform,
            zIndex: window.getComputedStyle(card).zIndex
        });
    });
    
    console.log('Current swipe index:', currentSwipeIndex);
    
    // Test basic interaction first
    console.log('Testing basic click interaction...');
    const rect = swipeDemo.getBoundingClientRect();
    const clickEvent = new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
        clientX: rect.left + rect.width / 2,
        clientY: rect.top + rect.height / 2
    });
    swipeDemo.dispatchEvent(clickEvent);
    
    // Test programmatic swipe simulation
    setTimeout(() => {
        console.log('Testing simulated swipe left...');
        simulateSwipe(swipeDemo, 'left');
    }, 1000);
    
    // Test navigation
    setTimeout(() => {
        console.log('Testing navigation to card 2...');
        goToSwipeCard(1);
    }, 2000);
    
    setTimeout(() => {
        console.log('Testing navigation to card 3...');
        goToSwipeCard(2);
    }, 3000);
    
    setTimeout(() => {
        console.log('Testing navigation back to card 1...');
        goToSwipeCard(0);
    }, 4000);
}

// Function to simulate swipe gestures for testing
function simulateSwipe(element, direction) {
    console.log(`Simulating ${direction} swipe on element:`, element);
    
    const rect = element.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;
    const endX = direction === 'left' ? startX - 100 : startX + 100;
    
    // Simulate mousedown
    const mousedown = new MouseEvent('mousedown', {
        bubbles: true,
        cancelable: true,
        clientX: startX,
        clientY: startY
    });
    element.dispatchEvent(mousedown);
    
    // Simulate mousemove
    setTimeout(() => {
        const mousemove = new MouseEvent('mousemove', {
            bubbles: true,
            cancelable: true,
            clientX: endX,
            clientY: startY
        });
        element.dispatchEvent(mousemove);
        
        // Simulate mouseup
        setTimeout(() => {
            const mouseup = new MouseEvent('mouseup', {
                bubbles: true,
                cancelable: true,
                clientX: endX,
                clientY: startY
            });
            element.dispatchEvent(mouseup);
        }, 100);
    }, 100);
}

// Make swipe functions globally available for testing
window.goToSwipeCard = goToSwipeCard;
window.updateSwipeCards = updateSwipeCards;
window.initializeSwipeGestures = initializeSwipeGestures;
window.testSwipeDemo = testSwipeDemo;
window.resetSwipeVisualFeedback = resetSwipeVisualFeedback;
window.simulateSwipe = simulateSwipe;
window.forceCardVisibility = forceCardVisibility;
window.addSwipeTestButtons = addSwipeTestButtons;

// Add immediate visibility check
window.checkSwipeCards = function() {
    const cards = document.querySelectorAll('.swipe-card');
    const demo = document.getElementById('swipe-demo');
    
    console.log('=== SWIPE DEMO STATUS ===');
    console.log('Demo element:', demo);
    console.log('Demo visibility:', demo ? window.getComputedStyle(demo).visibility : 'N/A');
    console.log('Demo display:', demo ? window.getComputedStyle(demo).display : 'N/A');
    console.log('Cards found:', cards.length);
    console.log('Current index:', currentSwipeIndex);
    
    cards.forEach((card, i) => {
        const styles = window.getComputedStyle(card);
        console.log(`Card ${i}:`, {
            opacity: styles.opacity,
            transform: styles.transform,
            visibility: styles.visibility,
            display: styles.display,
            zIndex: styles.zIndex
        });
    });
    
    return { demo, cards: cards.length, currentIndex: currentSwipeIndex };
};

// Keyboard navigation for swipe cards
function handleSwipeKeyboard(event) {
    if (event.target.closest('.swipe-demo')) {
        switch (event.key) {
            case 'ArrowLeft':
                event.preventDefault();
                goToSwipeCard(currentSwipeIndex - 1);
                break;
            case 'ArrowRight':
                event.preventDefault();
                goToSwipeCard(currentSwipeIndex + 1);
                break;
            case ' ': // Spacebar
                event.preventDefault();
                goToSwipeCard(currentSwipeIndex + 1);
                break;
        }
    }
}

// Add keyboard event listener
document.addEventListener('keydown', handleSwipeKeyboard);

// Mobile Tab Navigation
function initializeMobileTabs() {
    // Set initial active tab
    const defaultTab = 'overview';
    switchMobileTab(defaultTab);
}

function switchMobileTab(tabName) {
    // Update tab buttons
    const tabs = document.querySelectorAll('.mobile-tab');
    tabs.forEach(tab => {
        const isActive = tab.dataset.tab === tabName;
        tab.classList.toggle('active', isActive);
    });
    
    // Update tab content
    const panes = document.querySelectorAll('.tab-pane');
    panes.forEach(pane => {
        const isActive = pane.id === `tab-${tabName}`;
        pane.classList.toggle('active', isActive);
    });
    
    showToast('info', 'Tab Navigation', `Switched to ${tabName} tab`);
}

// Mobile Action Sheet
function showMobileActionSheet() {
    console.log('showMobileActionSheet called');
    
    const actionSheet = document.getElementById('mobile-action-sheet');
    console.log('Action sheet element:', actionSheet);
    
    if (actionSheet) {
        actionSheet.style.display = 'flex';
        console.log('Set action sheet display to flex');
        
        // Animate in
        setTimeout(() => {
            actionSheet.classList.add('show');
            console.log('Added show class to action sheet');
        }, 10);
        
        // Disable body scroll for demo (commented out for better demo experience)
        // document.body.style.overflow = 'hidden';
        
        showToast('info', 'Action Sheet', 'Mobile action sheet opened');
    } else {
        console.error('Mobile action sheet element not found');
        showToast('error', 'Action Sheet Error', 'Action sheet element not found');
    }
}

function hideMobileActionSheet() {
    console.log('hideMobileActionSheet called');
    
    const actionSheet = document.getElementById('mobile-action-sheet');
    console.log('Action sheet element for hiding:', actionSheet);
    
    if (actionSheet) {
        actionSheet.classList.remove('show');
        console.log('Removed show class from action sheet');
        
        // Hide after animation
        setTimeout(() => {
            actionSheet.style.display = 'none';
            console.log('Set action sheet display to none');
        }, 300);
        
        // Re-enable body scroll (commented out for better demo experience)
        // document.body.style.overflow = '';
        
        showToast('info', 'Action Sheet', 'Mobile action sheet closed');
    } else {
        console.error('Mobile action sheet element not found for hiding');
    }
}

function actionSheetAction(action) {
    console.log('actionSheetAction called with:', action);
    
    hideMobileActionSheet();
    
    const actionMessages = {
        'edit': 'Edit action selected',
        'share': 'Share action selected',
        'duplicate': 'Duplicate action selected',
        'delete': 'Delete action selected'
    };
    
    const message = actionMessages[action] || `${action} action selected`;
    console.log('Action message:', message);
    showToast('success', 'Action Selected', message);
}

// Initialize mobile action sheet
function initializeMobileActionSheet() {
    console.log('Initializing mobile action sheet...');
    
    const actionSheet = document.getElementById('mobile-action-sheet');
    const showButton = document.querySelector('button[onclick="showMobileActionSheet()"]');
    
    console.log('Found elements:', { actionSheet, showButton });
    
    if (!actionSheet) {
        console.error('Mobile action sheet element not found');
        return;
    }
    
    if (showButton) {
        console.log('Setting up show button event listener');
        
        // Remove existing onclick and add event listener as backup
        showButton.removeEventListener('click', showMobileActionSheet);
        showButton.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Show button clicked via event listener');
            showMobileActionSheet();
        });
    }
    
    // Setup backdrop click handler
    const backdrop = document.querySelector('.action-sheet-backdrop');
    if (backdrop) {
        backdrop.removeEventListener('click', hideMobileActionSheet);
        backdrop.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Backdrop clicked');
            hideMobileActionSheet();
        });
    }
    
    // Setup close button handler
    const closeButton = document.querySelector('.action-sheet-close');
    if (closeButton) {
        closeButton.removeEventListener('click', hideMobileActionSheet);
        closeButton.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Close button clicked');
            hideMobileActionSheet();
        });
    }
    
    // Setup cancel button handler
    const cancelButton = document.querySelector('.action-sheet-cancel');
    if (cancelButton) {
        cancelButton.removeEventListener('click', hideMobileActionSheet);
        cancelButton.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Cancel button clicked');
            hideMobileActionSheet();
        });
    }
    
    // Setup action button handlers
    const actionButtons = document.querySelectorAll('.action-sheet-btn');
    actionButtons.forEach((button, index) => {
        console.log(`Setting up action button ${index}`);
        const action = button.getAttribute('onclick')?.match(/actionSheetAction\('([^']+)'\)/)?.[1];
        if (action) {
            button.removeEventListener('click', () => actionSheetAction(action));
            button.addEventListener('click', function(e) {
                e.preventDefault();
                console.log(`Action button clicked: ${action}`);
                actionSheetAction(action);
            });
        }
    });
    
    console.log('Mobile action sheet initialization complete');
}

// Make mobile action sheet functions globally available
window.showMobileActionSheet = showMobileActionSheet;
window.hideMobileActionSheet = hideMobileActionSheet;
window.actionSheetAction = actionSheetAction;
window.initializeMobileActionSheet = initializeMobileActionSheet;

// Advanced Interaction Patterns Functions

// Initialize Advanced Patterns
function initializeAdvancedPatterns() {
    // Initialize mobile action sheet
    initializeMobileActionSheet();
    
    // Initialize command palette
    initializeCommandPalette();
    
    // Initialize infinite scroll
    initializeInfiniteScroll();
    
    // Initialize virtual scrolling
    initializeVirtualScrolling();
    
    // Initialize progressive disclosure
    initializeProgressiveDisclosure();
}

// Command Palette Functions
let commandPaletteData = [];
let currentCommandHighlight = -1;
let filteredCommands = [];

function initializeCommandPalette() {
    // Global keyboard shortcut
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            openCommandPalette();
        }
    });
    
    // Initialize command data
    commandPaletteData = [
        // Quick Actions
        { category: 'actions', command: 'new-product', name: 'Create New Product', description: 'Add a new product to your catalog', shortcut: 'Ctrl+N', icon: '➕' },
        { category: 'actions', command: 'view-orders', name: 'View Recent Orders', description: 'See latest customer orders', shortcut: 'Ctrl+O', icon: '📦' },
        { category: 'actions', command: 'analytics', name: 'Open Analytics', description: 'View performance metrics', shortcut: 'Ctrl+A', icon: '📊' },
        
        // Navigation
        { category: 'navigation', command: 'go-dashboard', name: 'Go to Dashboard', description: 'Navigate to main dashboard', icon: '🏠' },
        { category: 'navigation', command: 'go-products', name: 'Go to Products', description: 'Manage your product catalog', icon: '🛒' },
        { category: 'navigation', command: 'go-customers', name: 'Go to Customers', description: 'View customer database', icon: '👥' },
        { category: 'navigation', command: 'go-settings', name: 'Go to Settings', description: 'Configure your account', icon: '⚙️' },
        
        // Recent
        { category: 'recent', command: 'recent-1', name: 'Premium Course Bundle', description: 'Last edited 2 hours ago', icon: '📄' },
        { category: 'recent', command: 'recent-2', name: 'Q4 Sales Report', description: 'Last viewed yesterday', icon: '📊' }
    ];
}

function openCommandPalette() {
    const overlay = document.getElementById('command-palette-overlay');
    const input = document.getElementById('command-search-input');
    
    if (overlay) {
        overlay.style.display = 'flex';
        overlay.classList.add('show');
        
        if (input) {
            setTimeout(() => {
                input.focus();
                input.value = '';
                searchCommands('');
            }, 100);
        }
        
        // Set up event listeners
        setupCommandPaletteListeners();
        
        showToast('info', 'Command Palette', 'Use arrow keys to navigate, Enter to execute');
    }
}

function closeCommandPalette() {
    const overlay = document.getElementById('command-palette-overlay');
    
    if (overlay) {
        overlay.classList.remove('show');
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 200);
        
        currentCommandHighlight = -1;
    }
}

function setupCommandPaletteListeners() {
    const input = document.getElementById('command-search-input');
    const overlay = document.getElementById('command-palette-overlay');
    
    if (input) {
        input.oninput = (e) => searchCommands(e.target.value);
        input.onkeydown = (e) => handleCommandNavigation(e);
    }
    
    if (overlay) {
        overlay.onclick = (e) => {
            if (e.target === overlay) {
                closeCommandPalette();
            }
        };
    }
    
    // Global escape key
    const escapeHandler = (e) => {
        if (e.key === 'Escape') {
            closeCommandPalette();
            document.removeEventListener('keydown', escapeHandler);
        }
    };
    document.addEventListener('keydown', escapeHandler);
}

function searchCommands(query) {
    const categories = document.querySelectorAll('.command-category');
    const emptyState = document.getElementById('command-empty-state');
    
    if (!query.trim()) {
        // Show all commands
        categories.forEach(cat => cat.style.display = 'block');
        emptyState.style.display = 'none';
        filteredCommands = [...commandPaletteData];
    } else {
        // Filter commands
        const lowerQuery = query.toLowerCase();
        filteredCommands = commandPaletteData.filter(cmd => 
            cmd.name.toLowerCase().includes(lowerQuery) ||
            cmd.description.toLowerCase().includes(lowerQuery)
        );
        
        if (filteredCommands.length === 0) {
            categories.forEach(cat => cat.style.display = 'none');
            emptyState.style.display = 'block';
        } else {
            emptyState.style.display = 'none';
            
            categories.forEach(cat => {
                const categoryName = cat.dataset.category;
                const hasMatches = filteredCommands.some(cmd => cmd.category === categoryName);
                cat.style.display = hasMatches ? 'block' : 'none';
                
                // Hide/show individual items
                const items = cat.querySelectorAll('.command-item');
                items.forEach(item => {
                    const command = item.dataset.command;
                    const hasMatch = filteredCommands.some(cmd => cmd.command === command);
                    item.style.display = hasMatch ? 'flex' : 'none';
                });
            });
        }
    }
    
    currentCommandHighlight = -1;
    updateCommandHighlight();
}

function handleCommandNavigation(e) {
    const visibleItems = document.querySelectorAll('.command-item[style*="flex"], .command-item:not([style*="none"])');
    
    switch (e.key) {
        case 'ArrowDown':
            e.preventDefault();
            currentCommandHighlight = Math.min(currentCommandHighlight + 1, visibleItems.length - 1);
            updateCommandHighlight();
            break;
        case 'ArrowUp':
            e.preventDefault();
            currentCommandHighlight = Math.max(currentCommandHighlight - 1, -1);
            updateCommandHighlight();
            break;
        case 'Enter':
            e.preventDefault();
            if (currentCommandHighlight >= 0 && visibleItems[currentCommandHighlight]) {
                const command = visibleItems[currentCommandHighlight].dataset.command;
                executeCommand(command);
            }
            break;
    }
}

function updateCommandHighlight() {
    const items = document.querySelectorAll('.command-item');
    const visibleItems = document.querySelectorAll('.command-item[style*="flex"], .command-item:not([style*="none"])');
    
    items.forEach(item => item.classList.remove('highlighted'));
    
    if (currentCommandHighlight >= 0 && visibleItems[currentCommandHighlight]) {
        visibleItems[currentCommandHighlight].classList.add('highlighted');
        visibleItems[currentCommandHighlight].scrollIntoView({ block: 'nearest' });
    }
}

function executeCommand(command) {
    closeCommandPalette();
    
    const commandData = commandPaletteData.find(cmd => cmd.command === command);
    const commandName = commandData ? commandData.name : command;
    
    showToast('success', 'Command Executed', `${commandName} executed successfully`);
}

// Infinite Scroll Functions
let infiniteScrollData = [];
let currentPage = 1;
let isLoading = false;
let hasMoreData = true;
const itemsPerPage = 20;
const totalItems = 1000;

function initializeInfiniteScroll() {
    console.log('Initializing infinite scroll...');
    
    const container = document.getElementById('infinite-scroll-container');
    const list = document.getElementById('infinite-scroll-list');
    
    console.log('Found elements:', { container, list });
    
    if (!container || !list) {
        console.error('Infinite scroll elements not found');
        return;
    }
    
    generateInitialData();
    renderInfiniteScrollItems();
    setupInfiniteScrollListener();
    
    console.log('Infinite scroll initialization complete');
}

function generateInitialData() {
    console.log('Generating initial data...');
    
    infiniteScrollData = [];
    for (let i = 1; i <= itemsPerPage; i++) {
        infiniteScrollData.push(createInfiniteScrollItem(i));
    }
    currentPage = 1;
    hasMoreData = infiniteScrollData.length < totalItems;
    
    console.log(`Generated ${infiniteScrollData.length} initial items`);
    updateInfiniteScrollStats();
}

function createInfiniteScrollItem(index) {
    const names = ['Alice Johnson', 'Bob Smith', 'Carol Davis', 'David Wilson', 'Emma Brown', 'Frank Miller', 'Grace Lee', 'Henry Taylor'];
    const companies = ['TechCorp', 'DesignStudio', 'StartupInc', 'ConsultingCo', 'SolutionsPro', 'InnovateLab'];
    const activities = ['Updated profile', 'Created project', 'Sent message', 'Shared document', 'Left comment', 'Joined team'];
    
    return {
        id: index,
        name: names[Math.floor(Math.random() * names.length)],
        company: companies[Math.floor(Math.random() * companies.length)],
        activity: activities[Math.floor(Math.random() * activities.length)],
        time: `${Math.floor(Math.random() * 24)}h ago`,
        avatar: names[Math.floor(Math.random() * names.length)].charAt(0)
    };
}

function renderInfiniteScrollItems() {
    console.log('Rendering infinite scroll items...');
    
    const container = document.getElementById('infinite-scroll-list');
    if (!container) {
        console.error('Infinite scroll list container not found');
        return;
    }
    
    console.log(`Rendering ${infiniteScrollData.length} items`);
    container.innerHTML = '';
    
    infiniteScrollData.forEach((item, index) => {
        const itemEl = document.createElement('div');
        itemEl.className = 'infinite-scroll-item';
        itemEl.innerHTML = `
            <div class="item-avatar">${item.avatar}</div>
            <div class="item-content">
                <div class="item-title">${item.name}</div>
                <div class="item-subtitle">${item.company} • ${item.activity}</div>
            </div>
            <div class="item-meta">${item.time}</div>
        `;
        container.appendChild(itemEl);
        
        if (index < 5) {
            console.log(`Rendered item ${index + 1}:`, item);
        }
    });
    
    console.log('Infinite scroll items rendered successfully');
}

function setupInfiniteScrollListener() {
    console.log('Setting up infinite scroll listener...');
    
    const container = document.getElementById('infinite-scroll-container');
    if (!container) {
        console.error('Infinite scroll container not found for listener');
        return;
    }
    
    container.addEventListener('scroll', () => {
        if (isLoading || !hasMoreData) return;
        
        const { scrollTop, scrollHeight, clientHeight } = container;
        const threshold = 100; // Load when 100px from bottom
        
        // Uncomment for detailed scroll debugging
        // console.log('Scroll event:', { scrollTop, scrollHeight, clientHeight, threshold });
        
        if (scrollTop + clientHeight >= scrollHeight - threshold) {
            console.log('Threshold reached, loading more items...');
            loadMoreInfiniteItems();
        }
    });
    
    console.log('Infinite scroll listener setup complete');
}

function loadMoreInfiniteItems() {
    console.log('loadMoreInfiniteItems called');
    
    if (isLoading || !hasMoreData) {
        console.log('Skipping load more - isLoading:', isLoading, 'hasMoreData:', hasMoreData);
        return;
    }
    
    isLoading = true;
    const loadingEl = document.getElementById('infinite-loading');
    const endEl = document.getElementById('infinite-end');
    
    console.log('Loading elements:', { loadingEl, endEl });
    
    if (loadingEl) loadingEl.style.display = 'flex';
    
    // Simulate API delay
    setTimeout(() => {
        const startIndex = infiniteScrollData.length + 1;
        const endIndex = Math.min(startIndex + itemsPerPage - 1, totalItems);
        
        console.log(`Loading items ${startIndex} to ${endIndex}`);
        
        for (let i = startIndex; i <= endIndex; i++) {
            infiniteScrollData.push(createInfiniteScrollItem(i));
        }
        
        hasMoreData = infiniteScrollData.length < totalItems;
        isLoading = false;
        
        console.log(`Loaded ${endIndex - startIndex + 1} items. Total: ${infiniteScrollData.length}/${totalItems}`);
        
        renderInfiniteScrollItems();
        updateInfiniteScrollStats();
        
        if (loadingEl) loadingEl.style.display = 'none';
        
        if (!hasMoreData && endEl) {
            endEl.style.display = 'block';
            console.log('All items loaded, showing end message');
        }
        
        showToast('info', 'Infinite Scroll', `Loaded ${endIndex - startIndex + 1} more items`);
    }, 1000);
}

function resetInfiniteScroll() {
    console.log('Resetting infinite scroll...');
    
    generateInitialData();
    renderInfiniteScrollItems();
    
    const loadingEl = document.getElementById('infinite-loading');
    const endEl = document.getElementById('infinite-end');
    
    if (loadingEl) loadingEl.style.display = 'none';
    if (endEl) endEl.style.display = 'none';
    
    // Reset the scroll position
    const container = document.getElementById('infinite-scroll-container');
    if (container) {
        container.scrollTop = 0;
    }
    
    console.log('Infinite scroll reset complete');
    showToast('success', 'Reset Complete', 'Infinite scroll demo has been reset');
}

function updateInfiniteScrollStats() {
    const loadedCount = document.getElementById('loaded-count');
    const totalCount = document.getElementById('total-count');
    
    console.log('Updating stats:', { loaded: infiniteScrollData.length, total: totalItems });
    
    if (loadedCount) loadedCount.textContent = infiniteScrollData.length;
    if (totalCount) totalCount.textContent = totalItems;
}

// Make infinite scroll functions globally available for debugging
window.initializeInfiniteScroll = initializeInfiniteScroll;
window.resetInfiniteScroll = resetInfiniteScroll;
window.loadMoreInfiniteItems = loadMoreInfiniteItems;
window.generateInitialData = generateInitialData;
window.renderInfiniteScrollItems = renderInfiniteScrollItems;

// Virtual Scrolling Functions
let virtualScrollData = [];
let virtualDatasetSize = 10000;
const virtualItemHeight = 60;
const virtualBufferSize = 10;
let virtualScrollTop = 0;
let virtualStartIndex = 0;
let virtualEndIndex = 0;
let virtualVisibleCount = 0;

function initializeVirtualScrolling() {
    generateVirtualData();
    setupVirtualScrollListener();
    updateVirtualScroll();
}

function generateVirtualData() {
    virtualScrollData = [];
    for (let i = 0; i < virtualDatasetSize; i++) {
        virtualScrollData.push({
            id: i + 1,
            title: `Virtual Item ${i + 1}`,
            description: `This is item number ${i + 1} in the virtual scrolling demonstration`
        });
    }
}

function setupVirtualScrollListener() {
    const viewport = document.getElementById('virtual-viewport');
    if (!viewport) return;
    
    viewport.addEventListener('scroll', () => {
        virtualScrollTop = viewport.scrollTop;
        updateVirtualScroll();
        updateVirtualScrollInfo();
    });
}

function updateVirtualScroll() {
    const viewport = document.getElementById('virtual-viewport');
    const content = document.getElementById('virtual-content');
    const spacerBefore = document.getElementById('virtual-spacer-before');
    const spacerAfter = document.getElementById('virtual-spacer-after');
    
    if (!viewport || !content || !spacerBefore || !spacerAfter) return;
    
    const viewportHeight = viewport.clientHeight;
    virtualVisibleCount = Math.ceil(viewportHeight / virtualItemHeight) + virtualBufferSize * 2;
    
    virtualStartIndex = Math.max(0, Math.floor(virtualScrollTop / virtualItemHeight) - virtualBufferSize);
    virtualEndIndex = Math.min(virtualDatasetSize - 1, virtualStartIndex + virtualVisibleCount);
    
    // Update spacers
    spacerBefore.style.height = `${virtualStartIndex * virtualItemHeight}px`;
    spacerAfter.style.height = `${(virtualDatasetSize - virtualEndIndex - 1) * virtualItemHeight}px`;
    
    // Render visible items
    content.innerHTML = '';
    for (let i = virtualStartIndex; i <= virtualEndIndex; i++) {
        const item = virtualScrollData[i];
        if (item) {
            const itemEl = document.createElement('div');
            itemEl.className = 'virtual-scroll-item';
            itemEl.innerHTML = `
                <div class="virtual-item-index">${item.id}</div>
                <div class="virtual-item-content">
                    <div class="virtual-item-title">${item.title}</div>
                    <div class="virtual-item-description">${item.description}</div>
                </div>
            `;
            content.appendChild(itemEl);
        }
    }
    
    updateVirtualScrollStats();
}

function updateVirtualScrollInfo() {
    const positionEl = document.getElementById('scroll-position');
    const rangeEl = document.getElementById('visible-range');
    
    if (positionEl) positionEl.textContent = Math.round(virtualScrollTop);
    if (rangeEl) rangeEl.textContent = `${virtualStartIndex}-${virtualEndIndex}`;
}

function updateVirtualScrollStats() {
    const renderedCount = document.getElementById('rendered-count');
    const memoryUsage = document.getElementById('memory-usage');
    
    const renderedItems = virtualEndIndex - virtualStartIndex + 1;
    
    if (renderedCount) renderedCount.textContent = renderedItems;
    if (memoryUsage) {
        const efficiency = ((virtualDatasetSize - renderedItems) / virtualDatasetSize * 100).toFixed(1);
        memoryUsage.textContent = `${efficiency}% Saved`;
    }
}

function changeVirtualDatasetSize() {
    const select = document.getElementById('virtual-dataset-size');
    if (!select) return;
    
    virtualDatasetSize = parseInt(select.value);
    generateVirtualData();
    updateVirtualScroll();
    
    showToast('info', 'Dataset Updated', `Virtual scrolling now handling ${virtualDatasetSize.toLocaleString()} items`);
}

// Progressive Disclosure Functions
let currentStep = 1;
const totalSteps = 4;

function initializeProgressiveDisclosure() {
    currentStep = 1;
    updateProgressiveStep();
    updateFormNavigation();
    
    // Initialize form listeners
    setupFormValidation();
}

function updateProgressiveStep() {
    // Update progress indicator
    const steps = document.querySelectorAll('.progress-step');
    steps.forEach((step, index) => {
        const stepNumber = index + 1;
        step.classList.remove('active', 'completed');
        
        if (stepNumber < currentStep) {
            step.classList.add('completed');
        } else if (stepNumber === currentStep) {
            step.classList.add('active');
        }
    });
    
    // Update form steps
    const formSteps = document.querySelectorAll('.form-step');
    formSteps.forEach((step, index) => {
        step.classList.remove('active');
        if (index + 1 === currentStep) {
            step.classList.add('active');
        }
    });
    
    // Update review step data
    if (currentStep === 4) {
        updateReviewData();
    }
}

function updateFormNavigation() {
    const prevBtn = document.getElementById('prev-step-btn');
    const nextBtn = document.getElementById('next-step-btn');
    const submitBtn = document.getElementById('submit-btn');
    
    if (prevBtn) {
        prevBtn.style.display = currentStep > 1 ? 'block' : 'none';
    }
    
    if (nextBtn) {
        nextBtn.style.display = currentStep < totalSteps ? 'block' : 'none';
    }
    
    if (submitBtn) {
        submitBtn.style.display = currentStep === totalSteps ? 'block' : 'none';
    }
}

function nextStep() {
    if (validateCurrentStep()) {
        currentStep = Math.min(currentStep + 1, totalSteps);
        updateProgressiveStep();
        updateFormNavigation();
        
        showToast('success', 'Step Complete', `Moved to step ${currentStep} of ${totalSteps}`);
    }
}

function previousStep() {
    currentStep = Math.max(currentStep - 1, 1);
    updateProgressiveStep();
    updateFormNavigation();
    
    showToast('info', 'Step Navigation', `Returned to step ${currentStep} of ${totalSteps}`);
}

function validateCurrentStep() {
    // Basic validation for demonstration
    const currentStepEl = document.querySelector('.form-step.active');
    const requiredFields = currentStepEl?.querySelectorAll('[required]');
    
    if (requiredFields) {
        for (let field of requiredFields) {
            if (!field.value.trim()) {
                showToast('error', 'Validation Error', 'Please fill in all required fields');
                field.focus();
                return false;
            }
        }
    }
    
    return true;
}

function setupFormValidation() {
    const form = document.getElementById('progressive-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('success', 'Form Submitted', 'Product created successfully!');
        
        // Reset form
        setTimeout(() => {
            currentStep = 1;
            updateProgressiveStep();
            updateFormNavigation();
            form.reset();
        }, 2000);
    });
}

function updateReviewData() {
    // Update review section with form data
    const reviewName = document.getElementById('review-name');
    const reviewCategory = document.getElementById('review-category');
    const reviewPricingModel = document.getElementById('review-pricing-model');
    const reviewPrice = document.getElementById('review-price');
    
    const productName = document.getElementById('product-name')?.value || '--';
    const productCategory = document.getElementById('product-category')?.value || '--';
    const pricingModel = document.querySelector('input[name="pricing-model"]:checked')?.value || '--';
    
    let price = '--';
    if (pricingModel === 'one-time') {
        const priceInput = document.getElementById('product-price')?.value;
        price = priceInput ? `$${priceInput}` : '--';
    } else if (pricingModel === 'subscription') {
        const subPrice = document.getElementById('subscription-price')?.value;
        const cycle = document.getElementById('billing-cycle')?.value || 'Monthly';
        price = subPrice ? `$${subPrice}/${cycle.toLowerCase()}` : '--';
    } else if (pricingModel === 'free') {
        price = 'Free';
    }
    
    if (reviewName) reviewName.textContent = productName;
    if (reviewCategory) reviewCategory.textContent = productCategory;
    if (reviewPricingModel) reviewPricingModel.textContent = pricingModel.replace('-', ' ');
    if (reviewPrice) reviewPrice.textContent = price;
}

function toggleExpandableSection(trigger) {
    const content = trigger.nextElementSibling;
    const icon = trigger.querySelector('.expand-icon');
    
    if (content && icon) {
        const isExpanded = content.classList.contains('expanded');
        
        if (isExpanded) {
            content.classList.remove('expanded');
            trigger.classList.remove('expanded');
        } else {
            content.classList.add('expanded');
            trigger.classList.add('expanded');
        }
        
        showToast('info', 'Section Toggle', isExpanded ? 'Section collapsed' : 'Section expanded');
    }
}

function toggleAccordion(trigger) {
    const content = trigger.nextElementSibling;
    const icon = trigger.querySelector('.accordion-icon');
    
    if (content && icon) {
        const isExpanded = content.classList.contains('expanded');
        
        if (isExpanded) {
            content.classList.remove('expanded');
            trigger.classList.remove('expanded');
        } else {
            content.classList.add('expanded');
            trigger.classList.add('expanded');
        }
    }
}

function togglePricingOptions() {
    const selectedModel = document.querySelector('input[name="pricing-model"]:checked')?.value;
    const oneTimeOptions = document.getElementById('one-time-pricing');
    const subscriptionOptions = document.getElementById('subscription-pricing');
    
    if (oneTimeOptions) {
        oneTimeOptions.style.display = selectedModel === 'one-time' ? 'block' : 'none';
    }
    
    if (subscriptionOptions) {
        subscriptionOptions.style.display = selectedModel === 'subscription' ? 'block' : 'none';
    }
}

// Onboarding Flow Functions
let tourSteps = [];
let currentTourStep = 0;
let activeTourType = '';

function startProductTour() {
    activeTourType = 'product';
    tourSteps = [
        {
            target: '#tour-dashboard',
            title: 'Welcome to ThriveCart!',
            description: 'Let\'s take a quick tour to get you familiar with the main features.',
            position: 'bottom'
        },
        {
            target: '#tour-sidebar',
            title: 'Navigation Sidebar',
            description: 'Access all your main features from this sidebar. Click on any item to navigate.',
            position: 'right'
        },
        {
            target: '#tour-quick-actions',
            title: 'Quick Actions',
            description: 'Create products and view orders quickly from this panel.',
            position: 'top'
        },
        {
            target: '#tour-stats',
            title: 'Performance Stats',
            description: 'Monitor your revenue and order metrics in real-time.',
            position: 'top'
        },
        {
            target: '#tour-user-menu',
            title: 'User Menu',
            description: 'Access your profile, settings, and account options here.',
            position: 'bottom-left'
        }
    ];
    
    startTour();
}

function startFeatureTour() {
    activeTourType = 'feature';
    tourSteps = [
        {
            target: '#tour-products',
            title: 'New Feature: Advanced Analytics',
            description: 'We\'ve added new analytics features to help you track performance better.',
            position: 'bottom'
        },
        {
            target: '#tour-recent-activity',
            title: 'Real-time Updates',
            description: 'See all your recent activity and updates in this new panel.',
            position: 'top'
        }
    ];
    
    startTour();
}

function startTour() {
    currentTourStep = 0;
    showTourStep();
    
    const overlay = document.getElementById('tour-overlay');
    if (overlay) {
        overlay.style.display = 'block';
        setTimeout(() => overlay.classList.add('show'), 10);
    }
}

function showTourStep() {
    if (currentTourStep >= tourSteps.length) {
        endTour();
        return;
    }
    
    const step = tourSteps[currentTourStep];
    const target = document.querySelector(step.target);
    const tooltip = document.getElementById('tour-tooltip');
    const spotlight = document.getElementById('tour-spotlight');
    const title = document.getElementById('tour-title');
    const description = document.getElementById('tour-description');
    const stepIndicator = document.getElementById('tour-step-indicator');
    const progressFill = document.getElementById('tour-progress-fill');
    const prevBtn = document.getElementById('tour-prev-btn');
    const nextBtn = document.getElementById('tour-next-btn');
    const finishBtn = document.getElementById('tour-finish-btn');
    
    if (!target || !tooltip || !spotlight) return;
    
    // Position spotlight
    const rect = target.getBoundingClientRect();
    spotlight.style.left = `${rect.left - 8}px`;
    spotlight.style.top = `${rect.top - 8}px`;
    spotlight.style.width = `${rect.width + 16}px`;
    spotlight.style.height = `${rect.height + 16}px`;
    
    // Position tooltip
    positionTooltip(tooltip, target, step.position);
    
    // Update content
    if (title) title.textContent = step.title;
    if (description) description.textContent = step.description;
    if (stepIndicator) stepIndicator.textContent = `${currentTourStep + 1} of ${tourSteps.length}`;
    if (progressFill) {
        const progress = ((currentTourStep + 1) / tourSteps.length) * 100;
        progressFill.style.width = `${progress}%`;
    }
    
    // Update buttons
    if (prevBtn) prevBtn.style.display = currentTourStep > 0 ? 'block' : 'none';
    if (nextBtn) nextBtn.style.display = currentTourStep < tourSteps.length - 1 ? 'block' : 'none';
    if (finishBtn) finishBtn.style.display = currentTourStep === tourSteps.length - 1 ? 'block' : 'none';
}

function positionTooltip(tooltip, target, position) {
    const rect = target.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    const arrow = document.getElementById('tour-arrow');
    
    let left, top, arrowClass;
    
    switch (position) {
        case 'top':
            left = rect.left + rect.width / 2 - tooltipRect.width / 2;
            top = rect.top - tooltipRect.height - 16;
            arrowClass = 'bottom';
            break;
        case 'bottom':
            left = rect.left + rect.width / 2 - tooltipRect.width / 2;
            top = rect.bottom + 16;
            arrowClass = 'top';
            break;
        case 'left':
            left = rect.left - tooltipRect.width - 16;
            top = rect.top + rect.height / 2 - tooltipRect.height / 2;
            arrowClass = 'right';
            break;
        case 'right':
            left = rect.right + 16;
            top = rect.top + rect.height / 2 - tooltipRect.height / 2;
            arrowClass = 'left';
            break;
        case 'bottom-left':
            left = rect.left;
            top = rect.bottom + 16;
            arrowClass = 'top';
            break;
        default:
            left = rect.right + 16;
            top = rect.top;
            arrowClass = 'left';
    }
    
    // Ensure tooltip stays within viewport
    left = Math.max(16, Math.min(left, window.innerWidth - tooltipRect.width - 16));
    top = Math.max(16, Math.min(top, window.innerHeight - tooltipRect.height - 16));
    
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
    
    if (arrow) {
        arrow.className = `tour-arrow ${arrowClass}`;
    }
}

function nextTourStep() {
    currentTourStep++;
    showTourStep();
}

function previousTourStep() {
    currentTourStep = Math.max(0, currentTourStep - 1);
    showTourStep();
}

function skipTour() {
    showToast('info', 'Tour Skipped', 'You can always restart the tour from the help menu');
    endTour();
}

function endTour() {
    const overlay = document.getElementById('tour-overlay');
    if (overlay) {
        overlay.classList.remove('show');
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 300);
    }
    
    if (currentTourStep >= tourSteps.length) {
        showToast('success', 'Tour Complete', 'Welcome to ThriveCart! You\'re ready to get started.');
    }
}

// Setup Wizard Functions
let currentWizardStep = 2; // Start at step 2 (Profile) since Welcome is just informational

function startSetupWizard() {
    currentWizardStep = 2;
    updateWizardStep();
    
    const overlay = document.getElementById('setup-wizard-overlay');
    if (overlay) {
        overlay.style.display = 'flex';
        setTimeout(() => overlay.classList.add('show'), 10);
    }
    
    showToast('info', 'Setup Wizard', 'Let\'s get your account configured');
}

function updateWizardStep() {
    // Update wizard progress
    const steps = document.querySelectorAll('.wizard-step');
    steps.forEach((step, index) => {
        const stepNumber = index + 1;
        step.classList.remove('active', 'completed');
        
        if (stepNumber < currentWizardStep) {
            step.classList.add('completed');
        } else if (stepNumber === currentWizardStep) {
            step.classList.add('active');
        }
    });
    
    // Update wizard content
    const contents = document.querySelectorAll('.wizard-step-content');
    contents.forEach((content, index) => {
        content.classList.remove('active');
        if (index + 1 === currentWizardStep) {
            content.classList.add('active');
        }
    });
    
    updateWizardNavigation();
}

function updateWizardNavigation() {
    const backBtn = document.getElementById('wizard-back-btn');
    const nextBtn = document.getElementById('wizard-next-btn');
    const finishBtn = document.getElementById('wizard-finish-btn');
    
    if (backBtn) {
        backBtn.style.display = currentWizardStep > 1 ? 'block' : 'none';
    }
    
    if (nextBtn) {
        nextBtn.style.display = currentWizardStep < 4 ? 'block' : 'none';
        nextBtn.textContent = currentWizardStep === 1 ? 'Get Started' : 'Continue';
    }
    
    if (finishBtn) {
        finishBtn.style.display = currentWizardStep === 4 ? 'block' : 'none';
    }
}

function nextWizardStep() {
    currentWizardStep = Math.min(currentWizardStep + 1, 4);
    updateWizardStep();
}

function previousWizardStep() {
    currentWizardStep = Math.max(currentWizardStep - 1, 1);
    updateWizardStep();
}

function finishWizard() {
    const overlay = document.getElementById('setup-wizard-overlay');
    if (overlay) {
        overlay.classList.remove('show');
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 300);
    }
    
    showToast('success', 'Setup Complete', 'Your ThriveCart account is now ready to use!');
}

// Utility Components Functions

// Initialize Utility Components
function initializeUtilityComponents() {
    // Initialize interactive timeline
    initializeInteractiveTimeline();
    
    // Initialize tree views
    initializeTreeViews();
    
    // Initialize comparison matrix filters
    initializeComparisonMatrix();
}

// Timeline Functions
let currentTimelineStep = 0;
const totalTimelineSteps = 5;

function initializeInteractiveTimeline() {
    updateInteractiveTimeline();
}

function timelineNext() {
    if (currentTimelineStep < totalTimelineSteps - 1) {
        currentTimelineStep++;
        updateInteractiveTimeline();
        showToast('info', 'Timeline Navigation', `Advanced to step ${currentTimelineStep + 1}`);
    }
}

function timelinePrevious() {
    if (currentTimelineStep > 0) {
        currentTimelineStep--;
        updateInteractiveTimeline();
        showToast('info', 'Timeline Navigation', `Returned to step ${currentTimelineStep + 1}`);
    }
}

function timelineGoTo(step) {
    if (step >= 0 && step < totalTimelineSteps) {
        currentTimelineStep = step;
        updateInteractiveTimeline();
        showToast('info', 'Timeline Navigation', `Jumped to step ${currentTimelineStep + 1}`);
    }
}

function updateInteractiveTimeline() {
    const timeline = document.getElementById('interactive-timeline');
    const currentStepEl = document.getElementById('current-step');
    const progressFill = document.getElementById('timeline-progress-fill');
    
    if (!timeline) return;
    
    // Update step indicators
    if (currentStepEl) {
        currentStepEl.textContent = currentTimelineStep + 1;
    }
    
    // Update progress bar
    if (progressFill) {
        const progress = ((currentTimelineStep + 1) / totalTimelineSteps) * 100;
        progressFill.style.width = `${progress}%`;
    }
    
    // Update timeline items
    const items = timeline.querySelectorAll('.timeline-item');
    items.forEach((item, index) => {
        item.classList.remove('active');
        if (index === currentTimelineStep) {
            item.classList.add('active');
        }
    });
}

// Tree View Functions
function initializeTreeViews() {
    // No initialization needed, click handlers are inline
}

function toggleTreeNode(nodeContent) {
    const node = nodeContent.parentElement;
    const children = node.querySelector('.tree-children');
    const expandIcon = nodeContent.querySelector('.tree-expand-icon');
    
    if (!children || !expandIcon) return;
    
    const isExpanded = node.classList.contains('expanded');
    
    if (isExpanded) {
        // Collapse
        node.classList.remove('expanded');
        children.style.display = 'none';
        expandIcon.textContent = '▶';
        showToast('info', 'Tree View', 'Node collapsed');
    } else {
        // Expand
        node.classList.add('expanded');
        children.style.display = 'block';
        expandIcon.textContent = '▼';
        showToast('info', 'Tree View', 'Node expanded');
    }
}

// Comparison Matrix Functions
function initializeComparisonMatrix() {
    // Matrix is initialized with default state
}

function toggleMatrixCategory(category) {
    const matrix = document.getElementById('feature-matrix');
    if (!matrix) return;
    
    const checkbox = event.target;
    const rows = matrix.querySelectorAll(`[data-category="${category}"]`);
    
    rows.forEach(row => {
        if (checkbox.checked) {
            row.style.display = 'contents';
        } else {
            row.style.display = 'none';
        }
    });
    
    const action = checkbox.checked ? 'shown' : 'hidden';
    showToast('info', 'Feature Matrix', `${category} features ${action}`);
}

// State Management Functions

// Initialize State Management Components
function initializeStateManagement() {
    // Initialize countdown timers
    initializeCountdownTimers();
    
    // Initialize connection monitoring simulation
    initializeConnectionMonitoring();
    
    // Start automatic retry countdown
    startRetryCountdown();
    
    // Start refresh countdown
    startRefreshCountdown();
}

// Connection Status Functions
let currentConnectionState = 'online';

function initializeConnectionMonitoring() {
    // Simulate periodic connection checks
    setInterval(updateLastSyncTime, 30000); // Update every 30 seconds
}

function setConnectionStatus(status) {
    const statusBar = document.getElementById('connection-status');
    const networkBadge = document.getElementById('network-badge');
    const offlineBanner = document.getElementById('offline-banner');
    
    if (!statusBar) return;
    
    // Remove existing status classes
    statusBar.classList.remove('online', 'slow', 'offline');
    
    // Apply new status
    statusBar.classList.add(status);
    currentConnectionState = status;
    
    // Update status indicators
    const statusIcon = statusBar.querySelector('.status-icon');
    const statusText = statusBar.querySelector('.status-text');
    const signalStrength = statusBar.querySelector('.signal-strength');
    const connectionType = document.getElementById('connection-type');
    const connectionSpeed = document.getElementById('connection-speed');
    
    switch (status) {
        case 'online':
            if (statusIcon) statusIcon.textContent = '🟢';
            if (statusText) statusText.textContent = 'Connected';
            if (signalStrength) signalStrength.textContent = 'Strong signal';
            if (networkBadge) {
                networkBadge.textContent = 'Online';
                networkBadge.className = 'status-badge online';
            }
            if (connectionType) connectionType.textContent = 'WiFi';
            if (connectionSpeed) connectionSpeed.textContent = 'Fast';
            if (offlineBanner) offlineBanner.classList.add('hidden');
            break;
            
        case 'slow':
            if (statusIcon) statusIcon.textContent = '🟡';
            if (statusText) statusText.textContent = 'Slow Connection';
            if (signalStrength) signalStrength.textContent = 'Weak signal';
            if (networkBadge) {
                networkBadge.textContent = 'Slow';
                networkBadge.className = 'status-badge slow';
            }
            if (connectionType) connectionType.textContent = 'Mobile';
            if (connectionSpeed) connectionSpeed.textContent = 'Slow';
            if (offlineBanner) offlineBanner.classList.add('hidden');
            break;
            
        case 'offline':
            if (statusIcon) statusIcon.textContent = '🔴';
            if (statusText) statusText.textContent = 'Offline';
            if (signalStrength) signalStrength.textContent = 'No signal';
            if (networkBadge) {
                networkBadge.textContent = 'Offline';
                networkBadge.className = 'status-badge offline';
            }
            if (connectionType) connectionType.textContent = 'None';
            if (connectionSpeed) connectionSpeed.textContent = 'No connection';
            if (offlineBanner) offlineBanner.classList.remove('hidden');
            break;
    }
    
    showToast('info', 'Connection Status', `Connection changed to ${status}`);
}

function checkConnection() {
    // Simulate connection check
    showToast('info', 'Connection Check', 'Checking connection...');
    
    setTimeout(() => {
        const isOnline = Math.random() > 0.3; // 70% chance of success
        if (isOnline && currentConnectionState === 'offline') {
            setConnectionStatus('online');
            showToast('success', 'Connection Restored', 'You are back online!');
        } else {
            showToast('warning', 'Still Offline', 'Unable to connect. Will retry automatically.');
        }
    }, 2000);
}

function dismissOfflineBanner() {
    const banner = document.getElementById('offline-banner');
    if (banner) {
        banner.classList.add('hidden');
        showToast('info', 'Banner Dismissed', 'Offline banner hidden');
    }
}

function toggleOfflineOverlay() {
    const overlay = document.getElementById('offline-overlay');
    if (overlay) {
        const isVisible = overlay.style.display !== 'none';
        overlay.style.display = isVisible ? 'none' : 'flex';
        showToast('info', 'Offline Preview', isVisible ? 'Hidden offline state' : 'Showing offline state');
    }
}

function showCachedContent() {
    showToast('info', 'Cached Content', 'Showing available cached pages');
}

function updateLastSyncTime() {
    const lastSyncEl = document.getElementById('last-sync-time');
    if (lastSyncEl && currentConnectionState === 'online') {
        lastSyncEl.textContent = 'just now';
    }
}

// Retry Countdown Functions
let retryCountdown = 30;
let retryInterval = null;

function startRetryCountdown() {
    const countdownEl = document.getElementById('retry-countdown');
    if (!countdownEl) return;
    
    retryInterval = setInterval(() => {
        retryCountdown--;
        countdownEl.textContent = retryCountdown;
        
        if (retryCountdown <= 0) {
            retryCountdown = 30;
            if (currentConnectionState === 'offline') {
                checkConnection();
            }
        }
    }, 1000);
}

// Maintenance Functions
function showMaintenanceDetails() {
    showToast('info', 'Maintenance Details', 'Opening detailed maintenance information');
}

function dismissMaintenanceBanner() {
    const banner = document.getElementById('maintenance-banner');
    if (banner) {
        banner.style.display = 'none';
        showToast('info', 'Maintenance Banner', 'Banner dismissed');
    }
}

function refreshPage() {
    showToast('info', 'Page Refresh', 'Refreshing page...');
    setTimeout(() => {
        showToast('warning', 'Still Under Maintenance', 'Service not yet available');
    }, 1500);
}

function checkStatus() {
    showToast('info', 'Status Check', 'Opening status page...');
}

// Refresh Countdown Functions
let refreshCountdown = 30;
let refreshInterval = null;
let autoRefreshEnabled = true;

function startRefreshCountdown() {
    const countdownEl = document.getElementById('refresh-countdown');
    if (!countdownEl) return;
    
    refreshInterval = setInterval(() => {
        if (autoRefreshEnabled) {
            refreshCountdown--;
            countdownEl.textContent = refreshCountdown;
            
            if (refreshCountdown <= 0) {
                refreshCountdown = 30;
                refreshPage();
            }
        }
    }, 1000);
}

function toggleAutoRefresh() {
    autoRefreshEnabled = !autoRefreshEnabled;
    const action = autoRefreshEnabled ? 'enabled' : 'disabled';
    showToast('info', 'Auto Refresh', `Auto refresh ${action}`);
}

// Coming Soon Functions
let launchCountdownInterval = null;

function initializeCountdownTimers() {
    // Start launch countdown
    startLaunchCountdown();
    
    // Start maintenance countdown  
    startMaintenanceCountdown();
}

function startLaunchCountdown() {
    const launchDays = document.getElementById('launch-days');
    const launchHours = document.getElementById('launch-hours');
    const launchMinutes = document.getElementById('launch-minutes');
    const launchSeconds = document.getElementById('launch-seconds');
    
    if (!launchDays) return;
    
    let totalSeconds = (42 * 24 * 60 * 60) + (15 * 60 * 60) + (28 * 60) + 45;
    
    launchCountdownInterval = setInterval(() => {
        totalSeconds--;
        
        const days = Math.floor(totalSeconds / (24 * 60 * 60));
        const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
        const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
        const seconds = totalSeconds % 60;
        
        if (launchDays) launchDays.textContent = days.toString().padStart(2, '0');
        if (launchHours) launchHours.textContent = hours.toString().padStart(2, '0');
        if (launchMinutes) launchMinutes.textContent = minutes.toString().padStart(2, '0');
        if (launchSeconds) launchSeconds.textContent = seconds.toString().padStart(2, '0');
        
        if (totalSeconds <= 0) {
            clearInterval(launchCountdownInterval);
            showLaunchNotification();
        }
    }, 1000);
}

function startMaintenanceCountdown() {
    // Simulate maintenance countdown (5 days, 14 hours, 32 minutes)
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    
    if (!daysEl) return;
    
    let totalMinutes = (5 * 24 * 60) + (14 * 60) + 32;
    
    setInterval(() => {
        totalMinutes--;
        
        const days = Math.floor(totalMinutes / (24 * 60));
        const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
        const minutes = totalMinutes % 60;
        
        if (daysEl) daysEl.textContent = days.toString().padStart(2, '0');
        if (hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
        if (minutesEl) minutesEl.textContent = minutes.toString().padStart(2, '0');
        
        if (totalMinutes <= 0) {
            showToast('warning', 'Maintenance Started', 'Scheduled maintenance has begun');
        }
    }, 60000); // Update every minute
}

function submitEarlyAccess(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    showToast('success', 'Waitlist Joined', `${email} added to early access waitlist`);
    event.target.reset();
}

function requestBetaAccess() {
    showToast('success', 'Beta Request', 'Beta access request submitted');
}

function joinEarlyAccess() {
    showToast('success', 'Early Access', 'Early access request submitted');
}

function showLaunchNotification() {
    const modal = document.getElementById('launch-notification');
    if (modal) {
        modal.classList.remove('hidden');
        showToast('success', 'Product Launched', 'ThriveCart 3.0 is now live!');
    }
}

function closeLaunchNotification() {
    const modal = document.getElementById('launch-notification');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function exploreNewFeatures() {
    showToast('info', 'New Features', 'Exploring ThriveCart 3.0 features...');
    closeLaunchNotification();
}

function watchLaunchVideo() {
    showToast('info', 'Launch Video', 'Opening launch demonstration video...');
    closeLaunchNotification();
}

// Error Page Functions
function performErrorPageSearch(event) {
    event.preventDefault();
    const query = event.target.querySelector('input').value;
    showToast('info', 'Search', `Searching for: ${query}`);
}

function goHome() {
    showToast('info', 'Navigation', 'Redirecting to homepage...');
}

function goBack() {
    showToast('info', 'Navigation', 'Going back to previous page...');
}

function reportBrokenLink() {
    showToast('success', 'Report Submitted', 'Broken link report sent to our team');
}

function retryRequest() {
    showToast('info', 'Retry', 'Retrying request...');
    setTimeout(() => {
        const success = Math.random() > 0.5;
        if (success) {
            showToast('success', 'Request Successful', 'The request completed successfully');
        } else {
            showToast('error', 'Request Failed', 'Request failed again. Please try later.');
        }
    }, 2000);
}

function copyErrorId() {
    const errorId = 'ERR-2024-001-XYZ';
    navigator.clipboard.writeText(errorId).then(() => {
        showToast('success', 'Copied', 'Error ID copied to clipboard');
    }).catch(() => {
        showToast('error', 'Copy Failed', 'Unable to copy to clipboard');
    });
}

function contactSupport() {
    showToast('info', 'Support', 'Opening support contact form...');
}

function requestAccess() {
    showToast('success', 'Access Request', 'Access request sent to administrator');
}

// Success Page Functions
function copyOrderNumber() {
    const orderNumber = '#TC-2024-001234';
    navigator.clipboard.writeText(orderNumber).then(() => {
        showToast('success', 'Copied', 'Order number copied to clipboard');
    }).catch(() => {
        showToast('error', 'Copy Failed', 'Unable to copy to clipboard');
    });
}

function accessProduct() {
    showToast('success', 'Access Product', 'Opening your course dashboard...');
}

function downloadReceipt() {
    showToast('info', 'Download', 'Downloading receipt PDF...');
}

function viewDashboard() {
    showToast('info', 'Dashboard', 'Opening your dashboard...');
}

function addCoaching() {
    showToast('success', 'Coaching Added', 'Private coaching session added to your order');
}

function shareOnTwitter() {
    showToast('info', 'Social Share', 'Opening Twitter share dialog...');
}

function shareOnFacebook() {
    showToast('info', 'Social Share', 'Opening Facebook share dialog...');
}

function shareOnLinkedIn() {
    showToast('info', 'Social Share', 'Opening LinkedIn share dialog...');
}

function completeProfile() {
    showToast('info', 'Profile', 'Opening profile completion form...');
}

function addFirstProduct() {
    showToast('info', 'Add Product', 'Opening product creation wizard...');
}

function setupPayments() {
    showToast('info', 'Payments', 'Opening payment setup...');
}

function goToDashboard() {
    showToast('info', 'Dashboard', 'Welcome to your ThriveCart dashboard!');
}

function takeQuickTour() {
    showToast('info', 'Quick Tour', 'Starting interactive tour...');
}

function openGuide() {
    showToast('info', 'Guide', 'Opening getting started guide...');
}

function watchTutorials() {
    showToast('info', 'Tutorials', 'Opening video tutorial library...');
}

function joinCommunity() {
    showToast('info', 'Community', 'Opening community forum...');
}

// Achievement Functions
function showAchievementNotification() {
    const notification = document.getElementById('achievement-notification');
    if (notification) {
        notification.classList.remove('hidden');
        showToast('success', 'Achievement Unlocked', '$10,000 sales milestone reached!');
    }
}

function closeAchievement() {
    const notification = document.getElementById('achievement-notification');
    if (notification) {
        notification.classList.add('hidden');
    }
}

function shareAchievement() {
    showToast('success', 'Achievement Shared', 'Milestone shared on social media!');
    closeAchievement();
}
} 