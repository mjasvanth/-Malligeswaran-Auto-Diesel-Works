// Booking page enhancements that also work when the page is opened directly
// from the local file system, where module loading may be restricted.
(() => {
  const form = document.getElementById("bookingForm");
  const serviceSelect = form?.elements.serviceType;
  if (serviceSelect) {
    const services = ["Engine Diagnostics", "Scan Tool Diagnostics", "Sensor Testing", "Sensor Wiring"];
    const general = Array.from(serviceSelect.options).find(item => item.value === "General Service");
    let insertAfter = general;
    services.forEach(serviceName => {
      if (Array.from(serviceSelect.options).some(option => option.value === serviceName)) return;
      const option = document.createElement("option");
      option.value = serviceName;
      option.textContent = serviceName;
      serviceSelect.insertBefore(option, insertAfter?.nextSibling || null);
      insertAfter = option;
    });
  }

  const bookingIntro = document.querySelector(".booking-grid > div");
  if (!bookingIntro || document.getElementById("bookingDiagnosticsInfo")) return;
  const diagnostics = document.createElement("section");
  diagnostics.id = "bookingDiagnosticsInfo";
  diagnostics.className = "booking-diagnostics-info";
  diagnostics.innerHTML = `
    <div class="booking-diagnostics-images">
      <img src="assets/ecu.png" alt="ECU scan tool diagnostics">
      <img src="assets/engine.png" alt="Engine and sensor testing">
    </div>
    <span class="eyebrow">ENGINE DIAGNOSTICS AVAILABLE</span>
    <h3>Scan, clear and verify the fault</h3>
    <p>Select <b>Engine Diagnostics</b> in the service list for scan-tool support.</p>
    <ul>
      <li>Read ECU fault codes and live data</li>
      <li>Clear resolved fault codes</li>
      <li>Test engine sensors and verify repairs</li>
    </ul>`;
  bookingIntro.append(diagnostics);
})();
