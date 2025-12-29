// script.js — recharge flow + plan explorer
(() => {
  // ======= BASIC ELEMENTS =======
  const steps = {
    1: document.getElementById("step-1"),
    2: document.getElementById("step-2"),
    3: document.getElementById("step-3"),
    4: document.getElementById("step-4"),
  };

  const rechargeFlow = document.getElementById("recharge-flow");
  const explorePage = document.getElementById("explore-page");
  const navRecharge = document.getElementById("nav-recharge");
  const navExplore = document.getElementById("nav-explore");

  // nav buttons
  const to2 = document.getElementById("to-step-2");
  const to3 = document.getElementById("to-step-3");
  const to4 = document.getElementById("to-step-4");
  const backTo1 = document.getElementById("back-to-1");
  const backTo2 = document.getElementById("back-to-2");
  const backTo3 = document.getElementById("back-to-3");
  const startNew = document.getElementById("start-new");

  // step1
  const mobileInput = document.getElementById("mobile");
  const error1 = document.getElementById("error-step-1");

  // step2
  const operatorSelect = document.getElementById("operator-select");
  const planSearch = document.getElementById("plan-search");
  const plansList = document.getElementById("plans-list");
  const error2 = document.getElementById("error-step-2");

  // step3
  const summaryMobile = document.getElementById("summary-mobile");
  const summaryPlan = document.getElementById("summary-plan");
  const displayFinal = document.getElementById("display-final");
  const paymentMethod = document.getElementById("payment-method");
  const paymentInputs = document.getElementById("payment-inputs");
  const error3 = document.getElementById("error-step-3");

  // step4
  const txnIdEl = document.getElementById("txn-id");
  const resMobile = document.getElementById("res-mobile");
  const resPlan = document.getElementById("res-plan");
  const resFinal = document.getElementById("res-final");
  const resPromo = document.getElementById("res-promo");

  // explore page
  const explorePlansEl = document.getElementById("explore-plans");
  const exploreSearch = document.getElementById("explore-search");
  const opTabs = document.querySelectorAll(".op-tab");

  // ======= STATE =======
  let state = {
    mobile: "",
    operator: "",
    plan: null,
    amount: 0,
    final: 0,
  };

  // ======= MANY SAMPLE PLANS (20+ TOTAL) =======
  const SAMPLE_PLANS = [
    // Jio
    { id: "jio-199", operator: "Jio", name: "1.5GB/day + Unlimited", price: 199, validity: "23 days", type: "Prepaid" },
    { id: "jio-239", operator: "Jio", name: "1.5GB/day + Unlimited", price: 239, validity: "28 days", type: "Prepaid" },
    { id: "jio-299", operator: "Jio", name: "2GB/day + Unlimited", price: 299, validity: "28 days", type: "Prepaid" },
    { id: "jio-666", operator: "Jio", name: "1.5GB/day + OTT", price: 666, validity: "84 days", type: "Long-term" },
    { id: "jio-749", operator: "Jio", name: "2GB/day + OTT", price: 749, validity: "84 days", type: "Long-term" },
    { id: "jio-top-50", operator: "Jio", name: "Topup ₹50 Talktime", price: 50, validity: "Topup", type: "Topup" },

    // Airtel
    { id: "air-179", operator: "Airtel", name: "2GB lump sum + Calls", price: 179, validity: "28 days", type: "Prepaid" },
    { id: "air-199", operator: "Airtel", name: "1GB/day + Unlimited", price: 199, validity: "24 days", type: "Prepaid" },
    { id: "air-265", operator: "Airtel", name: "1.5GB/day + Unlimited", price: 265, validity: "28 days", type: "Prepaid" },
    { id: "air-449", operator: "Airtel", name: "2GB/day + OTT", price: 449, validity: "28 days", type: "OTT Pack" },
    { id: "air-719", operator: "Airtel", name: "1.5GB/day + Unlimited", price: 719, validity: "84 days", type: "Long-term" },
    { id: "air-top-100", operator: "Airtel", name: "Topup ₹100 Talktime", price: 100, validity: "Topup", type: "Topup" },

    // Vodafone Idea
    { id: "vi-199", operator: "Vodafone Idea", name: "1.5GB/day + Unlimited", price: 199, validity: "21 days", type: "Prepaid" },
    { id: "vi-269", operator: "Vodafone Idea", name: "1.5GB/day + Night Data", price: 269, validity: "28 days", type: "Prepaid" },
    { id: "vi-299", operator: "Vodafone Idea", name: "2GB/day + Binge All Night", price: 299, validity: "28 days", type: "Prepaid" },
    { id: "vi-839", operator: "Vodafone Idea", name: "2GB/day + Weekend Data", price: 839, validity: "84 days", type: "Long-term" },
    { id: "vi-1066", operator: "Vodafone Idea", name: "2.5GB/day + OTT", price: 1066, validity: "84 days", type: "OTT Pack" },
    { id: "vi-top-20", operator: "Vodafone Idea", name: "Topup ₹20 Talktime", price: 20, validity: "Topup", type: "Topup" },

    // BSNL
    { id: "bsnl-99", operator: "BSNL", name: "Voice + 200MB", price: 99, validity: "18 days", type: "Prepaid" },
    { id: "bsnl-147", operator: "BSNL", name: "10GB Data + Calls", price: 147, validity: "30 days", type: "Data Pack" },
    { id: "bsnl-247", operator: "BSNL", name: "2GB/day + Calls", price: 247, validity: "30 days", type: "Prepaid" },
    { id: "bsnl-429", operator: "BSNL", name: "1GB/day + Unlimited", price: 429, validity: "81 days", type: "Long-term" },
    { id: "bsnl-997", operator: "BSNL", name: "3GB/day + OTT", price: 997, validity: "90 days", type: "OTT Pack" },
    { id: "bsnl-top-50", operator: "BSNL", name: "Topup ₹50 Talktime", price: 50, validity: "Topup", type: "Topup" },
  ];

  let plans = [...SAMPLE_PLANS];

  // ======= HELPERS =======
  function showStep(n) {
    Object.values(steps).forEach((el) => el.classList.add("hidden"));
    steps[n].classList.remove("hidden");
    document.querySelectorAll("nav.steps .step").forEach((el) => {
      el.style.opacity = el.dataset.step == n ? "1" : "0.6";
    });
  }

  function validateMobile(m) {
    return /^[6-9]\d{9}$/.test(m);
  }

  function populateOperators() {
    const ops = Array.from(new Set(plans.map((p) => p.operator))).sort();
    operatorSelect.innerHTML =
      '<option value="">All operators</option>' +
      ops.map((o) => `<option value="${o}">${o}</option>`).join("");
  }

  function renderPlans(list) {
    if (!list.length) {
      plansList.innerHTML = '<div class="muted small">No plans found</div>';
      return;
    }
    plansList.innerHTML = list
      .map(
        (p) => `
      <div class="plan-card" data-id="${p.id}">
        <div><strong>${p.operator}</strong></div>
        <div>${p.name}</div>
        <div class="small muted">₹${p.price} • ${p.validity} • ${p.type}</div>
      </div>`
      )
      .join("");

    plansList.querySelectorAll(".plan-card").forEach((card) => {
      card.addEventListener("click", () => {
        plansList.querySelectorAll(".plan-card").forEach((c) => c.classList.remove("selected"));
        card.classList.add("selected");
        const plan = plans.find((x) => x.id === card.dataset.id);
        state.plan = plan;
        state.operator = plan.operator;
        state.amount = plan.price;
        state.final = plan.price;
      });
    });
  }

  function loadPlans() {
    populateOperators();
    renderPlans(plans);
    renderExplorePlans(); // also fill explore page
  }

  // ======= EXPLORE PAGE RENDERING =======
  function renderExplorePlans(activeOp = "", searchTerm = "") {
    let list = [...plans];
    if (activeOp) list = list.filter((p) => p.operator === activeOp);
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q) ||
          p.validity.toLowerCase().includes(q)
      );
    }

    if (!list.length) {
      explorePlansEl.innerHTML = '<div class="muted small">No plans match this filter.</div>';
      return;
    }

    explorePlansEl.innerHTML = list
      .map(
        (p) => `
      <div class="plan-card">
        <div><strong>${p.operator}</strong></div>
        <div>${p.name}</div>
        <div class="small muted">₹${p.price} • ${p.validity} • ${p.type}</div>
      </div>`
      )
      .join("");
  }

  // ======= TOP LEVEL VIEW SWITCH =======
  function showView(view) {
    if (view === "explore") {
      rechargeFlow.classList.add("hidden");
      explorePage.classList.remove("hidden");
      navExplore.classList.add("active");
      navRecharge.classList.remove("active");
    } else {
      explorePage.classList.add("hidden");
      rechargeFlow.classList.remove("hidden");
      navRecharge.classList.add("active");
      navExplore.classList.remove("active");
    }
  }

  navRecharge.addEventListener("click", () => showView("recharge"));
  navExplore.addEventListener("click", () => showView("explore"));

  // ======= FILTERS (STEP 2) =======
  operatorSelect.addEventListener("change", () => {
    const op = operatorSelect.value;
    const filtered = op ? plans.filter((p) => p.operator === op) : plans;
    renderPlans(filtered);
  });

  planSearch.addEventListener("input", () => {
    const q = planSearch.value.trim().toLowerCase();
    const filtered = plans.filter(
      (p) => p.name.toLowerCase().includes(q) || p.type.toLowerCase().includes(q)
    );
    renderPlans(filtered);
  });

  // ======= EXPLORE FILTERS =======
  opTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      opTabs.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const op = btn.dataset.op;
      renderExplorePlans(op, exploreSearch.value.trim());
    });
  });

  exploreSearch.addEventListener("input", () => {
    const activeBtn = document.querySelector(".op-tab.active");
    const op = activeBtn ? activeBtn.dataset.op : "";
    renderExplorePlans(op, exploreSearch.value.trim());
  });

  // ======= STEP FLOW EVENTS =======
  to2.addEventListener("click", () => {
    const m = mobileInput.value.trim();
    error1.textContent = "";
    if (!validateMobile(m)) {
      error1.textContent = "Enter valid 10-digit Indian mobile starting with 6-9.";
      return;
    }
    state.mobile = m;
    showStep(2);
  });

  backTo1.addEventListener("click", () => showStep(1));

  to3.addEventListener("click", () => {
    error2.textContent = "";
    if (!state.plan) {
      error2.textContent = "Please select a plan.";
      return;
    }
    summaryMobile.textContent = state.mobile;
    summaryPlan.textContent = `${state.plan.operator} — ${state.plan.name} (₹${state.plan.price})`;
    state.final = state.amount;
    displayFinal.textContent = state.final.toFixed(2);
    showStep(3);
  });

  backTo2.addEventListener("click", () => showStep(2));

  // payment method dynamic inputs
  paymentMethod.addEventListener("change", () => {
    const type = paymentMethod.value;
    paymentInputs.innerHTML = "";
    if (!type) return paymentInputs.classList.add("hidden");
    paymentInputs.classList.remove("hidden");
    if (type === "upi") {
      paymentInputs.innerHTML = `<label>Enter UPI ID</label>
        <input id="upi-id" placeholder="e.g. yourname@upi" />`;
    } else if (type === "card") {
      paymentInputs.innerHTML = `<label>Enter Card Number</label>
        <input id="card-num" maxlength="16" placeholder="e.g. 4111111111111111" />`;
    } else if (type === "wallet") {
      paymentInputs.innerHTML = `<label>Wallet ID</label>
        <input id="wallet-id" placeholder="e.g. Paytm/PhonePe wallet" />`;
    }
  });

  // STEP 3 -> STEP 4 (simulate payment + backend + MongoDB)
  to4.addEventListener("click", async () => {
    error3.textContent = "";
    const method = paymentMethod.value;
    if (!method) {
      error3.textContent = "Please choose a payment method.";
      return;
    }

    let paymentValue = "";
    if (method === "upi") paymentValue = document.getElementById("upi-id")?.value;
    if (method === "card") paymentValue = document.getElementById("card-num")?.value;
    if (method === "wallet") paymentValue = document.getElementById("wallet-id")?.value;
    if (!paymentValue) {
      error3.textContent = "Please enter your payment details.";
      return;
    }

    to4.textContent = "Processing...";
    to4.disabled = true;

    try {
      const res = await fetch("http://localhost:3000/api/recharge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mobile: state.mobile,
          operator: state.operator,
          plan: state.plan.name,
          amount: state.amount,
          paymentMethod: method,
          paymentInfo: paymentValue,
        }),
      });

      const data = await res.json().catch(() => ({}));
      const txnId =
        data.txnId || "TXN-" + Math.random().toString(36).substr(2, 8).toUpperCase();

      txnIdEl.textContent = txnId;
      resMobile.textContent = state.mobile;
      resPlan.textContent = `${state.plan.operator} • ${state.plan.name}`;
      resFinal.textContent = state.final.toFixed(2);
      resPromo.textContent = "—";

      showStep(4);
    } catch (err) {
      error3.textContent = "Payment failed. Try again.";
    }

    to4.textContent = "Pay Now";
    to4.disabled = false;
  });

  backTo3.addEventListener("click", () => showStep(3));

  startNew.addEventListener("click", () => {
    state = { mobile: "", operator: "", plan: null, amount: 0, final: 0 };
    mobileInput.value = "";
    plansList.querySelectorAll(".plan-card").forEach((c) => c.classList.remove("selected"));
    showStep(1);
  });

  // ======= INIT =======
  loadPlans();
  showStep(1);
  showView("recharge");
})();
