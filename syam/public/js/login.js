frappe.ready(() => {
    if (window.location.pathname !== "/login") return;

    const card = document.querySelector(".page-card");
    if (!card) return;

    const header = document.createElement("div");
    header.innerHTML = `
        <div style="text-align:center">
            <img src="/assets/syam/images/syam-logo.png" class="syam-logo">
            <div class="syam-title">SYAM</div>
            <div class="syam-subtitle">ERPNext</div>
        </div>
    `;

    card.prepend(header);

    // Add icons
    document.querySelectorAll(".form-control").forEach((el, i) => {
        const icon = document.createElement("span");
        icon.className = "input-icon";
        icon.innerHTML = i === 0 ? "👤" : "🔒";
        el.parentElement.style.position = "relative";
        el.parentElement.appendChild(icon);
    });

    document.title = "SYAM – ERPNext Login";
});
