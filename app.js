(function () {
  "use strict";

  const STORAGE_KEY = "lunchbox_restaurants";

  const restaurantInput = document.getElementById("restaurantInput");
  const addForm = document.getElementById("addForm");
  const restaurantList = document.getElementById("restaurantList");
  const pickBtn = document.getElementById("pickBtn");
  const resultText = document.getElementById("resultText");
  const countEl = document.getElementById("count");
  const emptyState = document.getElementById("emptyState");

  let restaurants = loadRestaurants();

  function loadRestaurants() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  function saveRestaurants() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(restaurants));
  }

  function render() {
    restaurantList.innerHTML = "";
    restaurants.forEach(function (name, index) {
      const li = document.createElement("li");
      li.dataset.index = index;

      const span = document.createElement("span");
      span.textContent = name;

      const removeBtn = document.createElement("button");
      removeBtn.className = "remove-btn";
      removeBtn.setAttribute("aria-label", "Remove " + name);
      removeBtn.innerHTML = "&times;";
      removeBtn.addEventListener("click", function () {
        removeRestaurant(index);
      });

      li.appendChild(span);
      li.appendChild(removeBtn);
      restaurantList.appendChild(li);
    });

    countEl.textContent = "(" + restaurants.length + ")";
    pickBtn.disabled = restaurants.length === 0;

    if (restaurants.length === 0) {
      emptyState.classList.remove("hidden");
      resultText.textContent = "Add restaurants below";
      resultText.classList.remove("picked");
    } else {
      emptyState.classList.add("hidden");
    }
  }

  function addRestaurant(name) {
    const trimmed = name.trim();
    if (!trimmed) return;

    restaurants.push(trimmed);
    saveRestaurants();
    render();
  }

  function removeRestaurant(index) {
    restaurants.splice(index, 1);
    saveRestaurants();
    render();
  }

  function pickRandom() {
    if (restaurants.length === 0) return;

    pickBtn.disabled = true;
    resultText.classList.remove("picked");
    resultText.classList.add("spinning");

    let ticks = 0;
    const totalTicks = 15;
    const interval = setInterval(function () {
      const randomIndex = Math.floor(Math.random() * restaurants.length);
      resultText.textContent = restaurants[randomIndex];
      ticks++;

      if (ticks >= totalTicks) {
        clearInterval(interval);
        const finalIndex = Math.floor(Math.random() * restaurants.length);
        const picked = restaurants[finalIndex];

        resultText.textContent = picked;
        resultText.classList.remove("spinning");
        resultText.classList.add("picked");
        pickBtn.disabled = false;

        // Highlight the picked item in the list
        var items = restaurantList.querySelectorAll("li");
        items.forEach(function (li) { li.classList.remove("highlight"); });
        if (items[finalIndex]) {
          items[finalIndex].classList.add("highlight");
          items[finalIndex].scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }
    }, 80);
  }

  // Event listeners
  addForm.addEventListener("submit", function (e) {
    e.preventDefault();
    addRestaurant(restaurantInput.value);
    restaurantInput.value = "";
    restaurantInput.focus();
  });

  pickBtn.addEventListener("click", pickRandom);

  // Initial render
  render();
})();
