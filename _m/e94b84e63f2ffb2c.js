
    const ctx = document.getElementById('cleaningMethodsChart').getContext('2d');
    const cleaningMethodsChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Method 1: Soft Brushes', 'Method 2: Water Spray', 'Method 3: Eco-friendly Cleaners', 'Method 4: Microfiber Cloths', 'Method 5: Professional Services'],
            datasets: [{
                label: 'Effectiveness Rating (1-10)',
                data: [8, 7, 9, 6, 10],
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
                        text: 'Effectiveness Rating'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Cleaning Methods'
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
                    text: 'Effectiveness of Different Bird Droppings Cleaning Methods'
                }
            }
        }
    });
