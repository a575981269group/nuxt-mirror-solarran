
    const ctx = document.getElementById('solarROIChart').getContext('2d');
    const solarROIChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Flat Roofs', 'Pitched Roofs', 'Green Roofs', 'Metal Roofs', 'TPO Roofs'],
            datasets: [{
                label: 'Estimated Yearly Savings ($)',
                data: [12000, 9000, 7000, 15000, 11000],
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
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Estimated Yearly Savings in $'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Types of Warehouse Roofs'
                    }
                }
            }
        }
    });
