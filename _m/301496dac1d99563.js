
    const ctx = document.getElementById('solarPanelChart').getContext('2d');
    const solarPanelChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Morning (8 AM)', 'Noon (12 PM)', 'Afternoon (4 PM)', 'Evening (8 PM)'],
            datasets: [{
                label: 'Voltage Output (V)',
                data: [18, 28, 24, 15],
                backgroundColor: [
                    'rgba(75, 192, 192, 0.6)',
                    'rgba(153, 102, 255, 0.6)',
                    'rgba(255, 159, 64, 0.6)',
                    'rgba(255, 99, 132, 0.6)'
                ],
                borderColor: [
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)',
                    'rgba(255, 99, 132, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Voltage Output (Volts)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Time of Day'
                    }
                }
            },
            responsive: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Daily Voltage Output of Solar Panel at Different Times'
                }
            }
        }
    });
