// Main application state and navigation
class TravelApp {
  constructor() {
    this.currentView = "search";
    this.selectedFlight = null;
    this.searchData = null;
    this.sortBy = "price";
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.setMinDate();
  }

  setupEventListeners() {
    const searchForm = document.getElementById("searchForm");
    if (searchForm) {
      searchForm.addEventListener("submit", this.handleSearch.bind(this));
    }
  }

  setMinDate() {
    const departureDate = document.getElementById("departureDate");
    if (departureDate) {
      const today = new Date().toISOString().split("T")[0];
      departureDate.min = today;
      departureDate.value = today;
    }
  }

  async handleSearch(e) {
    e.preventDefault();

    const fromCity = document.getElementById("fromCity").value;
    const toCity = document.getElementById("toCity").value;
    const departureDate = document.getElementById("departureDate").value;
    const passengers = document.getElementById("passengers").value;

    if (!fromCity || !toCity || !departureDate) {
      alert("Please fill in all required fields");
      return;
    }

    this.searchData = {
      from: fromCity,
      to: toCity,
      date: departureDate,
      passengers: parseInt(passengers),
    };

    this.showLoadingSpinner();

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    this.hideLoadingSpinner();
    this.showResults();
  }

  showResults() {
    this.hideAllPages();
    document.getElementById("resultsPage").classList.remove("hidden");
    document.getElementById("resultsPage").classList.add("fade-in");

    this.updateSearchSummary();
    this.renderFlights();
    this.currentView = "results";
  }

  updateSearchSummary() {
    const summary = document.getElementById("searchSummary");
    const resultCount = document.getElementById("resultCount");

    if (summary && this.searchData) {
      summary.textContent = `${this.searchData.from} → ${this.searchData.to}`;
    }

    if (resultCount) {
      resultCount.textContent = `${flightResults.length} flights found • ${
        this.searchData.passengers
      } passenger${this.searchData.passengers > 1 ? "s" : ""}`;
    }
  }

  renderFlights() {
    const container = document.getElementById("flightResults");
    if (!container) return;

    const sortedFlights = this.getSortedFlights();

    container.innerHTML = sortedFlights
      .map(
        (flight) => `
            <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow slide-up">
                <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div class="flex-1">
                        <div class="flex items-center mb-4">
                            <img src="${flight.airline.logo}" alt="${
          flight.airline.name
        }" class="w-8 h-8 mr-3">
                            <div>
                                <h4 class="font-semibold text-gray-900">${
                                  flight.airline.name
                                }</h4>
                                <p class="text-sm text-gray-600">${
                                  flight.flightNumber
                                }</p>
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                            <div>
                                <p class="text-2xl font-bold text-gray-900">${
                                  flight.departure.time
                                }</p>
                                <p class="text-sm text-gray-600">${
                                  flight.departure.airport
                                }</p>
                            </div>
                            <div class="text-center">
                                <p class="text-sm text-gray-600">${
                                  flight.duration
                                }</p>
                                <div class="flex items-center justify-center my-2">
                                    <div class="h-px bg-gray-300 flex-1"></div>
                                    <div class="w-2 h-2 bg-primary rounded-full mx-2"></div>
                                    <div class="h-px bg-gray-300 flex-1"></div>
                                </div>
                                <p class="text-sm text-gray-600">${
                                  flight.stops === 0
                                    ? "Non-stop"
                                    : flight.stops +
                                      " stop" +
                                      (flight.stops > 1 ? "s" : "")
                                }</p>
                            </div>
                            <div class="text-right md:text-left lg:text-right">
                                <p class="text-2xl font-bold text-gray-900">${
                                  flight.arrival.time
                                }</p>
                                <p class="text-sm text-gray-600">${
                                  flight.arrival.airport
                                }</p>
                            </div>
                        </div>
                        
                        <div class="flex items-center space-x-4 text-sm">
                            <span class="flex items-center">
                                <span class="text-yellow-400 mr-1">★</span>
                                ${flight.rating}
                            </span>
                            <span class="text-gray-600">${
                              flight.aircraft
                            }</span>
                        </div>
                    </div>
                    
                    <div class="lg:ml-6 mt-4 lg:mt-0 text-center lg:text-right">
                        <p class="text-3xl font-bold text-primary mb-2">$${
                          flight.price
                        }</p>
                        <p class="text-sm text-gray-600 mb-4">per person</p>
                        <button onclick="selectFlight(${flight.id})" 
                                class="bg-secondary text-white px-6 py-2 rounded-lg font-semibold hover:bg-emerald-600 transition-colors">
                            Select Flight
                        </button>
                    </div>
                </div>
            </div>
        `
      )
      .join("");
  }

  getSortedFlights() {
    const flights = [...flightResults];

    switch (this.sortBy) {
      case "price":
        return flights.sort((a, b) => a.price - b.price);
      case "duration":
        return flights.sort((a, b) => a.durationMinutes - b.durationMinutes);
      case "rating":
        return flights.sort((a, b) => b.rating - a.rating);
      default:
        return flights;
    }
  }

  hideAllPages() {
    const pages = [
      "searchPage",
      "resultsPage",
      "checkoutPage",
      "confirmationPage",
    ];
    pages.forEach((pageId) => {
      const page = document.getElementById(pageId);
      if (page) {
        page.classList.add("hidden");
        page.classList.remove("fade-in");
      }
    });
  }

  showLoadingSpinner() {
    document.getElementById("loadingSpinner").classList.remove("hidden");
  }

  hideLoadingSpinner() {
    document.getElementById("loadingSpinner").classList.add("hidden");
  }
}

// Global functions
function goToSearch() {
  app.hideAllPages();
  document.getElementById("searchPage").classList.remove("hidden");
  document.getElementById("searchPage").classList.add("fade-in");
  app.currentView = "search";
}

function sortFlights(sortType) {
  // Update active sort button
  document.querySelectorAll('[id^="sort"]').forEach((btn) => {
    btn.classList.remove("bg-primary", "text-white");
    btn.classList.add("border-gray-300");
  });

  const activeBtn = document.getElementById(
    `sort${sortType.charAt(0).toUpperCase() + sortType.slice(1)}`
  );
  activeBtn.classList.add("bg-primary", "text-white");
  activeBtn.classList.remove("border-gray-300");

  app.sortBy = sortType;
  app.renderFlights();
}

function selectFlight(flightId) {
  app.selectedFlight = flightResults.find((flight) => flight.id === flightId);
  bookingFlow.showCheckout();
}

// Initialize the app
const app = new TravelApp();
