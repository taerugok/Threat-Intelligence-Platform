// Global variables for charts
let ticketStatusChart;
let monthlyThreatChart;
let timelineChart;

// Document ready function
$(document).ready(function() {
    // Initialize charts
    initCharts();
    
    // Load dashboard data
    loadDashboardData();
    
    // Button event handlers
    $("#generateDataBtn").on("click", function() {
        generateSampleData();
    });
    
    $("#analyzeThreatsBtn").on("click", function() {
        analyzeThreats();
    });
});

// Function to initialize all charts
function initCharts() {
    initTicketStatusChart();
    initMonthlyThreatChart();
    initTimelineChart();
}

// Function to initialize the ticket status chart
function initTicketStatusChart() {
    const ctx = document.getElementById('ticketStatusChart').getContext('2d');
    
    const data = {
        labels: ['Open', 'In Progress', 'Closed'],
        datasets: [{
            data: [10, 3, 5],
            backgroundColor: ['#36A2EB', '#FFCE56', '#4BC0C0'],
            borderWidth: 0
        }]
    };
    
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '55%', // Make the donut thicker
        plugins: {
            legend: {
                display: false // Hide default legend, we'll create a custom one
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return context.label + ': ' + context.raw;
                    }
                }
            }
        }
    };
    
    ticketStatusChart = new Chart(ctx, {
        type: 'doughnut',
        data: data,
        options: options
    });
    
    // Create custom legend and counts display for ticket status
    const ticketStatusLegend = document.getElementById('ticketStatusLegend');
    if (ticketStatusLegend) {
        ticketStatusLegend.innerHTML = `
            <div class="d-flex justify-content-center mb-2">
                <div class="mx-2">
                    <span style="background-color: #36A2EB;" class="legend-box"></span> Open
                </div>
                <div class="mx-2">
                    <span style="background-color: #FFCE56;" class="legend-box"></span> In Progress
                </div>
                <div class="mx-2">
                    <span style="background-color: #4BC0C0;" class="legend-box"></span> Closed
                </div>
            </div>
            <div class="d-flex justify-content-between mt-2">
                <div class="text-center">
                    <div class="h3 mb-0">10</div>
                    <div class="text-muted small">Open</div>
                </div>
                <div class="text-center">
                    <div class="h3 mb-0">3</div>
                    <div class="text-muted small">In Progress</div>
                </div>
                <div class="text-center">
                    <div class="h3 mb-0">5</div>
                    <div class="text-muted small">Closed</div>
                </div>
            </div>
        `;
    }
}

// Function to initialize the monthly threat chart
function initMonthlyThreatChart() {
    const ctx = document.getElementById('monthlyThreatChart').getContext('2d');
    
    // Data for each threat type - only April has actual data
    const data = {
        labels: ['March', 'April', 'May'],
        datasets: [
            {
                label: 'Malware',
                data: [0, 23, 0],
                backgroundColor: '#FF6384',
                borderColor: '#FF6384',
                borderWidth: 0
            },
            {
                label: 'Phishing',
                data: [0, 16, 0],
                backgroundColor: '#36A2EB',
                borderColor: '#36A2EB',
                borderWidth: 0
            },
            {
                label: 'DDoS',
                data: [0, 18, 0],
                backgroundColor: '#FFCE56',
                borderColor: '#FFCE56',
                borderWidth: 0
            },
            {
                label: 'Data Breach',
                data: [0, 29, 0],
                backgroundColor: '#4BC0C0',
                borderColor: '#4BC0C0',
                borderWidth: 0
            },
            {
                label: 'Ransomware',
                data: [0, 32, 0],
                backgroundColor: '#9966FF',
                borderColor: '#9966FF',
                borderWidth: 0
            }
        ]
    };
    
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                stacked: true,
                grid: {
                    display: false
                }
            },
            y: {
                stacked: true,
                beginAtZero: true,
                max: 120,
                ticks: {
                    stepSize: 20
                }
            }
        },
        plugins: {
            legend: {
                display: false // Hide legend from chart
            },
            tooltip: {
                mode: 'index',
                intersect: false,
                callbacks: {
                    title: function(tooltipItems) {
                        return tooltipItems[0].label;
                    },
                    label: function(context) {
                        const label = context.dataset.label || '';
                        let value = context.parsed.y || 0;
                        return label + ': ' + value;
                    }
                }
            }
        }
    };
    
    monthlyThreatChart = new Chart(ctx, {
        type: 'bar',
        data: data,
        options: options
    });
    
    // Create custom legend below chart with threat counts
    createCustomThreatLegend();
}

