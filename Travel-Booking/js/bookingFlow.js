// Booking flow management
class BookingFlow {
  constructor() {
    this.bookingData = {
      passenger: {},
      payment: {},
      bookingReference: null,
    };
  }

  showCheckout() {
    app.hideAllPages();
    document.getElementById("checkoutPage").classList.remove("hidden");
    document.getElementById("checkoutPage").classList.add("fade-in");

    this.updateBookingSummary();
    app.currentView = "checkout";
  }

  updateBookingSummary() {
    const summaryContainer = document.getElementById("bookingSummary");
    const totalAmount = document.getElementById("totalAmount");

    if (!app.selectedFlight || !summaryContainer) return;

    const flight = app.selectedFlight;
    const basePrice = flight.price;
    const taxes = Math.round(basePrice * 0.12);
    const total = (basePrice + taxes) * app.searchData.passengers;

    summaryContainer.innerHTML = `
            <div class="space-y-3">
                <div class="border-b border-gray-200 pb-3">
                    <h4 class="font-semibold text-gray-900">${
                      flight.airline.name
                    }</h4>
                    <p class="text-sm text-gray-600">${flight.flightNumber}</p>
                    <p class="text-sm text-gray-600">${app.searchData.from} → ${
      app.searchData.to
    }</p>
                    <p class="text-sm text-gray-600">${formatDate(
                      app.searchData.date
                    )}</p>
                    <p class="text-sm text-gray-600">${
                      flight.departure.time
                    } - ${flight.arrival.time}</p>
                </div>
                
                <div class="space-y-2 text-sm">
                    <div class="flex justify-between">
                        <span>Base Price (${app.searchData.passengers}x)</span>
                        <span>$${(
                          basePrice * app.searchData.passengers
                        ).toLocaleString()}</span>
                    </div>
                    <div class="flex justify-between">
                        <span>Taxes & Fees</span>
                        <span>$${(
                          taxes * app.searchData.passengers
                        ).toLocaleString()}</span>
                    </div>
                </div>
            </div>
        `;

    if (totalAmount) {
      totalAmount.textContent = `$${total.toLocaleString()}`;
    }
  }

  validateForms() {
    const passengerForm = document.getElementById("passengerForm");
    const paymentForm = document.getElementById("paymentForm");

    const passengerInputs = passengerForm.querySelectorAll("input[required]");
    const paymentInputs = paymentForm.querySelectorAll("input[required]");

    let isValid = true;

    [...passengerInputs, ...paymentInputs].forEach((input) => {
      if (!input.value.trim()) {
        input.classList.add("border-error");
        isValid = false;
      } else {
        input.classList.remove("border-error");
      }
    });

    return isValid;
  }

  async processPayment() {
    if (!this.validateForms()) {
      alert("Please fill in all required fields");
      return;
    }

    app.showLoadingSpinner();

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 3000));

    app.hideLoadingSpinner();
    this.showConfirmation();
  }

  showConfirmation() {
    app.hideAllPages();
    document.getElementById("confirmationPage").classList.remove("hidden");
    document.getElementById("confirmationPage").classList.add("fade-in");

    this.bookingData.bookingReference = generateBookingReference();
    this.updateTicketDetails();
    app.currentView = "confirmation";
  }

  updateTicketDetails() {
    const ticketDetails = document.getElementById("ticketDetails");
    if (!ticketDetails || !app.selectedFlight) return;

    const flight = app.selectedFlight;
    const basePrice = flight.price;
    const taxes = Math.round(basePrice * 0.12);
    const total = (basePrice + taxes) * app.searchData.passengers;

    ticketDetails.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <h4 class="font-semibold text-gray-900 mb-2">Flight Details</h4>
                    <p class="text-sm text-gray-600"><strong>Booking Reference:</strong> ${
                      this.bookingData.bookingReference
                    }</p>
                    <p class="text-sm text-gray-600"><strong>Flight:</strong> ${
                      flight.airline.name
                    } ${flight.flightNumber}</p>
                    <p class="text-sm text-gray-600"><strong>Route:</strong> ${
                      app.searchData.from
                    } → ${app.searchData.to}</p>
                    <p class="text-sm text-gray-600"><strong>Date:</strong> ${formatDate(
                      app.searchData.date
                    )}</p>
                    <p class="text-sm text-gray-600"><strong>Time:</strong> ${
                      flight.departure.time
                    } - ${flight.arrival.time}</p>
                    <p class="text-sm text-gray-600"><strong>Duration:</strong> ${
                      flight.duration
                    }</p>
                </div>
                <div>
                    <h4 class="font-semibold text-gray-900 mb-2">Booking Summary</h4>
                    <p class="text-sm text-gray-600"><strong>Passengers:</strong> ${
                      app.searchData.passengers
                    }</p>
                    <p class="text-sm text-gray-600"><strong>Total Paid:</strong> $${total.toLocaleString()}</p>
                    <p class="text-sm text-gray-600"><strong>Booking Date:</strong> ${new Date().toLocaleDateString()}</p>
                </div>
            </div>
        `;
  }

  downloadTicket() {
    // Simulate ticket download
    const ticketData = {
      bookingReference: this.bookingData.bookingReference,
      flight: app.selectedFlight,
      searchData: app.searchData,
      bookingDate: new Date().toISOString(),
    };

    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(ticketData, null, 2));
    const downloadAnchorNode = document.createElement("a");
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute(
      "download",
      `ticket-${this.bookingData.bookingReference}.json`
    );
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();

    // Show success message
  }
}

// Global functions for booking flow
async function processPayment() {
  await bookingFlow.processPayment();
}

function downloadTicket(event) {
  bookingFlow.downloadTicket();

  // Show success message
  const originalText = event.target.textContent;
  event.target.textContent = "Downloaded!";
  event.target.classList.add("bg-success");
  setTimeout(() => {
    event.target.textContent = originalText;
    event.target.classList.remove("bg-success");
  }, 2000);
}

// Initialize booking flow
const bookingFlow = new BookingFlow();
