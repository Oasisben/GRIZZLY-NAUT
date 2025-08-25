AOS.init();
// Example GSAP animation (floating hero image)
gsap.to(".hero img", {
  y: -20,
  duration: 2,
  repeat: -1,
  yoyo: true,
  ease: "power1.inOut"
});

AOS.init({
    duration: 1000,  // smooth speed
    once: false
  });

// GSAP animation for logo
gsap.fromTo(".logo-img", 
{ scale: 0.9, rotation: -5, opacity: 0 }, 
{ scale: 1, rotation: 0, opacity: 1, duration: 1.2, ease: "elastic.out(1, 0.5)", repeat: -1, yoyo: true }
);


const walletAddress = document.getElementById('walletAddress');
const copyConfirmation = document.getElementById('copyConfirmation');

walletAddress.addEventListener('click', () => {
  const address = walletAddress.textContent.trim();
  navigator.clipboard.writeText(address).then(() => {
    copyConfirmation.style.display = 'block';
    setTimeout(() => {
      copyConfirmation.style.display = 'none';
    }, 1500);
  });
});

const ctx = document.getElementById('tokenomicsChart').getContext('2d');
new Chart(ctx, {
  type: 'doughnut',
  data: {
    labels: [
      'Community & Rewards',
      'Liquidity Pool',
      'Team (Locked)',
      'Marketing',
      'Partnerships & Advisors'
    ],
    datasets: [{
      data: [40, 25, 15, 10, 10],
      backgroundColor: [
        '#9966FF', // purple
        '#36A2EB', // blue
        '#FFCE56', // yellow
        '#4BC0C0', // green
        '#FF9F40'  // orange
      ],
      borderWidth: 2,
      borderColor: '#111'
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false } // hide default legend
    }
  }
});