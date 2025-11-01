// Property data
const properties = [
  {
    id: 1,
    title: "Waterfront Penthouse",
    location: "St. Petersburg, FL",
    price: "$2,850,000",
    image: "st-pete-penthouse-1.jpg",
    description:
      "Stunning waterfront penthouse with panoramic bay views, modern finishes, and resort-style amenities. Features 3 bedrooms, 3.5 bathrooms, and over 3,000 sq ft of luxury living space.",
  },
  {
    id: 2,
    title: "Coconut Grove Estate",
    location: "Coconut Grove, FL",
    price: "$4,200,000",
    image: "coconut-grove-1.jpg",
    description:
      "Magnificent estate in the heart of Coconut Grove. This architectural masterpiece offers 5 bedrooms, 6 bathrooms, pool, and lush tropical landscaping on over an acre of land.",
  },
  {
    id: 3,
    title: "Modern Tampa Townhouse",
    location: "Tampa, FL",
    price: "$875,000",
    image: "tampa-townhouse-1.jpg",
    description:
      "Contemporary townhouse in prime Tampa location. Features 3 bedrooms, 2.5 bathrooms, rooftop terrace, and walking distance to downtown amenities.",
  },
  {
    id: 4,
    title: "Luxury Doral Residence",
    location: "Doral, FL",
    price: "$1,650,000",
    image: "doral-1.jpg",
    description:
      "Exquisite residence in prestigious Doral community. Boasts 4 bedrooms, 4 bathrooms, gourmet kitchen, and access to world-class golf courses.",
  },
  {
    id: 5,
    title: "Keys Beachfront Paradise",
    location: "Florida Keys, FL",
    price: "$3,900,000",
    image: "keys-beach-1.jpg",
    description:
      "Rare beachfront property in the Florida Keys. Direct ocean access, 4 bedrooms, 5 bathrooms, infinity pool, and breathtaking sunset views.",
  },
  {
    id: 6,
    title: "Sarasota Coastal Home",
    location: "Sarasota, FL",
    price: "$2,100,000",
    image: "sarasota-home-1.jpg",
    description:
      "Elegant coastal home near Siesta Key Beach. Features 4 bedrooms, 3.5 bathrooms, chef's kitchen, and private dock with boat lift.",
  },
  {
    id: 7,
    title: "Marco Island Villa",
    location: "Marco Island, FL",
    price: "$3,450,000",
    image: "marco-island-1.jpg",
    description:
      "Spectacular waterfront villa on Marco Island. Includes 5 bedrooms, 5.5 bathrooms, resort-style pool, and private beach access.",
  },
  {
    id: 8,
    title: "Bonita Springs Retreat",
    location: "Bonita Springs, FL",
    price: "$1,950,000",
    image: "bonita-springs-1.jpg",
    description:
      "Serene retreat in Bonita Springs with golf course views. Offers 4 bedrooms, 4 bathrooms, outdoor kitchen, and spa-like master suite.",
  },
  {
    id: 9,
    title: "Jupiter Oceanfront Estate",
    location: "Jupiter, FL",
    price: "$5,200,000",
    image: "jupiter-1.jpg",
    description:
      "Magnificent oceanfront estate with private beach access. Features 6 bedrooms, 7 bathrooms, home theater, wine cellar, and stunning ocean views.",
  },
]

let currentProperty = null

// Load properties
function loadProperties() {
  const grid = document.getElementById("propertiesGrid")
  if (!grid) return

  grid.innerHTML = ""

  properties.forEach((property) => {
    const card = document.createElement("div")
    card.className = "property-card"
    card.onclick = () => openModal(property)

    card.innerHTML = `
            <img src="${property.image}" alt="${property.title}" class="property-image">
            <div class="property-info">
                <h3 class="property-title">${property.title}</h3>
                <p class="property-location">${property.location}</p>
                <p class="property-price">${property.price}</p>
            </div>
        `

    grid.appendChild(card)
  })
}

