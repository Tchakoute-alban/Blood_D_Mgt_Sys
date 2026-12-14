"use strict";

// Show a demo confirmation after a valid donor form is submitted.
const donorForm = document.querySelector("#donor-form");

if (donorForm) {
  const formFeedback = document.querySelector("#form-feedback");

  donorForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formFeedback.textContent =
      "Thank you for registering. This is a demo, so your information has not been saved.";
    formFeedback.hidden = false;
  });
}

// Filter and edit the sample stock cards on the dashboard.
const stockDashboard = document.querySelector(".stock-dashboard");

if (stockDashboard) {
  const groupFilter = document.querySelector("#stock-group-filter");
  const statusFilter = document.querySelector("#stock-status-filter");
  const addForm = document.querySelector("#add-stock-form");
  const newGroup = document.querySelector("#new-stock-group");
  const newStatus = document.querySelector("#new-stock-status");
  const stockFeedback = document.querySelector("#stock-feedback");
  const emptyMessage = document.querySelector("#stock-empty");

  const statusLabels = {
    full: "Full",
    half: "50% left",
    low: "5% left",
  };

  function applyStockFilters() {
    const selectedGroup = groupFilter.value;
    const selectedStatus = statusFilter.value;
    let visibleCount = 0;

    stockDashboard.querySelectorAll(".stock-card").forEach((card) => {
      const groupMatches =
        selectedGroup === "all" || card.dataset.bloodGroup === selectedGroup;
      const statusMatches =
        selectedStatus === "all" || card.dataset.stockStatus === selectedStatus;

      card.hidden = !(groupMatches && statusMatches);
      if (!card.hidden) visibleCount += 1;
    });

    emptyMessage.hidden = visibleCount > 0;
  }

  function makeStockCard(group, status) {
    const card = document.createElement("article");
    card.className = "stock-card";
    card.dataset.bloodGroup = group;
    card.dataset.stockStatus = status;

    const heading = document.createElement("h3");
    heading.textContent = group.replace("-", "−");

    const indicator = document.createElement("span");
    indicator.className = `stock-circle stock-${status}`;
    indicator.setAttribute("role", "img");
    indicator.setAttribute("aria-label", `${statusLabels[status]} stock`);

    const statusText = document.createElement("p");
    statusText.textContent = statusLabels[status];

    const removeButton = document.createElement("button");
    removeButton.className = "remove-stock-button";
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove ${group} stock item`);

    card.append(heading, indicator, statusText, removeButton);
    return card;
  }

  groupFilter.addEventListener("change", applyStockFilters);
  statusFilter.addEventListener("change", applyStockFilters);

  addForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const group = newGroup.value;
    const status = newStatus.value;
    const alreadyExists = Array.from(stockDashboard.querySelectorAll(".stock-card"))
      .some((card) => card.dataset.bloodGroup === group);

    if (alreadyExists) {
      stockFeedback.textContent =
        `${group} is already on the dashboard. Remove it before adding it again.`;
      return;
    }

    stockDashboard.append(makeStockCard(group, status));
    addForm.reset();
    groupFilter.value = "all";
    statusFilter.value = "all";
    applyStockFilters();
    stockFeedback.textContent = `${group} demo stock item added.`;
  });

  stockDashboard.addEventListener("click", (event) => {
    const removeButton = event.target.closest(".remove-stock-button");
    if (!removeButton) return;

    const card = removeButton.closest(".stock-card");
    const group = card.dataset.bloodGroup;
    card.remove();
    applyStockFilters();
    stockFeedback.textContent = `${group} demo stock item removed.`;
  });

  applyStockFilters();
}