// Function to create custom legend with threat counts
function createCustomThreatLegend() {
    const legendContainer = document.getElementById('threatCountLegend');
    if (!legendContainer) return;
    
    legendContainer.innerHTML = `
        <div class="row text-center mb-3">
            <div class="col">
                <span style="color: #FF6384;">■</span> Malware
                <div class="count-badge">23</div>
            </div>
            <div class="col">
                <span style="color: #36A2EB;">■</span> Phishing
                <div class="count-badge">16</div>
            </div>
            <div class="col">
                <span style="color: #FFCE56;">■</span> DDoS
                <div class="count-badge">18</div>
            </div>
        </div>
        <div class="row text-center">
            <div class="col">
                <span style="color: #4BC0C0;">■</span> Data Breach
                <div class="count-badge">29</div>
            </div>
            <div class="col">
                <span style="color: #9966FF;">■</span> Ransomware
                <div class="count-badge">32</div>
            </div>
        </div>
    `;
}

// Function to initialize the timeline chart
function initTimelineChart() {
    const ctx = document.getElementById('timelineChart').getContext('2d');
    
    // Create dates for the last 15 days
    const dates = [];
    const now = new Date();
    for (let i = 14; i >= 0; i--) {
        const date = new Date();
        date.setDate(now.getDate() - i);
        dates.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    }
    
    // Use consistent data for open and closed tickets
    // We need to have 10 total open tickets across the timeline
    const openTickets = [1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1]; // Total: 10
    const closedTickets = [0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0]; // Total: 5
    
    const data = {
        labels: dates,
        datasets: [
            {
                label: 'Open Tickets',
                data: openTickets,
                backgroundColor: '#FF6384',
                borderColor: '#FF6384',
                borderWidth: 2,
                tension: 0.4,
                fill: false
            },
            {
                label: 'Closed Tickets',
                data: closedTickets,
                backgroundColor: '#4BC0C0',
                borderColor: '#4BC0C0',
                borderWidth: 2,
                tension: 0.4,
                fill: false
            }
        ]
    };
    
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                grid: {
                    display: true,
                    color: 'rgba(0, 0, 0, 0.05)'
                },
                ticks: {
                    maxRotation: 0,
                    autoSkip: true,
                    maxTicksLimit: 10,
                    padding: 10,
                    font: {
                        size: 10
                    }
                }
            },
            y: {
                beginAtZero: true,
                max: 5,
                ticks: {
                    stepSize: 1
                },
                grid: {
                    display: true,
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            }
        },
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    boxWidth: 12,
                    padding: 15
                }
            },
            tooltip: {
                mode: 'index',
                intersect: false,
                callbacks: {
                    footer: function(tooltipItems) {
                        let totalOpen = 0;
                        let totalClosed = 0;

                        tooltipItems.forEach(function(tooltipItem) {
                            if (tooltipItem.dataset.label === 'Open Tickets') {
                                totalOpen = 10;
                            } else if (tooltipItem.dataset.label === 'Closed Tickets') {
                                totalClosed = 5;
                            }
                        });

                        return ['Total Open: ' + totalOpen, 'Total Closed: ' + totalClosed];
                    }
                }
            }
        }
    };
    
    timelineChart = new Chart(ctx, {
        type: 'line',
        data: data,
        options: options
    });
}

// Function to load dashboard data
function loadDashboardData() {
    // Load ticket status data
    fetch('/api/dashboard/summary')
        .then(response => response.json())
        .then(data => {
            // Handle the response
            console.log('Dashboard summary data loaded');
        })
        .catch(error => {
            console.error('Error loading ticket status:', error);
            addNotification('error', 'Failed to load ticket status data');
        });
    
    // Load timeline data
    fetch('/api/dashboard/timeline')
        .then(response => response.json())
        .then(data => {
            // Handle the response
            console.log('Timeline data loaded');
        })
        .catch(error => {
            console.error('Error loading timeline data:', error);
            addNotification('error', 'Failed to load timeline data');
        });
    
    // Load recent events
    fetch('/api/events/recent')
        .then(response => response.json())
        .then(data => {
            if (data.events) {
                updateRecentTickets(data.events);
            }
        })
        .catch(error => {
            console.error('Error loading recent events:', error);
            addNotification('error', 'Failed to load recent events');
        });
}