// Modal functionality
function openModal(property) {
  currentProperty = property

  const modal = document.getElementById("propertyModal")
  document.getElementById("modalImage").src = property.image
  document.getElementById("modalTitle").textContent = property.title
  document.getElementById("modalLocation").textContent = property.location
  document.getElementById("modalPrice").textContent = property.price
  document.getElementById("modalDescription").textContent = property.description
  modal.classList.add("active")
  document.body.style.overflow = "hidden"
}

function closeModal() {
  const modal = document.getElementById("propertyModal")
  modal.classList.remove("active")
  document.body.style.overflow = "auto"
}

function openBookingModal() {
  if (currentProperty) {
    const bookingModal = document.getElementById("bookingModal")
    document.getElementById("bookingPropertyName").textContent =
      `${currentProperty.title} - ${currentProperty.location}`

    // Set minimum date to today
    const today = new Date().toISOString().split("T")[0]
    document.getElementById("bookingDate").setAttribute("min", today)

    bookingModal.classList.add("active")
    closeModal() // Close property modal
  }
}

function closeBookingModal() {
  const bookingModal = document.getElementById("bookingModal")
  bookingModal.classList.remove("active")
  document.body.style.overflow = "auto"
  document.getElementById("bookingForm").reset()
}

// Mobile menu toggle
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navMenu").classList.toggle("active")
})

// Close modal
document.getElementById("modalClose").addEventListener("click", closeModal)

document.getElementById("bookCallBtn").addEventListener("click", openBookingModal)
document.getElementById("bookingModalClose").addEventListener("click", closeBookingModal)

// Close modal when clicking outside
document.getElementById("propertyModal").addEventListener("click", function (e) {
  if (e.target === this) {
    closeModal()
  }
})

document.getElementById("bookingModal").addEventListener("click", function (e) {
  if (e.target === this) {
    closeBookingModal()
  }
})

// Form submission
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault()

  const name = document.getElementById("bookingName").value
  const date = document.getElementById("bookingDate").value
  const time = document.getElementById("bookingTime").value

  alert(
    `Thank you, ${name}! Your viewing for ${currentProperty.title} has been scheduled for ${date} at ${time}. We will send you a confirmation email shortly.`,
  )

  closeBookingModal()
  this.reset()
})

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" })
      // Close mobile menu if open
      document.getElementById("navMenu").classList.remove("active")
    }
  })
})

class Router {
  constructor() {
    this.routes = {}
    this.currentRoute = null
  }

  addRoute(path, handler) {
    this.routes[path] = handler
  }

  async navigate(path) {
    console.log("[v0] Navigating to:", path)

    // Update URL without page reload
    window.history.pushState({}, "", path)

    // Load the route
    await this.loadRoute(path)
  }

  async loadRoute(path) {
    // Normalize path
    const normalizedPath = path === "/" ? "/" : path.replace(/\/$/, "")

    console.log("[v0] Loading route:", normalizedPath)

    // Check if route handler exists
    if (this.routes[normalizedPath]) {
      this.currentRoute = normalizedPath
      await this.routes[normalizedPath]()

      // Scroll to top on route change
      window.scrollTo(0, 0)
    } else if (normalizedPath === "/") {
      // Load home page
      await this.routes["/"]()
    } else {
      // Try to load as HTML file
      await this.loadHTMLPage(normalizedPath)
    }
  }

  async loadHTMLPage(path) {
    try {
      // Convert path to HTML filename
      const filename = path.substring(1) + ".html"
      console.log("[v0] Fetching:", filename)

      const response = await fetch(filename)
      if (response.ok) {
        const html = await response.text()

        // Parse HTML and extract main content
        const parser = new DOMParser()
        const doc = parser.parseFromString(html, "text/html")
        const mainContent = doc.querySelector("#main-content") || doc.querySelector("main") || doc.body

        // Update page title
        const title = doc.querySelector("title")
        if (title) {
          document.title = title.textContent
        }

        // Replace main content
        const contentContainer = document.getElementById("main-content")
        if (contentContainer && mainContent) {
          contentContainer.innerHTML = mainContent.innerHTML

          // Re-initialize any scripts needed for the page
          this.initializePageScripts()
        }
      } else {
        console.error("[v0] Page not found:", filename)
        this.show404()
      }
    } catch (error) {
      console.error("[v0] Error loading page:", error)
      this.show404()
    }
  }

