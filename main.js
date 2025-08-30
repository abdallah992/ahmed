
AOS.init({
  duration: 1000,
  once: true
});

const quotes = [
  "ابدأ صغيرًا، لكن فكر كبيرًا.",
  "لا تنتظر الفرصة، اصنعها.",
  "الإصرار يصنع النجاح.",
  "كل يوم هو بداية جديدة.",
  "تعلم، طبّق، كرر، تطوّر."
];

let quoteIndex = 0;

function nextQuote() {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  document.getElementById("quoteBox").innerText = '"' + quotes[quoteIndex] + '"';
}