// Function to update recent tickets table
function updateRecentTickets(events) {
    const tableBody = document.getElementById('recentTicketsTableBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    events.forEach(event => {
        const row = document.createElement('tr');
        
        const ticketIdCell = document.createElement('td');
        const ticketLink = document.createElement('a');
        ticketLink.href = `/ticket/${event.id}`;
        ticketLink.textContent = event.formatted_id || `TKT-${event.id.toString().padStart(6, '0')}`;
        ticketIdCell.appendChild(ticketLink);
        
        const eventTypeCell = document.createElement('td');
        eventTypeCell.textContent = event.event_type;
        
        const sourceIpCell = document.createElement('td');
        sourceIpCell.textContent = event.source_ip;
        
        const destIpCell = document.createElement('td');
        destIpCell.textContent = event.destination_ip;
        
        const timestampCell = document.createElement('td');
        timestampCell.textContent = event.timestamp;
        
        const riskLevelCell = document.createElement('td');
        const riskBadge = document.createElement('span');
        riskBadge.className = `badge ${getRiskBadgeClass(event.risk_level)}`;
        riskBadge.textContent = getRiskLevelText(event.risk_level);
        riskLevelCell.appendChild(riskBadge);
        
        const statusCell = document.createElement('td');
        const statusBadge = document.createElement('span');
        statusBadge.className = `badge ${getStatusBadgeClass(event.status)}`;
        statusBadge.textContent = event.status || 'Open';
        statusCell.appendChild(statusBadge);
        
        row.appendChild(ticketIdCell);
        row.appendChild(eventTypeCell);
        row.appendChild(sourceIpCell);
        row.appendChild(destIpCell);
        row.appendChild(timestampCell);
        row.appendChild(riskLevelCell);
        row.appendChild(statusCell);
        
        tableBody.appendChild(row);
    });
}

// Helper function to get risk level badge class
function getRiskBadgeClass(riskLevel) {
    switch (riskLevel) {
        case 1:
            return 'badge-danger';
        case 2:
            return 'badge-warning';
        case 3:
            return 'badge-info';
        default:
            return 'badge-secondary';
    }
}

// Helper function to get risk level text
function getRiskLevelText(riskLevel) {
    switch (riskLevel) {
        case 1:
            return '1-High';
        case 2:
            return '2-Medium';
        case 3:
            return '3-Low';
        default:
            return 'Unknown';
    }
}

// Helper function to get status badge class
function getStatusBadgeClass(status) {
    switch (status) {
        case 'Open':
            return 'badge-secondary';
        case 'In Progress':
            return 'badge-warning';
        case 'Closed':
            return 'badge-success';
        default:
            return 'badge-secondary';
    }
}

// Function to add notification
function addNotification(type, message) {
    const notificationsContainer = document.getElementById('notifications');
    if (!notificationsContainer) return;
    
    const notification = document.createElement('div');
    notification.className = `alert alert-${type === 'error' ? 'danger' : 'success'} alert-dismissible fade show`;
    notification.role = 'alert';
    
    notification.innerHTML = `
        ${message}
        <button type="button" class="close" data-dismiss="alert" aria-label="Close">
            <span aria-hidden="true">&times;</span>
        </button>
    `;
    
    notificationsContainer.appendChild(notification);
    
    // Auto dismiss after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notificationsContainer.removeChild(notification);
        }, 150);
    }, 5000);
}

// Function to generate sample data
function generateSampleData() {
    fetch('/api/generate-sample-data', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            addNotification('success', 'Sample data generated successfully');
            loadDashboardData(); // Reload dashboard data
        } else {
            addNotification('error', data.message || 'Failed to generate sample data');
        }
    })
    .catch(error => {
        console.error('Error generating sample data:', error);
        addNotification('error', 'Failed to generate sample data');
    });
}

// Function to analyze threats
function analyzeThreats() {
    fetch('/api/analyze-threats', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            addNotification('success', 'Threat analysis completed successfully');
            loadDashboardData(); // Reload dashboard data
        } else {
            addNotification('error', data.message || 'Failed to analyze threats');
        }
    })
    .catch(error => {
        console.error('Error analyzing threats:', error);
        addNotification('error', 'Failed to analyze threats');
    });
}