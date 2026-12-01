
var ctx = document.getElementById('solarIntegrationChart').getContext('2d');
var solarIntegrationChart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: [
            'Vertical PV Panels',
            'Solar Shingles',
            'Integrated Solar Facades',
            'Transparent Solar Windows',
            'Solar Awnings',
            'Solar Wall Cladding',
            'Building-Integrated Photovoltaics (BIPV)',
            'Solar Parapets',
            'Green Roofs with PV',
            'Solar Canopies'
        ],
        datasets: [{
            label: 'Adoption Rate (%)',
            data: [25, 15, 12, 10, 8, 7, 6, 5, 4, 3],
            backgroundColor: [
                'rgba(255, 99, 132, 0.2)',
                'rgba(54, 162, 235, 0.2)',
                'rgba(255, 206, 86, 0.2)',
                'rgba(75, 192, 192, 0.2)',
                'rgba(153, 102, 255, 0.2)',
                'rgba(255, 159, 64, 0.2)',
                'rgba(255, 99, 132, 0.2)',
                'rgba(54, 162, 235, 0.2)',
                'rgba(255, 206, 86, 0.2)',
                'rgba(75, 192, 192, 0.2)'
            ],
            borderColor: [
                'rgba(255, 99, 132, 1)',
                'rgba(54, 162, 235, 1)',
                'rgba(255, 206, 86, 1)',
                'rgba(75, 192, 192, 1)',
                'rgba(153, 102, 255, 1)',
                'rgba(255, 159, 64, 1)',
                'rgba(255, 99, 132, 1)',
                'rgba(54, 162, 235, 1)',
                'rgba(255, 206, 86, 1)',
                'rgba(75, 192, 192, 1)'
            ],
            borderWidth: 1
        }]
    },
    options: {
        responsive: false,
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Adoption Rate (%)'
                }
            },
            x: {
                title: {
                    display: true,
                    text: 'Techniques'
                }
            }
        }
    }
});
