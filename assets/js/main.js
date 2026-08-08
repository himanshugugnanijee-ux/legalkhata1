/* ============================================================
   LEGAL KHATA — Shared front-end behaviour
   Country persistence, enquiry popup, nav, FAQ, form UX.
   NOTE: Form submission here is a front-end simulation only.
   Wire /api/enquiry (or equivalent) to a real backend/email API
   (e.g. server-side Nodemailer, SendGrid, AWS SES) before going
   live. Never put SMTP credentials or API keys in this file.
   ============================================================ */

(function(){
  "use strict";

  var COUNTRIES = {
    india: {
      label: "India", flag: "🇮🇳", code: "IN",
      desc: "GST, Income Tax, Company Registration",
      services: [
        "GST Registration","GST Return Filing","Income Tax Return Filing",
        "Private Limited Company Registration","LLP Registration","One Person Company Registration",
        "MSME / Udyam Registration","FSSAI Registration","Trademark Registration",
        "TDS Return Filing","Digital Signature Certificate","ROC Annual Compliance",
        "Accounting & Bookkeeping","Payroll Services","Virtual CFO Services","Import Export Code (IE Code)"
      ]
    },
    australia: {
      label: "Australia", flag: "🇦🇺", code: "AU",
      desc: "ABN, GST, Pty Ltd & BAS compliance",
      services: [
        "Pty Ltd Company Registration","ABN Registration Assistance","TFN Registration Assistance",
        "GST Registration","BAS Preparation Support","Business Name Registration",
        "Bookkeeping & Accounting","Payroll Services","Tax Return Preparation Support",
        "Company Annual Compliance","Business Structuring Advice","Virtual CFO Services",
        "Startup Accounting","Cross-Border Business Setup"
      ]
    },
    canada: {
      label: "Canada", flag: "🇨🇦", code: "CA",
      desc: "Incorporation, GST/HST, corporate tax",
      services: [
        "Federal Incorporation","Provincial Incorporation","Business Number Assistance",
        "GST/HST Registration","GST/HST Return Support","Corporate Tax Return Support",
        "Personal Tax Return Support","Bookkeeping & Accounting","Payroll Services",
        "Annual Filing Assistance","Business Advisory","Virtual CFO Services",
        "Non-Resident Business Setup"
      ]
    },
    usa: {
      label: "USA", flag: "🇺🇸", code: "US",
      desc: "LLC/Corp formation, EIN, sales tax",
      services: [
        "LLC Formation","C-Corporation Formation","EIN Assistance","Registered Agent Assistance",
        "State Business Registration","Sales Tax Registration","Sales Tax Compliance Support",
        "Bookkeeping & Accounting","Payroll Services","Business Tax Preparation Support",
        "Annual Report Filing Assistance","Virtual CFO Services","Non-Resident Business Setup"
      ]
    }
  };

  var STORAGE_KEY = "lk_country";

  function getCountry(){
    return localStorage.getItem(STORAGE_KEY) || "india";
  }
  function setCountry(code){
    localStorage.setItem(STORAGE_KEY, code);
    reflectCountry(code);
  }

  function reflectCountry(code){
    var c = COUNTRIES[code] || COUNTRIES.india;
    document.querySelectorAll("[data-country-flag]").forEach(function(el){el.textContent = c.flag;});
    document.querySelectorAll("[data-country-name]").forEach(function(el){el.textContent = c.label;});
    document.querySelectorAll("[data-country-code]").forEach(function(el){el.textContent = c.code;});

    // highlight matching option in dropdown
    document.querySelectorAll(".country-option").forEach(function(opt){
      opt.classList.toggle("active", opt.getAttribute("data-country") === code);
    });

    // toggle country tab panels on homepage
    document.querySelectorAll(".country-tab").forEach(function(tab){
      tab.classList.toggle("active", tab.getAttribute("data-country") === code);
    });
    document.querySelectorAll(".country-panel").forEach(function(panel){
      panel.classList.toggle("active", panel.getAttribute("data-country") === code);
    });

    // populate dynamic enquiry service dropdown
    var serviceSelect = document.getElementById("enquiryService");
    if(serviceSelect){
      var current = serviceSelect.value;
      serviceSelect.innerHTML = '<option value="">Select a service</option>';
      c.services.forEach(function(s){
        var opt = document.createElement("option");
        opt.value = s; opt.textContent = s;
        serviceSelect.appendChild(opt);
      });
      var generalOpt = document.createElement("option");
      generalOpt.value = "General Enquiry"; generalOpt.textContent = "General Enquiry / Not Sure";
      serviceSelect.appendChild(generalOpt);
    }
    var enquiryCountry = document.getElementById("enquiryCountry");
    if(enquiryCountry){ enquiryCountry.value = code; }
  }

  function initCountrySwitcher(){
    var btn = document.querySelector(".country-select-btn");
    var menu = document.querySelector(".country-menu");
    if(btn && menu){
      btn.addEventListener("click", function(e){
        e.stopPropagation();
        menu.classList.toggle("open");
      });
      document.addEventListener("click", function(e){
        if(!menu.contains(e.target) && e.target !== btn){ menu.classList.remove("open"); }
      });
    }
    document.querySelectorAll(".country-option").forEach(function(opt){
      opt.addEventListener("click", function(){
        var code = opt.getAttribute("data-country");
        setCountry(code);
        if(menu) menu.classList.remove("open");
        var goTo = opt.getAttribute("data-href");
        if(goTo){ window.location.href = goTo; }
      });
    });
    document.querySelectorAll(".country-tab").forEach(function(tab){
      tab.addEventListener("click", function(){ setCountry(tab.getAttribute("data-country")); });
    });
    reflectCountry(getCountry());
  }

  function initMobileNav(){
    var openBtn = document.querySelector(".hamburger");
    var panel = document.querySelector(".mobile-panel");
    var closeBtn = document.querySelector(".mobile-panel-close");
    if(openBtn && panel){
      openBtn.addEventListener("click", function(){ panel.classList.add("open"); document.body.style.overflow="hidden"; });
    }
    if(closeBtn && panel){
      closeBtn.addEventListener("click", function(){ panel.classList.remove("open"); document.body.style.overflow=""; });
    }
  }

  function initEnquiryPanel(){
    var panel = document.querySelector(".enquiry-panel");
    var overlay = document.querySelector(".overlay");
    var toggleBtns = document.querySelectorAll("[data-enquiry-open]");
    var closeBtn = document.querySelector(".enquiry-close");
    function open(){
      if(panel){ panel.classList.add("open"); }
      if(overlay){ overlay.classList.add("open"); }
      document.body.style.overflow="hidden";
    }
    function close(){
      if(panel){ panel.classList.remove("open"); }
      if(overlay){ overlay.classList.remove("open"); }
      document.body.style.overflow="";
    }
    toggleBtns.forEach(function(b){ b.addEventListener("click", function(e){ e.preventDefault(); open(); }); });
    if(closeBtn){ closeBtn.addEventListener("click", close); }
    if(overlay){ overlay.addEventListener("click", close); }

    // auto-open once per session on homepage
    if(document.body.hasAttribute("data-auto-enquiry")){
      if(!sessionStorage.getItem("lk_enquiry_shown")){
        setTimeout(function(){
          open();
          sessionStorage.setItem("lk_enquiry_shown","1");
        }, 2200);
      }
    }
  }

  function validEmail(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function validPhone(v){ return /^[0-9+\-\s()]{7,16}$/.test(v); }

  function initForms(){
    document.querySelectorAll("form[data-enquiry-form]").forEach(function(form){
      var submitted = false;
      form.addEventListener("submit", function(e){
        e.preventDefault();
        var status = form.querySelector(".form-status");
        var name = form.querySelector('[name="fullName"]');
        var phone = form.querySelector('[name="mobile"]');
        var email = form.querySelector('[name="email"]');
        var service = form.querySelector('[name="service"]');
        var errors = [];

        if(!name.value.trim()) errors.push("Full name is required.");
        if(!phone.value.trim() || !validPhone(phone.value.trim())) errors.push("Enter a valid mobile number.");
        if(!email.value.trim() || !validEmail(email.value.trim())) errors.push("Enter a valid email address.");
        if(service && !service.value) errors.push("Please select a service.");

        if(errors.length){
          status.className = "form-status error";
          status.textContent = errors.join(" ");
          return;
        }
        if(submitted){
          status.className = "form-status error";
          status.textContent = "Your enquiry has already been submitted. Our team will reach out shortly.";
          return;
        }

        var btn = form.querySelector('button[type="submit"]');
        var originalLabel = btn ? btn.textContent : "";
        if(btn){ btn.disabled = true; btn.textContent = "Submitting…"; }

        // Front-end simulation only — replace with a real POST to your
        // secure backend / email API endpoint, e.g.:
        // fetch("/api/enquiry", { method:"POST", body: new FormData(form) })
        setTimeout(function(){
          submitted = true;
          status.className = "form-status success";
          status.textContent = "Thank you. Your query has been submitted successfully. Our team will contact you shortly.";
          form.reset();
          if(btn){ btn.disabled = false; btn.textContent = originalLabel; }
          reflectCountry(getCountry());
        }, 900);
      });
    });
  }

  function initFaq(){
    document.querySelectorAll(".faq-item").forEach(function(item){
      var q = item.querySelector(".faq-q");
      if(!q) return;
      q.addEventListener("click", function(){
        var wasOpen = item.classList.contains("open");
        item.parentElement.querySelectorAll(".faq-item").forEach(function(i){ i.classList.remove("open"); });
        if(!wasOpen){ item.classList.add("open"); }
      });
    });
  }

  function initStickyHeaderShadow(){
    var header = document.querySelector(".site-header");
    if(!header) return;
    window.addEventListener("scroll", function(){
      header.style.boxShadow = window.scrollY > 8 ? "0 4px 16px rgba(15,36,56,.08)" : "none";
    });
  }

  document.addEventListener("DOMContentLoaded", function(){
    initCountrySwitcher();
    initMobileNav();
    initEnquiryPanel();
    initForms();
    initFaq();
    initStickyHeaderShadow();
  });
})();
