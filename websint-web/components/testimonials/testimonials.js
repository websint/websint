/* ==========================================
   WEBSINT TESTIMONIALS
========================================== */

const testimonials = [
  {
    name: "Rahul Sharma",
    country: "🇮🇳",
    business: "Beauty Parlour",
    review:
      "Excellent website. Very professional and delivered before deadline.",
    image: "assets/images/testimonials/user1.jpg",
  },

  {
    name: "Emily Johnson",
    country: "🇺🇸",
    business: "Restaurant",
    review: "Amazing communication and beautiful responsive website.",
    image: "assets/images/testimonials/user2.jpg",
  },

  {
    name: "Amit Kumar",
    country: "🇮🇳",
    business: "Gym",
    review: "Professional service with excellent support after delivery.",
    image: "assets/images/testimonials/user3.jpg",
  },

  {
    name: "Michael Brown",
    country: "🇨🇦",
    business: "Travel Agency",
    review: "Highly recommended for digital marketing and web development.",
    image: "assets/images/testimonials/user4.jpg",
  },

  {
    name: "Sneha Verma",
    country: "🇮🇳",
    business: "Clinic",
    review: "Very satisfied with the website quality and fast delivery.",
    image: "assets/images/testimonials/user5.jpg",
  },

  {
    name: "Daniel Wilson",
    country: "🇬🇧",
    business: "Hotel",
    review: "Modern UI with excellent customer support.",
    image: "assets/images/testimonials/user6.jpg",
  },

  {
    name: "Priya Singh",
    country: "🇮🇳",
    business: "Coaching Institute",
    review: "Exactly what I wanted for my coaching website.",
    image: "assets/images/testimonials/user7.jpg",
  },

  {
    name: "John Smith",
    country: "🇺🇸",
    business: "Real Estate",
    review: "Professional work and smooth communication.",
    image: "assets/images/testimonials/user8.jpg",
  },

  {
    name: "Akash Patel",
    country: "🇮🇳",
    business: "Furniture Shop",
    review: "Affordable pricing with premium quality.",
    image: "assets/images/testimonials/user9.jpg",
  },

  {
    name: "Sophia White",
    country: "🇦🇺",
    business: "Mobile Shop",
    review: "Fantastic experience from start to finish.",
    image: "assets/images/testimonials/user10.jpg",
  },
];

/* ==========================================
GENERATE 50 REVIEWS
========================================== */

const track = document.querySelector(".testimonial-track");

if (track) {
  let html = "";

  for (let i = 0; i < 5; i++) {
    testimonials.forEach((item) => {
      html += `

<div class="testimonial-card">

<div class="testimonial-header">

<img src="${item.image}" alt="${item.name}">

<div>

<h3>${item.name}</h3>

<span>${item.business} ${item.country}</span>

</div>

</div>

<div class="rating">

⭐⭐⭐⭐⭐

</div>

<p>

${item.review}

</p>

</div>

`;
    });
  }

  track.innerHTML = html;
}