  show404() {
    const contentContainer = document.getElementById("main-content")
    contentContainer.innerHTML = `
      <section class="hero">
        <div class="hero-content">
          <h1 class="hero-title">404 - Page Not Found</h1>
          <p class="hero-subtitle">The page you're looking for doesn't exist.</p>
          <a href="/" class="cta-button" data-link>Go Home</a>
        </div>
      </section>
    `
    this.attachLinkListeners()
  }

  initializePageScripts() {
    // Re-attach event listeners for dynamically loaded content
    this.attachLinkListeners()

    // Initialize any forms on the page
    const forms = document.querySelectorAll("form")
    forms.forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault()
        alert("Thank you for your submission! We will contact you shortly.")
        form.reset()
      })
    })
  }

  attachLinkListeners() {
    // Attach click listeners to all links with data-link attribute
    document.querySelectorAll("a[data-link]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault()
        const path = link.getAttribute("href")
        this.navigate(path)
      })
    })
  }

  init() {
    // Handle browser back/forward buttons
    window.addEventListener("popstate", () => {
      this.loadRoute(window.location.pathname)
    })

    // Attach listeners to all data-link elements
    this.attachLinkListeners()

    // Load initial route
    this.loadRoute(window.location.pathname)
  }
}

const router = new Router()

router.addRoute("/", () => {
  const contentContainer = document.getElementById("main-content")
  contentContainer.innerHTML = `
    <!-- Hero Section -->
    <section class="hero" id="home">
        <div class="hero-content">
            <h1 class="hero-title">Discover Your Dream Home in Paradise</h1>
            <p class="hero-subtitle">Exclusive luxury properties across Florida's most prestigious locations</p>
            <a href="#properties" class="cta-button">Explore Properties</a>
        </div>
    </section>

    <!-- Featured Properties -->
    <section class="properties" id="properties">
        <div class="container">
            <h2 class="section-title">Featured Properties</h2>
            <p class="section-subtitle">Handpicked luxury estates across Florida</p>
            
            <div class="properties-grid" id="propertiesGrid">
                <!-- Properties will be dynamically loaded here -->
            </div>
        </div>
    </section>

    <!-- Locations Section -->
    <section class="locations" id="locations">
        <div class="container">
            <h2 class="section-title">Prime Florida Locations</h2>
            <div class="locations-grid">
                <div class="location-card">
                    <h3>Miami & Coconut Grove</h3>
                    <p>Urban sophistication meets tropical paradise</p>
                </div>
                <div class="location-card">
                    <h3>Tampa Bay Area</h3>
                    <p>Waterfront living with metropolitan amenities</p>
                </div>
                <div class="location-card">
                    <h3>Florida Keys</h3>
                    <p>Island luxury and breathtaking ocean views</p>
                </div>
                <div class="location-card">
                    <h3>Sarasota & Gulf Coast</h3>
                    <p>Cultural richness and pristine beaches</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section class="contact" id="contact">
        <div class="container">
            <h2 class="section-title">Get in Touch</h2>
            <p class="section-subtitle">Let us help you find your perfect Florida property</p>
            
            <form class="contact-form" id="contactForm">
                <div class="form-row">
                    <input type="text" placeholder="First Name" required>
                    <input type="text" placeholder="Last Name" required>
                </div>
                <div class="form-row">
                    <input type="email" placeholder="Email" required>
                    <input type="tel" placeholder="Phone Number">
                </div>
                <textarea placeholder="Message" rows="5" required></textarea>
                <button type="submit" class="submit-button">Send Message</button>
            </form>
        </div>
    </section>
  `

  // Reload properties
  loadProperties()

  // Re-attach form listener
  document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault()
    alert("Thank you for your interest! We will contact you shortly.")
    this.reset()
  })

  // Re-attach smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    })
  })

  document.title = "Florida Luxury Estates - Premium Properties Across Florida"
})

window.addEventListener("DOMContentLoaded", () => {
  router.init()
  loadProperties()
})
