// Dark theme chart configurations for the last 3 cards

const darkChartExample6 = {
  data: {
    labels: [1, 2],
    datasets: [
      {
        label: "Visitators",
        pointRadius: 0,
        pointHoverRadius: 0,
        backgroundColor: ["#40e0d0", "rgba(64, 224, 208, 0.2)"], // Turquoise theme
        borderWidth: 0,
        barPercentage: 1.6,
        data: [34, 66],
      },
    ],
  },
  options: {
    plugins: {
      legend: {
        display: false,
      },
      tooltips: {
        enabled: false,
      },
      title: {
        display: true,
        text: "34%",
        position: "bottom",
        color: "#40e0d0", // Turquoise color for text
        font: {
          weight: 600,
          size: 30,
        },
      },
    },
    maintainAspectRatio: false,
  },
};

const darkChartExample7 = {
  data: {
    labels: [1, 2],
    datasets: [
      {
        label: "Orders",
        pointRadius: 0,
        pointHoverRadius: 0,
        backgroundColor: ["#ff8c00", "rgba(255, 140, 0, 0.2)"], // Orange theme
        borderWidth: 0,
        barPercentage: 1.6,
        data: [80, 20],
      },
    ],
  },
  options: {
    plugins: {
      legend: {
        display: false,
      },
      tooltips: {
        enabled: false,
      },
      title: {
        display: true,
        text: "80%",
        position: "bottom",
        color: "#ff8c00", // Orange color for text
        font: {
          weight: 600,
          size: 30,
        },
      },
    },
    maintainAspectRatio: false,
  },
};

const darkChartExample8 = {
  data: {
    labels: [1, 2],
    datasets: [
      {
        label: "Subscriptions",
        pointRadius: 0,
        pointHoverRadius: 0,
        backgroundColor: ["#ff6b00", "rgba(255, 107, 0, 0.2)"], // Orange accent
        borderWidth: 0,
        barPercentage: 1.6,
        data: [11, 89],
      },
    ],
  },
  options: {
    plugins: {
      legend: {
        display: false,
      },
      tooltips: {
        enabled: false,
      },
      title: {
        display: true,
        text: "11%",
        position: "bottom",
        color: "#ff6b00", // Orange color for text
        font: {
          weight: 600,
          size: 30,
        },
      },
    },
    maintainAspectRatio: false,
  },
};

export {
  darkChartExample6,
  darkChartExample7,
  darkChartExample8,
};