
    const ctx = document.getElementById('maintenanceChart').getContext('2d');
    const maintenanceChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Cleaning', 'Inspections', 'Repairs', 'Inverter Replacement', 'Performance Monitoring'],
            datasets: [{
                label: 'Annual Cost ($)',
                data: [150, 100, 200, 500, 100], // Sample data reflecting common expenses
                backgroundColor: [
                    'rgba(75, 192, 192, 0.6)',
                    'rgba(153, 102, 255, 0.6)',
                    'rgba(255, 159, 64, 0.6)',
                    'rgba(255, 99, 132, 0.6)',
                    'rgba(54, 162, 235, 0.6)'
                ],
                borderColor: [
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)',
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Cost in USD'
                    }
                }
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Annual Maintenance Costs Breakdown'
                }
            }
        }
    });
