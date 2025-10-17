// Online Quiz Application with Review Answers Feature

const pages = {
  auth: document.getElementById("auth-page"),
  cat: document.getElementById("category-page"),
  quiz: document.getElementById("quiz-page"),
  result: document.getElementById("result-page"),
};

let currentUser = null;
let currentCategory = null;
let currentQuestions = [];
let userAnswers = {};

// Switch between pages
function showPage(pageName) {
  Object.values(pages).forEach((p) => p.classList.remove("active"));
  pages[pageName].classList.add("active");
}

// Login/signup
document.getElementById("auth-btn").addEventListener("click", () => {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  if (!name || !email) return alert("Please enter your name and email!");
  currentUser = { name, email };
  showPage("cat");
});

// Category selection
document.querySelectorAll(".cat-btn").forEach((btn) =>
  btn.addEventListener("click", () => {
    currentCategory = btn.dataset.cat;
    generateQuiz(currentCategory);
    showPage("quiz");
  })
);

// Question bank (10+ per category)
const questionPool = {
  maths: [
    { q: "Solve: (12 + 8) × 2 = ?", opts: ["40", "42", "44", "48"], ans: 0 },
    { q: "Square root of 144?", opts: ["10", "11", "12", "14"], ans: 2 },
    { q: "Value of π (approx)?", opts: ["2.14", "3.14", "4.13", "3.41"], ans: 1 },
    { q: "15% of 200 = ?", opts: ["20", "25", "30", "35"], ans: 2 },
    { q: "Simplify: 2³ × 2² = ?", opts: ["4", "8", "16", "32"], ans: 2 },
    { q: "Find x: 5x = 25", opts: ["10", "5", "15", "20"], ans: 1 },
    { q: "Area of circle (r=7)?", opts: ["154", "49", "44", "77"], ans: 0 },
    { q: "LCM of 8 and 12?", opts: ["16", "24", "20", "28"], ans: 1 },
    { q: "Solve: 2x+3=7", opts: ["x=1", "x=2", "x=3", "x=4"], ans: 1 },
    { q: "Perimeter of square (side=5)?", opts: ["10", "15", "20", "25"], ans: 2 },
  ],

  ecommerce: [
    { q: "What is 'checkout' in e-commerce?", opts: ["Add items", "Payment process", "Cart creation", "Wishlist"], ans: 1 },
    { q: "COD stands for?", opts: ["Cash on Delivery", "Code on Discount", "Cart of Deal", "Cash on Demand"], ans: 0 },
    { q: "Which protocol secures online payments?", opts: ["HTTP", "HTTPS", "FTP", "SMTP"], ans: 1 },
    { q: "Amazon is example of?", opts: ["B2C", "B2B", "C2C", "G2C"], ans: 0 },
    { q: "Digital wallet example?", opts: ["Paytm", "MS Word", "Instagram", "Chrome"], ans: 0 },
    { q: "‘Cart Abandonment’ means?", opts: ["Buy later", "Left items unpaid", "Out of stock", "Wishlist removed"], ans: 1 },
    { q: "UPI stands for?", opts: ["Unified Payment Interface", "Universal Payment ID", "Unique Pay Integration", "User Payment Info"], ans: 0 },
    { q: "SEO helps in?", opts: ["Increasing sales", "Increasing search visibility", "Reducing ads", "Creating accounts"], ans: 1 },
    { q: "Best practice for customer retention?", opts: ["Ignore feedback", "Offer loyalty rewards", "Increase prices", "Delay delivery"], ans: 1 },
    { q: "Example of subscription-based model?", opts: ["Netflix", "Amazon", "Flipkart", "eBay"], ans: 0 },
  ],

  gk: [
    { q: "Who is the President of India (2025)?", opts: ["Narendra Modi", "Droupadi Murmu", "Rajnath Singh", "Rahul Gandhi"], ans: 1 },
    { q: "Which is the largest ocean?", opts: ["Indian", "Atlantic", "Arctic", "Pacific"], ans: 3 },
    { q: "Currency of Japan?", opts: ["Won", "Yuan", "Yen", "Baht"], ans: 2 },
    { q: "UNO founded in?", opts: ["1942", "1945", "1947", "1950"], ans: 1 },
    { q: "World Environment Day?", opts: ["June 5", "July 15", "April 7", "May 10"], ans: 0 },
    { q: "Taj Mahal built by?", opts: ["Akbar", "Shah Jahan", "Babur", "Aurangzeb"], ans: 1 },
    { q: "Fastest animal?", opts: ["Cheetah", "Leopard", "Horse", "Tiger"], ans: 0 },
    { q: "Which planet is known as the Red Planet?", opts: ["Mars", "Venus", "Jupiter", "Saturn"], ans: 0 },
    { q: "National flower of India?", opts: ["Rose", "Lotus", "Sunflower", "Lily"], ans: 1 },
    { q: "Longest river in the world?", opts: ["Nile", "Amazon", "Ganga", "Yangtze"], ans: 0 },
  ],

  science: [
    { q: "Chemical symbol of Gold?", opts: ["Gd", "Au", "Ag", "Go"], ans: 1 },
    { q: "Photosynthesis occurs in?", opts: ["Chloroplast", "Nucleus", "Mitochondria", "Ribosome"], ans: 0 },
    { q: "Human blood pH?", opts: ["6.0", "7.4", "8.0", "7.0"], ans: 1 },
    { q: "Speed of light?", opts: ["3×10⁸ m/s", "1×10⁶ m/s", "5×10⁵ m/s", "2×10⁷ m/s"], ans: 0 },
    { q: "SI unit of force?", opts: ["Pascal", "Newton", "Joule", "Watt"], ans: 1 },
    { q: "Which vitamin from sunlight?", opts: ["A", "B", "C", "D"], ans: 3 },
    { q: "Water boils at?", opts: ["90°C", "95°C", "100°C", "120°C"], ans: 2 },
    { q: "Ozone protects us from?", opts: ["UV rays", "X-rays", "Infrared", "Radio"], ans: 0 },
    { q: "Smallest particle of element?", opts: ["Molecule", "Atom", "Proton", "Electron"], ans: 1 },
    { q: "Sound cannot travel through?", opts: ["Air", "Water", "Vacuum", "Metal"], ans: 2 },
  ],

  computer: [
    { q: "Binary of 5?", opts: ["100", "101", "110", "111"], ans: 1 },
    { q: "Full form of CPU?", opts: ["Central Processing Unit", "Core Power Unit", "Computer Primary Unit", "Central Program Utility"], ans: 0 },
    { q: "HTML stands for?", opts: ["Hyper Text Markup Language", "Hyperlink Text Machine Language", "Home Tool Markup Language", "High Text Machine Logic"], ans: 0 },
    { q: "Which is an input device?", opts: ["Monitor", "Keyboard", "Speaker", "Printer"], ans: 1 },
    { q: "Operating System example?", opts: ["MS Word", "Windows", "Google", "Chrome"], ans: 1 },
    { q: "RAM is?", opts: ["Volatile", "Non-volatile", "Permanent", "Secondary"], ans: 0 },
    { q: "Which company developed Java?", opts: ["Apple", "Microsoft", "Sun Microsystems", "IBM"], ans: 2 },
    { q: "Shortcut for copy?", opts: ["Ctrl+C", "Ctrl+V", "Ctrl+X", "Ctrl+Z"], ans: 0 },
    { q: "What does AI stand for?", opts: ["Artificial Intelligence", "Automatic Interface", "Algorithmic Integration", "Advanced Input"], ans: 0 },
    { q: "Which part is brain of computer?", opts: ["Monitor", "CPU", "Mouse", "Keyboard"], ans: 1 },
  ],

  agriculture: [
    { q: "Green Revolution relates to?", opts: ["Industry", "Agriculture", "Education", "Transport"], ans: 1 },
    { q: "Main crop in Rabi season?", opts: ["Rice", "Wheat", "Maize", "Cotton"], ans: 1 },
    { q: "Nitrogen helps in?", opts: ["Root growth", "Leaf growth", "Fruit formation", "Flowering"], ans: 1 },
    { q: "Which is cash crop?", opts: ["Wheat", "Cotton", "Rice", "Millet"], ans: 1 },
    { q: "Which soil good for cotton?", opts: ["Alluvial", "Black", "Red", "Laterite"], ans: 1 },
    { q: "Drip irrigation saves?", opts: ["Seeds", "Water", "Fertilizer", "Energy"], ans: 1 },
    { q: "Organic farming avoids?", opts: ["Chemical fertilizers", "Manure", "Compost", "Bio-pesticide"], ans: 0 },
    { q: "Major producer of tea?", opts: ["India", "Brazil", "USA", "France"], ans: 0 },
    { q: "Agronomy is study of?", opts: ["Soil", "Crops and soil management", "Insects", "Fertilizers"], ans: 1 },
    { q: "Bee keeping called?", opts: ["Horticulture", "Apiculture", "Sericulture", "Pisciculture"], ans: 1 },
  ],
};

