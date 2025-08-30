// Autocomplete functionality for city/country search
class AutocompleteManager {
  constructor() {
    this.cities = [
      { name: "New York", country: "United States", code: "NYC" },
      { name: "Los Angeles", country: "United States", code: "LAX" },
      { name: "Chicago", country: "United States", code: "ORD" },
      { name: "Miami", country: "United States", code: "MIA" },
      { name: "San Francisco", country: "United States", code: "SFO" },
      { name: "Las Vegas", country: "United States", code: "LAS" },
      { name: "Seattle", country: "United States", code: "SEA" },
      { name: "Boston", country: "United States", code: "BOS" },
      { name: "London", country: "United Kingdom", code: "LHR" },
      { name: "Paris", country: "France", code: "CDG" },
      { name: "Tokyo", country: "Japan", code: "NRT" },
      { name: "Dubai", country: "United Arab Emirates", code: "DXB" },
      { name: "Singapore", country: "Singapore", code: "SIN" },
      { name: "Hong Kong", country: "Hong Kong", code: "HKG" },
      { name: "Sydney", country: "Australia", code: "SYD" },
      { name: "Melbourne", country: "Australia", code: "MEL" },
      { name: "Toronto", country: "Canada", code: "YYZ" },
      { name: "Vancouver", country: "Canada", code: "YVR" },
      { name: "Amsterdam", country: "Netherlands", code: "AMS" },
      { name: "Frankfurt", country: "Germany", code: "FRA" },
      { name: "Rome", country: "Italy", code: "FCO" },
      { name: "Madrid", country: "Spain", code: "MAD" },
      { name: "Barcelona", country: "Spain", code: "BCN" },
      { name: "Istanbul", country: "Turkey", code: "IST" },
      { name: "Mumbai", country: "India", code: "BOM" },
      { name: "Delhi", country: "India", code: "DEL" },
      { name: "Bangkok", country: "Thailand", code: "BKK" },
      { name: "Seoul", country: "South Korea", code: "ICN" },
      { name: "Beijing", country: "China", code: "PEK" },
      { name: "Shanghai", country: "China", code: "PVG" },
      { name: "São Paulo", country: "Brazil", code: "GRU" },
      { name: "Mexico City", country: "Mexico", code: "MEX" },
      { name: "Cairo", country: "Egypt", code: "CAI" },
      { name: "Johannesburg", country: "South Africa", code: "JNB" },
      { name: "Lagos", country: "Nigeria", code: "LOS" },
      { name: "Casablanca", country: "Morocco", code: "CMN" },
    ];

    this.init();
  }

  init() {
    this.setupAutocomplete("fromCity", "fromSuggestions");
    this.setupAutocomplete("toCity", "toSuggestions");
  }

  setupAutocomplete(inputId, suggestionsId) {
    const input = document.getElementById(inputId);
    const suggestions = document.getElementById(suggestionsId);

    if (!input || !suggestions) return;

    input.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase().trim();

      if (query.length < 2) {
        suggestions.classList.add("hidden");
        return;
      }

      const matches = this.cities
        .filter(
          (city) =>
            city.name.toLowerCase().includes(query) ||
            city.country.toLowerCase().includes(query) ||
            city.code.toLowerCase().includes(query)
        )
        .slice(0, 8);

      if (matches.length > 0) {
        this.renderSuggestions(matches, suggestions, input);
        suggestions.classList.remove("hidden");
      } else {
        suggestions.classList.add("hidden");
      }
    });

    input.addEventListener("blur", () => {
      // Delay hiding to allow click on suggestions
      setTimeout(() => {
        suggestions.classList.add("hidden");
      }, 200);
    });

    input.addEventListener("focus", (e) => {
      const query = e.target.value.toLowerCase().trim();
      if (query.length >= 2) {
        const matches = this.cities
          .filter(
            (city) =>
              city.name.toLowerCase().includes(query) ||
              city.country.toLowerCase().includes(query) ||
              city.code.toLowerCase().includes(query)
          )
          .slice(0, 8);

        if (matches.length > 0) {
          this.renderSuggestions(matches, suggestions, input);
          suggestions.classList.remove("hidden");
        }
      }
    });
  }

  renderSuggestions(matches, container, input) {
    container.innerHTML = matches
      .map(
        (city) => `
            <div class="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                 onclick="selectCity('${city.name}', '${city.code}', '${input.id}', '${container.id}')">
                <div class="flex justify-between items-center">
                    <div>
                        <p class="font-medium text-gray-900">${city.name}</p>
                        <p class="text-sm text-gray-600">${city.country}</p>
                    </div>
                    <span class="text-sm font-mono text-gray-500">${city.code}</span>
                </div>
            </div>
        `
      )
      .join("");
  }
}

// Global function to select a city from suggestions
function selectCity(cityName, cityCode, inputId, suggestionsId) {
  const input = document.getElementById(inputId);
  const suggestions = document.getElementById(suggestionsId);

  if (input) {
    input.value = `${cityName} (${cityCode})`;
  }

  if (suggestions) {
    suggestions.classList.add("hidden");
  }
}

// Initialize autocomplete when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new AutocompleteManager();
});
