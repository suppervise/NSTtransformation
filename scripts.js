document.addEventListener("DOMContentLoaded", function() {
    const accordionBtns = document.querySelectorAll(".accordion-btn");

    accordionBtns.forEach(btn => {
        btn.addEventListener("click", function() {
            // Toggle active class on the button
            this.classList.toggle("active");

            // Get the panel
            const panel = this.nextElementSibling;

            // Toggle the panel
            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
                panel.classList.remove("show");
            } else {
                // Close all other panels first
                accordionBtns.forEach(otherBtn => {
                    if (otherBtn !== this) {
                        otherBtn.classList.remove("active");
                        otherBtn.nextElementSibling.style.maxHeight = null;
                        otherBtn.nextElementSibling.classList.remove("show");
                    }
                });
                // Open the clicked panel
                panel.style.maxHeight = panel.scrollHeight + "px";
                panel.classList.add("show");
            }
        });
    });

    // Automatically open the first accordion
    if (accordionBtns.length > 0) {
        const firstBtn = accordionBtns[0];
        firstBtn.classList.add("active");
        const firstPanel = firstBtn.nextElementSibling;
        firstPanel.style.maxHeight = firstPanel.scrollHeight + "px";
        firstPanel.classList.add("show");
    }
});