// Generate quiz
function generateQuiz(cat) {
  document.getElementById("quiz-title").innerText = "Quiz: " + cat.toUpperCase();
  currentQuestions = questionPool[cat] || [];
  renderQuestions();
}

// Render questions
function renderQuestions() {
  const qDiv = document.getElementById("questions");
  qDiv.innerHTML = "";
  userAnswers = {};

  currentQuestions.forEach((q, i) => {
    const div = document.createElement("div");
    div.className = "question";
    div.innerHTML = `<strong>Q${i + 1}. ${q.q}</strong>`;

    q.opts.forEach((opt, idx) => {
      const btn = document.createElement("div");
      btn.className = "option";
      btn.innerText = opt;

      btn.onclick = () => {
        userAnswers[i] = idx;
        div.querySelectorAll(".option").forEach((o) => o.classList.remove("selected"));
        btn.classList.add("selected");
      };

      div.appendChild(btn);
    });

    qDiv.appendChild(div);
  });
}

// Submit quiz and show answers
document.getElementById("submit-btn").addEventListener("click", () => {
  let correct = 0;
  const resultDiv = document.getElementById("result-details");
  resultDiv.innerHTML = "";

  currentQuestions.forEach((q, i) => {
    const userAns = userAnswers[i];
    if (userAns === q.ans) correct++;

    const div = document.createElement("div");
    div.className = "review";

    div.innerHTML = `
      <p><strong>Q${i + 1}. ${q.q}</strong></p>
      <p>Your answer: <span style="color:${userAns === q.ans ? 'green' : 'red'}">${userAns !== undefined ? q.opts[userAns] : 'Not Answered'}</span></p>
      <p>Correct answer: <span style="color:green">${q.opts[q.ans]}</span></p>
      <hr>
    `;
    resultDiv.appendChild(div);
  });

  const scoreText = `You got ${correct} / ${currentQuestions.length} correct (${Math.round(
    (correct / currentQuestions.length) * 100
  )}%)`;

  document.getElementById("score").innerText = scoreText;
  showPage("result");
});

// Back to category
document.getElementById("back-btn").addEventListener("click", () => {
  showPage("cat");
});
