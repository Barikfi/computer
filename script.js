document.addEventListener("DOMContentLoaded", () => {
  // 1. Font Size Accessibility Controls
  let currentFontSize = 16;
  const root = document.documentElement;

  document.getElementById("font-inc").addEventListener("click", () => {
    if (currentFontSize < 20) {
      currentFontSize += 1;
      root.style.setProperty("--base-font-size", `${currentFontSize}px`);
    }
  });

  document.getElementById("font-dec").addEventListener("click", () => {
    if (currentFontSize > 13) {
      currentFontSize -= 1;
      root.style.setProperty("--base-font-size", `${currentFontSize}px`);
    }
  });

  document.getElementById("font-reset").addEventListener("click", () => {
    currentFontSize = 16;
    root.style.setProperty("--base-font-size", "16px");
  });

  // 2. Bilingual Toggle (English / Bengali)
  const translations = {
    en: {
      portalTitle: "CMO Public Grievance & Outreach Portal",
      portalSubtitle: "Direct Citizen Connect & Redressal System",
      navServices: "Services",
      navLodge: "Lodge Grievance",
      navTrack: "Track Status",
      navHelpline: "Helpline",
      heroBadge: "Citizen-Centric Governance",
      heroHeading: "Your Voice, Directly Heard by the Chief Minister's Office",
      heroDesc:
        "Register your grievances, request public welfare assistance, or track the real-time resolution status of your submitted applications from anywhere.",
      btnRegister: "Register a Grievance",
      btnTrack: "Track Application",
      tollFreeLabel: "Toll-Free Helpline:",
      statReceived: "Grievances Received",
      statResolved: "Successfully Resolved",
      statDistricts: "Districts Covered",
      statDepts: "Connected Departments",
      howTitle: "How Citizen Redressal Works",
      formLodgeTitle: "Lodge a New Grievance",
      formTrackTitle: "Track Grievance Status"
    },
    bn: {
      portalTitle: "মুখ্যমন্ত্রীর দপ্তর জন অভিযোগ ও পরিষেবা পোর্টাল",
      portalSubtitle: "সরাসরি নাগরিক সংযোগ ও সমাধান ব্যবস্থা",
      navServices: "পরিষেবা",
      navLodge: "অভিযোগ জানান",
      navTrack: "স্থিতি জানুন",
      navHelpline: "হেল্পলাইন",
      heroBadge: "নাগরিক-কেন্দ্রিক সুশাসন",
      heroHeading: "আপনার কথা সরাসরি পৌঁছে দিন মুখ্যমন্ত্রীর দপ্তরে",
      heroDesc:
        "যেকোনো স্থান থেকে আপনার অভিযোগ নথিভুক্ত করুন, জনকল্যাণমূলক সহায়তার আবেদন করুন এবং আবেদনের বর্তমান অবস্থা যাচাই করুন।",
      btnRegister: "অভিযোগ নথিভুক্ত করুন",
      btnTrack: "আবেদনের স্থিতি দেখুন",
      tollFreeLabel: "টোল-ফ্রি হেল্পলাইন:",
      statReceived: "মোট প্রাপ্ত অভিযোগ",
      statResolved: "সফলভাবে সমাধানকৃত",
      statDistricts: "অন্তর্ভুক্ত জেলা",
      statDepts: "সংযুক্ত দপ্তর",
      howTitle: "কীভাবে অভিযোগের সমাধান হয়",
      formLodgeTitle: "নতুন অভিযোগ নথিভুক্ত করুন",
      formTrackTitle: "অভিযোগের বর্তমান অবস্থা জানুন"
    }
  };

  let currentLang = "en";
  const langToggleBtn = document.getElementById("lang-toggle");

  langToggleBtn.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "bn" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (translations[currentLang][key]) {
        el.textContent = translations[currentLang][key];
      }
    });
  });

  // 3. Animated Counters
  const counters = document.querySelectorAll(".stat-number");
  counters.forEach((counter) => {
    const target = Number(counter.getAttribute("data-target"));
    const duration = 1200;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = Math.ceil(target / steps);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = target.toLocaleString("en-IN") + "+";
        clearInterval(timer);
      } else {
        counter.textContent = current.toLocaleString("en-IN");
      }
    }, stepTime);
  });

  // 4. Local Docket Storage & Form Handling
  const sampleDockets = {
    "CMO-2026-84920": {
      name: "Sample Applicant",
      district: "Paschim Bardhaman",
      category: "Civic Infrastructure & Roads",
      status: "Forwarded to District Magistrate Office for Field Verification",
      date: "2026-12-01"
    }
  };

  const grievanceForm = document.getElementById("grievance-form");
  const submitFeedback = document.getElementById("submit-feedback");

  grievanceForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("citizen-name").value.trim();
    const district = document.getElementById("district").value;
    const category = document.getElementById("category").value;

    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const docketId = `CMO-2026-${randomNum}`;

    sampleDockets[docketId] = {
      name,
      district,
      category,
      status: "Registered & Assigned to Nodal Officer",
      date: new Date().toISOString().split("T")[0]
    };

    submitFeedback.classList.remove("hidden", "error");
    submitFeedback.innerHTML = `
      <strong>Grievance Registered Successfully!</strong><br/>
      Your Docket ID is <strong>${docketId}</strong>.<br/>
      Please save this number to track your resolution status.
    `;

    document.getElementById("docket-id").value = docketId;
    grievanceForm.reset();
  });

  const trackForm = document.getElementById("track-form");
  const trackResult = document.getElementById("track-result");

  trackForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const docketInput = document.getElementById("docket-id").value.trim().toUpperCase();
    const record = sampleDockets[docketInput];

    trackResult.classList.remove("hidden");
    if (record) {
      trackResult.classList.remove("error");
      trackResult.innerHTML = `
        <strong>Docket ID:</strong> ${docketInput}<br/>
        <strong>Applicant:</strong> ${record.name} (${record.district})<br/>
        <strong>Category:</strong> ${record.category}<br/>
        <strong>Submitted On:</strong> ${record.date}<br/>
        <strong>Current Status:</strong> ${record.status}
      `;
    } else {
      trackResult.classList.add("error");
      trackResult.textContent =
        "No record found for that Docket ID. Please verify the number or register a new grievance.";
    }
  });
});