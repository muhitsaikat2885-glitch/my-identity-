
/* ================================================================
   KHAN QUEST — PREMIUM DIGITAL IDENTITY CARD
   MASTER JAVASCRIPT SYSTEM
   FILE NAME: script.js

   VERSION: 3.0
   PART 01 OF 06

   PURPOSE:
   01. MASTER CONFIGURATION
   02. CONTACT & PAYMENT SETTINGS
   03. DOM ELEMENT REFERENCES
   04. CORE UTILITY FUNCTIONS
   05. NOTIFICATION SYSTEM FOUNDATION

   IMPORTANT:
   All JavaScript sections will remain inside this
   single protected application wrapper.
================================================================ */


/* ================================================================
   SECTION 01 — APPLICATION PROTECTION
================================================================ */

(function () {

    "use strict";


    /* ============================================================
       SECTION 02 — MASTER APPLICATION SETTINGS
    ============================================================ */

    const APP = {

        name: "Khan Quest Digital Identity",

        version: "3.0",

        debug: true,

        animationEnabled: true,

        notificationDuration: 3200,

        particleCount: 38,

        rainEnabled: true,

        rainSpeed: 1,

        rainOpacity: 0.76,

        preventBackgroundScroll: true

    };


    /* ============================================================
       SECTION 03 — PERSONAL CONTACT CONFIGURATION

       IMPORTANT:
       Replace the sample empty values with your actual information.

       Phone:
       International format without spaces or + sign.

       Example:
       8801XXXXXXXXX
    ============================================================ */

const CONTACT = {

    phone: "tel:01787799205",

    whatsapp: "https://wa.me/8801787799205",

    facebook: "https://www.facebook.com/muhitsaikat2885",

    messenger: "https://m.me/muhitsaikat2885",

    linkedin: "https://www.linkedin.com/in/muhit-alam-khan-0baa96153/",

    telegram: "https://t.me/Xphtt.com",

    instagram: "https://www.instagram.com/muhitsaikat/",

    gmail: "mailto:muhitsaikat2885@gmail.com",

    website: "https://khan-quest.com"

};

    /* ============================================================
       SECTION 04 — PAYMENT CONFIGURATION

       Add your actual merchant/personal payment numbers later.

       Never place secret API keys or payment credentials here.
    ============================================================ */

    const PAYMENT = {

        bkash: "01639456919",

        nagad: "01787799205",

        rocket: "017877992050"

    };


    /* ============================================================
       SECTION 05 — SERVICE DATABASE CONFIGURATION
    ============================================================ */

    const SERVICE_SETTINGS = {

        learning: {

            title: "Interactive Learning Resources",

            icon: "fa-book-open-reader",

            color: "#56eaff",

            description:
                "Interactive educational content and learning resources."

        },

        quiz: {

            title: "Quiz & Practice Interfaces",

            icon: "fa-brain",

            color: "#b49aff",

            description:
                "Smart quiz systems and interactive practice interfaces."

        },

        website: {

            title: "Custom Website Development",

            icon: "fa-laptop-code",

            color: "#5caaff",

            description:
                "Responsive and customized website development."

        },

        android: {

            title: "Android Applications",

            icon: "fa-android",

            color: "#70ffbd",

            description:
                "Customized Android application development."

        },

        "digital-card": {

            title: "Digital Visiting Cards",

            icon: "fa-id-card",

            color: "#ff91dd",

            description:
                "Premium digital identity and visiting card design."

        },

        software: {

            title: "Custom Software Solutions",

            icon: "fa-gears",

            color: "#ffc46e",

            description:
                "Customized software and digital solutions."

        }

    };


    /* ================================================================
       SECTION 06 — DOM ELEMENT REFERENCES

       All HTML elements are collected in one place.

       If an element is missing, the application will not
       immediately crash because later functions will use
       safe existence checks.
    ================================================================ */

    const DOM = {

        /* MAIN CARD */

        digitalCard:
            document.getElementById("digitalCard"),

        mainGlassCard:
            document.getElementById("mainGlassCard"),


        /* BACKGROUND EFFECTS */

        codeRain:
            document.getElementById("codeRain"),

        particleContainer:
            document.getElementById("particleContainer"),


        /* MAIN NAVIGATION BUTTONS */

        contactButton:
            document.getElementById("contactButton"),

        aboutButton:
            document.getElementById("aboutButton"),

        servicesButton:
            document.getElementById("servicesButton"),


        /* CONTACT PANEL */

        contactPanel:
            document.getElementById("contactPanel"),

        closeContact:
            document.getElementById("closeContact"),


        /* ABOUT PANEL */

        aboutPanel:
            document.getElementById("aboutPanel"),

        closeAbout:
            document.getElementById("closeAbout"),

        aboutTimeline:
            document.getElementById("aboutTimeline"),


        /* SERVICES PANEL */

        servicesPanel:
            document.getElementById("servicesPanel"),

        closeServices:
            document.getElementById("closeServices"),

        servicesGrid:
            document.getElementById("servicesGrid"),

        serviceDetails:
            document.getElementById("serviceDetails"),

        serviceDetailsContent:
            document.getElementById("serviceDetailsContent"),

        serviceBack:
            document.getElementById("serviceBack"),


        /* PAYMENT BUTTONS */

        bkashPayment:
            document.getElementById("bkashPayment"),

        nagadPayment:
            document.getElementById("nagadPayment"),

        rocketPayment:
            document.getElementById("rocketPayment"),


        /* SOCIAL LINKS */

        socialLinksData:
            document.getElementById("socialLinksData"),


        /* NOTIFICATION */

        notificationContainer:
            document.getElementById("notificationContainer")

    };


    /* ================================================================
       SECTION 07 — COMMON DOM UTILITIES
    ================================================================ */

    function elementExists(element) {

        return element instanceof Element;

    }


    function getElement(selector, parent = document) {

        if (!parent || typeof parent.querySelector !== "function") {

            return null;

        }

        return parent.querySelector(selector);

    }


    function getAllElements(selector, parent = document) {

        if (!parent || typeof parent.querySelectorAll !== "function") {

            return [];

        }

        return Array.from(parent.querySelectorAll(selector));

    }


    function safeText(value) {

        return String(value ?? "").trim();

    }


    function debugLog(message, data = null) {

        if (!APP.debug) {

            return;

        }

        if (data !== null) {

            console.log("[KHAN QUEST]", message, data);

        } else {

            console.log("[KHAN QUEST]", message);

        }

    }


    function debugError(message, error = null) {

        console.error("[KHAN QUEST ERROR]", message, error || "");

    }


    /* ================================================================
       SECTION 08 — NOTIFICATION SYSTEM

       This function will display messages inside the
       existing notificationContainer element.

       Types:
       success
       error
       warning
       info
    ================================================================ */

    function showNotification(message, type = "info") {

        const container = DOM.notificationContainer;

        if (!elementExists(container)) {

            debugLog(message);

            return;

        }


        const notification = document.createElement("div");

        notification.className =
            "custom-notification notification-" + type;


        const iconMap = {

            success: "fa-circle-check",

            error: "fa-circle-exclamation",

            warning: "fa-triangle-exclamation",

            info: "fa-circle-info"

        };


        const icon = document.createElement("i");

        icon.className =
            "fa-solid " + (iconMap[type] || iconMap.info);


        const text = document.createElement("span");

        text.textContent = safeText(message);


        notification.appendChild(icon);

        notification.appendChild(text);


        container.appendChild(notification);


        requestAnimationFrame(function () {

            notification.classList.add("show");

        });


        window.setTimeout(function () {

            notification.classList.remove("show");


            window.setTimeout(function () {

                notification.remove();

            }, 400);

        }, APP.notificationDuration);

    }


    /* ================================================================
       SECTION 09 — SAFE LINK VALIDATION
    ================================================================ */

    function isValidWebAddress(value) {

        try {

            const url = new URL(value);

            return (
                url.protocol === "https:" ||
                url.protocol === "http:"
            );

        } catch (error) {

            return false;

        }

    }


    function openExternalLink(url) {

        const address = safeText(url);

        if (!isValidWebAddress(address)) {

            showNotification(
                "This link has not been configured yet.",
                "warning"
            );

            return false;

        }


        window.open(

            address,

            "_blank",

            "noopener,noreferrer"

        );

        return true;

    }


    /* ================================================================
       SECTION 10 — CLIPBOARD UTILITY
    ================================================================ */

    async function copyToClipboard(value) {

        const text = safeText(value);

        if (!text) {

            showNotification(
                "There is no information to copy.",
                "warning"
            );

            return false;

        }


        try {

            if (navigator.clipboard && window.isSecureContext) {

                await navigator.clipboard.writeText(text);

            } else {

                const temporaryInput =
                    document.createElement("textarea");

                temporaryInput.value = text;

                temporaryInput.style.position = "fixed";

                temporaryInput.style.opacity = "0";

                document.body.appendChild(temporaryInput);

                temporaryInput.select();

                const copied =
                    document.execCommand("copy");

                temporaryInput.remove();

                if (!copied) {

                    throw new Error("Clipboard copy failed.");

                }

            }


            showNotification(
                "Copied successfully!",
                "success"
            );

            return true;

        } catch (error) {

            debugError("Clipboard operation failed.", error);

            showNotification(
                "Unable to copy this information.",
                "error"
            );

            return false;

        }

    }


    /* ================================================================
       END OF PART 01

       DO NOT CLOSE THE APPLICATION WRAPPER HERE.

       PART 02 WILL CONTINUE BELOW THIS LINE.
    ================================================================ */

/* ============================================================
   KHAN QUEST — DIGITAL IDENTITY CARD
   PART 2 — CONTACT & SOCIAL LINK SYSTEM

   কাজ:
   1. Contact information থেকে প্রতিটি link তৈরি করা।
   2. Phone, WhatsApp ও Email link প্রস্তুত করা।
   3. Social media link configure করা।
   4. কোনো link দেওয়া না থাকলে সুন্দর notification দেখানো।

   IMPORTANT:
   এখানে CONTACT object-এর তথ্য Part 1 থেকে নেওয়া হচ্ছে।
   ============================================================ */


/* ------------------------------------------------------------
   SECTION 01 — CONTACT LINK CONFIGURATION
   ------------------------------------------------------------ */

const CONTACT_LINKS = {

    phone: {
        label: "Phone",
        icon: "phone",
        type: "telephone"
    },

    whatsapp: {
        label: "WhatsApp",
        icon: "message-circle",
        type: "social"
    },

    facebook: {
        label: "Facebook",
        icon: "facebook",
        type: "social"
    },

    messenger: {
        label: "Messenger",
        icon: "message-circle",
        type: "social"
    },

    linkedin: {
        label: "LinkedIn",
        icon: "linkedin",
        type: "social"
    },

    telegram: {
        label: "Telegram",
        icon: "send",
        type: "social"
    },

    instagram: {
        label: "Instagram",
        icon: "instagram",
        type: "social"
    },

    gmail: {
        label: "Gmail",
        icon: "mail",
        type: "email"
    },

    website: {
        label: "Website",
        icon: "globe",
        type: "social"
    }

};


/* ------------------------------------------------------------
   SECTION 02 — SAFE CONTACT VALUE
   ------------------------------------------------------------ */

function getContactValue(key) {

    if (!Object.prototype.hasOwnProperty.call(CONTACT, key)) {

        return "";

    }

    return String(CONTACT[key] || "").trim();

}


/* ------------------------------------------------------------
   SECTION 03 — PHONE NUMBER CLEANER
   ------------------------------------------------------------ */

function cleanPhoneNumber(number) {

    return String(number || "")
        .replace(/[^\d+]/g, "")
        .trim();

}


/* ------------------------------------------------------------
   SECTION 04 — WHATSAPP NUMBER CLEANER
   ------------------------------------------------------------ */

function cleanWhatsAppNumber(number) {

    return String(number || "")
        .replace(/\D/g, "");

}


/* ------------------------------------------------------------
   SECTION 05 — BUILD CONTACT URL
   ------------------------------------------------------------ */

function buildContactURL(key) {

    const value = getContactValue(key);

    if (!value) {

        return "";

    }


    switch (key) {

        case "phone":

            return "tel:" + cleanPhoneNumber(value);


        case "whatsapp": {

            const number = cleanWhatsAppNumber(value);

            return number
                ? "https://wa.me/" + number
                : "";

        }


        case "gmail":

            return "mailto:" + value;


        case "website":

            return isValidWebAddress(value)
                ? value
                : "";


        case "facebook":
        case "messenger":
        case "linkedin":
        case "telegram":
        case "instagram":

            return isValidWebAddress(value)
                ? value
                : "";


        default:

            return "";

    }

}


/* ------------------------------------------------------------
   SECTION 06 — APPLY CONTACT LINKS TO HTML
   ------------------------------------------------------------ */

function setupContactLinks() {

    const contactElements = getAllElements(
        "[data-contact]"
    );


    if (!contactElements.length) {

        debugLog("No contact link elements found.");

        return;

    }


    contactElements.forEach(function (element) {

        const key = element.dataset.contact;

        const url = buildContactURL(key);


        if (!url) {

            element.setAttribute("href", "#");

            element.dataset.contactConfigured = "false";

            element.setAttribute(
                "aria-label",
                (CONTACT_LINKS[key]?.label || "Contact") +
                " link is not configured"
            );

            return;

        }


        element.setAttribute("href", url);

        element.dataset.contactConfigured = "true";


        if (
            !["phone", "gmail"].includes(key)
        ) {

            element.setAttribute("target", "_blank");

            element.setAttribute(
                "rel",
                "noopener noreferrer"
            );

        }


        if (CONTACT_LINKS[key]) {

            element.setAttribute(
                "aria-label",
                CONTACT_LINKS[key].label
            );

        }

    });


    debugLog(
        "Contact links configured:",
        contactElements.length
    );

}


/* ------------------------------------------------------------
   SECTION 07 — CONTACT LINK CLICK HANDLER
   ------------------------------------------------------------ */

function handleContactLinkClick(event) {

    const element = event.target.closest(
        "[data-contact]"
    );


    if (!element) {

        return;

    }


    if (
        element.dataset.contactConfigured !== "true"
    ) {

        event.preventDefault();

        const key = element.dataset.contact;

        const label = CONTACT_LINKS[key]?.label || "This";

        showNotification(
            label + " link has not been configured yet.",
            "warning"
        );

    }

}


/* ------------------------------------------------------------
   SECTION 08 — INITIALIZE CONTACT LINKS
   ------------------------------------------------------------ */

function initializeContactLinks() {

    setupContactLinks();


    document.addEventListener(
        "click",
        handleContactLinkClick
    );


    debugLog(
        "Contact and social link system initialized."
    );

}


/* ============================================================
   END OF PART 2

   DO NOT CLOSE THE MAIN JAVASCRIPT WRAPPER HERE.
   PART 3 WILL CONTINUE BELOW THIS SECTION.
   ============================================================ */

/* ============================================================
   KHAN QUEST — DIGITAL IDENTITY CARD
   PART 3 — PANEL & NAVIGATION CONTROL

   কাজ:
   1. Contact, About এবং Services panel নিয়ন্ত্রণ।
   2. Panel open / close animation trigger।
   3. Escape key দিয়ে panel বন্ধ।
   4. একসঙ্গে একটির বেশি panel খোলা বন্ধ রাখা।
   5. Panel খোলা থাকলে background scroll নিয়ন্ত্রণ।
   ============================================================ */


/* ------------------------------------------------------------
   SECTION 01 — PANEL REGISTRY
   ------------------------------------------------------------ */

const PANEL_REGISTRY = {

    contact: {
        panel: DOM.contactPanel,
        openButton: DOM.contactButton,
        closeButton: DOM.closeContact
    },

    about: {
        panel: DOM.aboutPanel,
        openButton: DOM.aboutButton,
        closeButton: DOM.closeAbout
    },

    services: {
        panel: DOM.servicesPanel,
        openButton: DOM.servicesButton,
        closeButton: DOM.closeServices
    }

};


/* ------------------------------------------------------------
   SECTION 02 — ACTIVE PANEL TRACKER
   ------------------------------------------------------------ */

let activePanelName = null;


/* ------------------------------------------------------------
   SECTION 03 — CHECK PANEL STATE
   ------------------------------------------------------------ */

function isPanelOpen(panel) {

    if (!elementExists(panel)) {

        return false;

    }

    return (
        panel.classList.contains("active") ||
        panel.classList.contains("is-open") ||
        panel.getAttribute("aria-hidden") === "false"
    );

}


/* ------------------------------------------------------------
   SECTION 04 — BACKGROUND SCROLL CONTROL
   ------------------------------------------------------------ */

function updateBackgroundScroll() {

    if (!APP.preventBackgroundScroll) {

        return;

    }


    const anyPanelOpen = Object.values(
        PANEL_REGISTRY
    ).some(function (item) {

        return isPanelOpen(item.panel);

    });


    document.body.classList.toggle(
        "panel-open",
        anyPanelOpen
    );


    document.documentElement.classList.toggle(
        "panel-open",
        anyPanelOpen
    );

}


/* ------------------------------------------------------------
   SECTION 05 — CLOSE A SINGLE PANEL
   ------------------------------------------------------------ */

function closePanel(panelName) {

    const config = PANEL_REGISTRY[panelName];


    if (!config || !elementExists(config.panel)) {

        return;

    }


    config.panel.classList.remove(
        "active",
        "is-open"
    );


    config.panel.setAttribute(
        "aria-hidden",
        "true"
    );


    if (elementExists(config.openButton)) {

        config.openButton.setAttribute(
            "aria-expanded",
            "false"
        );

    }


    if (activePanelName === panelName) {

        activePanelName = null;

    }


    updateBackgroundScroll();


    debugLog(
        "Panel closed:",
        panelName
    );

}


/* ------------------------------------------------------------
   SECTION 06 — CLOSE ALL PANELS
   ------------------------------------------------------------ */

function closeAllPanels() {

    Object.keys(PANEL_REGISTRY).forEach(
        function (panelName) {

            closePanel(panelName);

        }
    );


    activePanelName = null;

    updateBackgroundScroll();

}


/* ------------------------------------------------------------
   SECTION 07 — OPEN A PANEL
   ------------------------------------------------------------ */

function openPanel(panelName) {

    const config = PANEL_REGISTRY[panelName];


    if (!config || !elementExists(config.panel)) {

        debugError(
            "Panel not found:",
            panelName
        );

        return;

    }


    closeAllPanels();


    config.panel.classList.add(
        "active",
        "is-open"
    );


    config.panel.setAttribute(
        "aria-hidden",
        "false"
    );


    if (elementExists(config.openButton)) {

        config.openButton.setAttribute(
            "aria-expanded",
            "true"
        );

    }


    activePanelName = panelName;


    updateBackgroundScroll();


    debugLog(
        "Panel opened:",
        panelName
    );

}


/* ------------------------------------------------------------
   SECTION 08 — TOGGLE PANEL
   ------------------------------------------------------------ */

function togglePanel(panelName) {

    const config = PANEL_REGISTRY[panelName];


    if (!config || !elementExists(config.panel)) {

        return;

    }


    if (isPanelOpen(config.panel)) {

        closePanel(panelName);

    } else {

        openPanel(panelName);

    }

}


/* ------------------------------------------------------------
   SECTION 09 — CLOSE PANEL ON BACKDROP CLICK
   ------------------------------------------------------------ */

function handlePanelBackdropClick(event) {

    const panel = event.currentTarget;


    if (event.target === panel) {

        const panelName = Object.keys(
            PANEL_REGISTRY
        ).find(function (name) {

            return PANEL_REGISTRY[name].panel === panel;

        });


        if (panelName) {

            closePanel(panelName);

        }

    }

}


/* ------------------------------------------------------------
   SECTION 10 — ESCAPE KEY SUPPORT
   ------------------------------------------------------------ */

function handleEscapeKey(event) {

    if (event.key !== "Escape") {

        return;

    }


    if (activePanelName) {

        closePanel(activePanelName);

    }

}


/* ------------------------------------------------------------
   SECTION 11 — PANEL EVENT LISTENERS
   ------------------------------------------------------------ */

function initializePanelControls() {


    Object.entries(PANEL_REGISTRY).forEach(
        function ([panelName, config]) {


            if (elementExists(config.openButton)) {

                config.openButton.addEventListener(
                    "click",
                    function () {

                        togglePanel(panelName);

                    }
                );

            }


            if (elementExists(config.closeButton)) {

                config.closeButton.addEventListener(
                    "click",
                    function () {

                        closePanel(panelName);

                    }
                );

            }


            if (elementExists(config.panel)) {

                config.panel.addEventListener(
                    "click",
                    handlePanelBackdropClick
                );


                config.panel.setAttribute(
                    "aria-hidden",
                    "true"
                );

            }

        }
    );


    document.addEventListener(
        "keydown",
        handleEscapeKey
    );


    updateBackgroundScroll();


    debugLog(
        "Panel controls initialized."
    );

}


/* ============================================================
   END OF PART 3

   MAIN JAVASCRIPT WRAPPER REMAINS OPEN.
   PART 4 WILL CONTINUE BELOW.
   ============================================================ */

/* ============================================================
   KHAN QUEST — DIGITAL IDENTITY CARD
   PART 4 — SERVICES & PAYMENT CONTROL SYSTEM

   SECTION 01 — SERVICE CONFIGURATION
   SECTION 02 — SERVICE DETAILS GENERATOR
   SECTION 03 — SERVICE CARD INTERACTION
   SECTION 04 — SERVICE BACK NAVIGATION
   SECTION 05 — PAYMENT CONFIGURATION
   SECTION 06 — PAYMENT BUTTON CONTROL
   ============================================================ */


/* ------------------------------------------------------------
   SECTION 01 — SERVICE DETAILS CONTENT
   ------------------------------------------------------------ */

const SERVICE_DETAILS = {

    learning: {
        heading: "Online Learning",
        description:
            "Explore structured educational resources, " +
            "lessons and learning opportunities."
    },

    quiz: {
        heading: "Quiz & Model Test",
        description:
            "Practice your knowledge through interactive " +
            "quizzes, assessments and model tests."
    },

    website: {
        heading: "Website Development",
        description:
            "Professional website design and development " +
            "for personal and business purposes."
    },

    android: {
        heading: "Android Applications",
        description:
            "Explore useful Android applications and " +
            "mobile learning solutions."
    },

    "digital-card": {
        heading: "Digital Identity Card",
        description:
            "Modern digital identity card design with " +
            "interactive features and responsive layout."
    },

    software: {
        heading: "Software & Technology",
        description:
            "Discover useful software, digital tools " +
            "and technology-related solutions."
    }

};


/* ------------------------------------------------------------
   SECTION 02 — CREATE SERVICE DETAILS CONTENT
   ------------------------------------------------------------ */

function renderServiceDetails(serviceKey) {

    if (!elementExists(DOM.serviceDetailsContent)) {

        debugError(
            "Service details content container not found."
        );

        return;

    }


    const service = SERVICE_DETAILS[serviceKey];


    if (!service) {

        showNotification(
            "Service information is not available.",
            "warning"
        );

        return;

    }


    DOM.serviceDetailsContent.replaceChildren();


    const heading = document.createElement("h3");

    heading.className = "service-detail-heading";

    heading.textContent = service.heading;


    const description = document.createElement("p");

    description.className = "service-detail-description";

    description.textContent = service.description;


    DOM.serviceDetailsContent.append(
        heading,
        description
    );


    debugLog(
        "Service details rendered:",
        serviceKey
    );

}


/* ------------------------------------------------------------
   SECTION 03 — OPEN SERVICE DETAILS
   ------------------------------------------------------------ */

function openServiceDetails(serviceKey) {

    if (
        !elementExists(DOM.serviceDetails) ||
        !elementExists(DOM.servicesGrid)
    ) {

        debugError(
            "Service details or services grid not found."
        );

        return;

    }


    renderServiceDetails(serviceKey);


    DOM.servicesGrid.hidden = true;

    DOM.serviceDetails.hidden = false;


    DOM.serviceDetails.classList.add(
        "active",
        "is-open"
    );


    debugLog(
        "Service details opened:",
        serviceKey
    );

}


/* ------------------------------------------------------------
   SECTION 04 — SERVICE CARD CLICK HANDLER
   ------------------------------------------------------------ */

function handleServiceCardClick(event) {

    const button = event.target.closest(
        ".service-details-button"
    );


    if (!button) {

        return;

    }


    const card = button.closest(
        ".service-card"
    );


    if (!card) {

        return;

    }


    const serviceKey = card.dataset.service;


    if (!serviceKey) {

        showNotification(
            "Service information is missing.",
            "warning"
        );

        return;

    }


    openServiceDetails(serviceKey);

}


/* ------------------------------------------------------------
   SECTION 05 — RETURN TO SERVICES GRID
   ------------------------------------------------------------ */

function returnToServicesGrid() {

    if (elementExists(DOM.serviceDetails)) {

        DOM.serviceDetails.classList.remove(
            "active",
            "is-open"
        );


        DOM.serviceDetails.hidden = true;

    }


    if (elementExists(DOM.servicesGrid)) {

        DOM.servicesGrid.hidden = false;

    }


    debugLog(
        "Returned to services grid."
    );

}


/* ------------------------------------------------------------
   SECTION 06 — INITIALIZE SERVICE SYSTEM
   ------------------------------------------------------------ */

function initializeServicesSystem() {

    if (elementExists(DOM.servicesGrid)) {

        DOM.servicesGrid.addEventListener(
            "click",
            handleServiceCardClick
        );

    }


    if (elementExists(DOM.serviceBack)) {

        DOM.serviceBack.addEventListener(
            "click",
            returnToServicesGrid
        );

    }


    if (elementExists(DOM.serviceDetails)) {

        DOM.serviceDetails.hidden = true;

    }


    debugLog(
        "Services system initialized."
    );

}


/* ============================================================
   SECTION 07 — PAYMENT METHOD CONFIGURATION
   ============================================================ */

const PAYMENT_SETTINGS = {

    bkash: {
        label: "bKash",
        number: PAYMENT.bkash
    },

    nagad: {
        label: "Nagad",
        number: PAYMENT.nagad
    },

    rocket: {
        label: "Rocket",
        number: PAYMENT.rocket
    }

};


/* ------------------------------------------------------------
   SECTION 08 — PAYMENT NUMBER VALIDATION
   ------------------------------------------------------------ */

function getPaymentNumber(method) {

    if (
        !Object.prototype.hasOwnProperty.call(
            PAYMENT_SETTINGS,
            method
        )
    ) {

        return "";

    }


    const number = String(
        PAYMENT_SETTINGS[method].number || ""
    ).trim();


    return number;

}


/* ------------------------------------------------------------
   SECTION 09 — PAYMENT BUTTON HANDLER
   ------------------------------------------------------------ */

async function handlePaymentClick(method) {

    const payment = PAYMENT_SETTINGS[method];


    if (!payment) {

        showNotification(
            "Payment method is not available.",
            "warning"
        );

        return;

    }


    const number = getPaymentNumber(method);


    if (!number) {

        showNotification(
            payment.label +
            " payment information is not configured yet.",
            "warning"
        );

        return;

    }


    await copyToClipboard(number);


    debugLog(
        payment.label + " number copied."
    );

}


/* ------------------------------------------------------------
   SECTION 10 — INITIALIZE PAYMENT BUTTONS
   ------------------------------------------------------------ */

function initializePaymentSystem() {

    const paymentButtons = [

        {
            element: DOM.bkashPayment,
            method: "bkash"
        },

        {
            element: DOM.nagadPayment,
            method: "nagad"
        },

        {
            element: DOM.rocketPayment,
            method: "rocket"
        }

    ];


    paymentButtons.forEach(function (item) {

        if (!elementExists(item.element)) {

            return;

        }


        item.element.addEventListener(
            "click",
            function () {

                handlePaymentClick(item.method);

            }
        );

    });


    debugLog(
        "Payment system initialized."
    );

}


/* ============================================================
   END OF PART 4

   DO NOT CLOSE THE MAIN JAVASCRIPT WRAPPER.
   PART 5 WILL ADD THE VISUAL EFFECTS.
   ============================================================ */

/* ============================================================
   KHAN QUEST — DIGITAL IDENTITY CARD
   PART 5 — ELEGANT DEEP GREEN CODE RAIN

   DESIGN CONCEPT:
   1. Soft deep-green falling code streams.
   2. Bright but controlled green character heads.
   3. Different stream lengths and falling speeds.
   4. Subtle glow instead of excessive neon.
   5. Responsive canvas for desktop and mobile.
   6. Lightweight animation using requestAnimationFrame.

   IMPORTANT:
   This section does not require additional CSS.
   ============================================================ */


/* ------------------------------------------------------------
   SECTION 01 — RAIN DESIGN SETTINGS
   ------------------------------------------------------------ */

const RAIN_SETTINGS = {

    desktopStreams: 27,

    mobileStreams: 13,

    minimumFontSize: 11,

    maximumFontSize: 16,

    minimumSpeed: 24,

    maximumSpeed: 57,

    minimumLength: 8,

    maximumLength: 19,

    backgroundColor: "rgba(8, 18, 13, 0.10)",

    tailColor: "#006B35",

    middleColor: "#00994D",

    headColor: "#45FF9A",

    glowColor: "rgba(0, 255, 100, 0.28)",

    mobileBreakpoint: 600,

    maximumPixelRatio: 2

};


/* ------------------------------------------------------------
   SECTION 02 — RAIN ANIMATION VARIABLES
   ------------------------------------------------------------ */

let rainCanvas = null;

let rainContext = null;

let rainStreams = [];

let rainAnimationFrame = null;

let rainPreviousTime = 0;

let rainIsInitialized = false;


/* ------------------------------------------------------------
   SECTION 03 — RANDOM NUMBER GENERATOR
   ------------------------------------------------------------ */

function rainRandom(minimum, maximum) {

    return Math.random() * (
        maximum - minimum
    ) + minimum;

}


/* ------------------------------------------------------------
   SECTION 04 — CODE CHARACTER GENERATOR
   ------------------------------------------------------------ */

const RAIN_CHARACTERS = [

    "0", "1", "0", "1",

    "{", "}", "[", "]",

    "<", ">", "/", "\\",

    "+", "-", "=", "*",

    "A", "B", "C", "D",

    "X", "Y", "Z", "K"

];


function getRandomRainCharacter() {

    const index = Math.floor(
        Math.random() * RAIN_CHARACTERS.length
    );


    return RAIN_CHARACTERS[index];

}


/* ------------------------------------------------------------
   SECTION 05 — CREATE A SINGLE RAIN STREAM
   ------------------------------------------------------------ */

function createRainStream(canvasWidth, canvasHeight) {

    const mobileScreen = (
        window.innerWidth <=
        RAIN_SETTINGS.mobileBreakpoint
    );


    const fontSize = rainRandom(
        RAIN_SETTINGS.minimumFontSize,
        RAIN_SETTINGS.maximumFontSize
    );


    const streamLength = Math.floor(
        rainRandom(
            RAIN_SETTINGS.minimumLength,
            RAIN_SETTINGS.maximumLength
        )
    );


    const characters = [];


    for (
        let index = 0;
        index < streamLength;
        index++
    ) {

        characters.push(
            getRandomRainCharacter()
        );

    }


    return {

        x: rainRandom(0, canvasWidth),

        y: rainRandom(
            -canvasHeight,
            canvasHeight
        ),

        speed: rainRandom(
            RAIN_SETTINGS.minimumSpeed,
            RAIN_SETTINGS.maximumSpeed
        ),

        fontSize: fontSize,

        length: streamLength,

        characters: characters,

        opacity: mobileScreen
            ? rainRandom(0.18, 0.34)
            : rainRandom(0.20, 0.39),

        characterChangeRate: 0.035

    };

}


/* ------------------------------------------------------------
   SECTION 06 — CREATE ALL RAIN STREAMS
   ------------------------------------------------------------ */

function createRainStreams() {

    if (!rainCanvas) {

        return;

    }


    const mobileScreen = (
        window.innerWidth <=
        RAIN_SETTINGS.mobileBreakpoint
    );


    const streamCount = mobileScreen
        ? RAIN_SETTINGS.mobileStreams
        : RAIN_SETTINGS.desktopStreams;


    rainStreams = [];


    for (
        let index = 0;
        index < streamCount;
        index++
    ) {

        const stream = createRainStream(
            rainCanvas.clientWidth,
            rainCanvas.clientHeight
        );


        rainStreams.push(stream);

    }


    debugLog(
        "Rain streams created:",
        streamCount
    );

}


/* ------------------------------------------------------------
   SECTION 07 — RESIZE RAIN CANVAS
   ------------------------------------------------------------ */

function resizeCodeRainCanvas() {

    if (!rainCanvas || !rainContext) {

        return;

    }


    const width = window.innerWidth;

    const height = window.innerHeight;


    const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        RAIN_SETTINGS.maximumPixelRatio
    );


    rainCanvas.width = Math.round(
        width * pixelRatio
    );


    rainCanvas.height = Math.round(
        height * pixelRatio
    );


    rainCanvas.style.width = width + "px";

    rainCanvas.style.height = height + "px";


    rainContext.setTransform(
        pixelRatio,
        0,
        0,
        pixelRatio,
        0,
        0
    );


    createRainStreams();


    debugLog(
        "Rain canvas resized:",
        width + "x" + height
    );

}


/* ------------------------------------------------------------
   SECTION 08 — DRAW ONE RAIN STREAM
   ------------------------------------------------------------ */

function drawRainStream(stream) {

    if (!rainContext) {

        return;

    }


    const ctx = rainContext;


    ctx.font = (
        stream.fontSize +
        "px monospace"
    );


    ctx.textAlign = "center";

    ctx.textBaseline = "middle";


    for (
        let index = 0;
        index < stream.length;
        index++
    ) {

        const characterY = (
            stream.y -
            index * stream.fontSize
        );


        if (
            characterY < -stream.fontSize ||
            characterY > window.innerHeight + stream.fontSize
        ) {

            continue;

        }


        const fade = Math.pow(
            1 - index / stream.length,
            1.35
        );


        const opacity = (
            stream.opacity * fade
        );


        const character = (
            stream.characters[index]
        );


        if (index === 0) {

            ctx.fillStyle = (
                RAIN_SETTINGS.headColor
            );


            ctx.shadowColor = (
                RAIN_SETTINGS.glowColor
            );


            ctx.shadowBlur = 8;

        } else if (index < 4) {

            ctx.fillStyle = (
                RAIN_SETTINGS.middleColor
            );


            ctx.shadowBlur = 0;

        } else {

            ctx.fillStyle = (
                RAIN_SETTINGS.tailColor
            );


            ctx.shadowBlur = 0;

        }


        ctx.globalAlpha = opacity;


        ctx.fillText(
            character,
            stream.x,
            characterY
        );

    }


    ctx.globalAlpha = 1;

    ctx.shadowBlur = 0;

}


/* ------------------------------------------------------------
   SECTION 09 — UPDATE RAIN STREAM POSITIONS
   ------------------------------------------------------------ */

function updateRainStreams(deltaTime) {

    const speedMultiplier = (
        APP.rainSpeed || 1
    );


    rainStreams.forEach(function (stream) {

        stream.y += (
            stream.speed *
            speedMultiplier *
            deltaTime
        );


        if (
            Math.random() <
            stream.characterChangeRate
        ) {

            const randomIndex = Math.floor(
                Math.random() * stream.length
            );


            stream.characters[randomIndex] =
                getRandomRainCharacter();

        }


        const streamEnd = (
            stream.y -
            stream.length * stream.fontSize
        );


        if (
            streamEnd >
            window.innerHeight + 30
        ) {

            const replacement = createRainStream(
                window.innerWidth,
                window.innerHeight
            );


            stream.x = replacement.x;

            stream.y = rainRandom(
                -250,
                -40
            );

            stream.speed = replacement.speed;

            stream.fontSize = replacement.fontSize;

            stream.length = replacement.length;

            stream.characters = replacement.characters;

            stream.opacity = replacement.opacity;

        }

    });

}


/* ------------------------------------------------------------
   SECTION 10 — MAIN RAIN ANIMATION LOOP
   ------------------------------------------------------------ */

function animateCodeRain(timestamp) {

    if (
        !rainContext ||
        !rainCanvas ||
        !APP.rainEnabled
    ) {

        rainAnimationFrame = null;

        return;

    }


    rainAnimationFrame = requestAnimationFrame(
        animateCodeRain
    );


    if (document.hidden) {

        rainPreviousTime = timestamp;

        return;

    }


    const deltaTime = rainPreviousTime
        ? Math.min(
            (timestamp - rainPreviousTime) / 1000,
            0.05
        )
        : 0.016;


    rainPreviousTime = timestamp;


    const width = window.innerWidth;

    const height = window.innerHeight;


    rainContext.clearRect(
        0,
        0,
        width,
        height
    );


    rainContext.fillStyle = (
        RAIN_SETTINGS.backgroundColor
    );


    rainContext.fillRect(
        0,
        0,
        width,
        height
    );


    updateRainStreams(deltaTime);


    rainStreams.forEach(function (stream) {

        drawRainStream(stream);

    });

}


/* ------------------------------------------------------------
   SECTION 11 — START RAIN ANIMATION
   ------------------------------------------------------------ */

function startCodeRain() {

    if (!APP.rainEnabled) {

        debugLog(
            "Rain animation is disabled."
        );

        return;

    }


    if (rainAnimationFrame !== null) {

        return;

    }


    rainPreviousTime = 0;


    rainAnimationFrame = requestAnimationFrame(
        animateCodeRain
    );


    debugLog(
        "Deep green code rain started."
    );

}


/* ------------------------------------------------------------
   SECTION 12 — STOP RAIN ANIMATION
   ------------------------------------------------------------ */

function stopCodeRain() {

    if (rainAnimationFrame !== null) {

        cancelAnimationFrame(
            rainAnimationFrame
        );

    }


    rainAnimationFrame = null;

    rainPreviousTime = 0;


    if (rainContext && rainCanvas) {

        rainContext.clearRect(
            0,
            0,
            rainCanvas.width,
            rainCanvas.height
        );

    }


    debugLog(
        "Rain animation stopped."
    );

}


/* ------------------------------------------------------------
   SECTION 13 — INITIALIZE RAIN EFFECT
   ------------------------------------------------------------ */

function initializeRainEffect() {

    if (rainIsInitialized) {

        return;

    }


    if (!elementExists(DOM.codeRain)) {

        debugError(
            "Rain canvas #codeRain was not found."
        );

        return;

    }


    rainCanvas = DOM.codeRain;


    if (
        typeof rainCanvas.getContext !== "function"
    ) {

        debugError(
            "Rain element is not a valid canvas."
        );

        return;

    }


    rainContext = rainCanvas.getContext("2d");


    if (!rainContext) {

        debugError(
            "Canvas 2D context is unavailable."
        );

        return;

    }


    resizeCodeRainCanvas();


    window.addEventListener(
        "resize",
        resizeCodeRainCanvas,
        { passive: true }
    );


    document.addEventListener(
        "visibilitychange",
        function () {

            if (document.hidden) {

                rainPreviousTime = 0;

            }

        }
    );


    rainIsInitialized = true;


    startCodeRain();


    debugLog(
        "Elegant rain effect initialized successfully."
    );

}


/* ============================================================
   END OF PART 5

   IMPORTANT:
   THE MAIN JAVASCRIPT WRAPPER IS STILL OPEN.
   PART 6 WILL INITIALIZE ALL SYSTEMS AND CLOSE IT.
   ============================================================ */

/* ============================================================
   KHAN QUEST — DIGITAL IDENTITY CARD
   PART 5 — ELEGANT DEEP GREEN DIGITAL RAIN

   VISUAL STYLE:
   Deep Emerald | Soft Matrix | Glass Background
   Smooth Motion | Low Visual Noise

   IMPORTANT:
   This effect runs behind the main identity card.
   ============================================================ */


/* ------------------------------------------------------------
   SECTION 01 — RAIN ENGINE CONFIGURATION
   ------------------------------------------------------------ */

const RAIN_ENGINE = {

    canvas: DOM.codeRain,

    context: null,

    width: 0,

    height: 0,

    pixelRatio: 1,

    streams: [],

    animationFrame: null,

    lastFrameTime: 0,

    frameInterval: 40,

    fontSize: 15,

     streamGap: 38,

    running: false,

    reducedMotion: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches,

    characters:
        "01アイウエオカキクケコサシスセソタチツテトナニヌネノ",

colors: [
    "rgba(0, 125, 55, 0.58)",
    "rgba(0, 155, 65, 0.68)",
    "rgba(0, 185, 75, 0.76)",
    "rgba(0, 215, 90, 0.84)",
    "rgba(35, 255, 115, 0.95)"
]
};


/* ------------------------------------------------------------
   SECTION 02 — RANDOM NUMBER GENERATOR
   ------------------------------------------------------------ */

function rainRandom(min, max) {

    return Math.random() * (max - min) + min;

}


/* ------------------------------------------------------------
   SECTION 03 — RANDOM CHARACTER GENERATOR
   ------------------------------------------------------------ */

function getRainCharacter() {

    const index = Math.floor(
        Math.random() *
        RAIN_ENGINE.characters.length
    );


    return RAIN_ENGINE.characters[index];

}


/* ------------------------------------------------------------
   SECTION 04 — CREATE ONE RAIN STREAM
   ------------------------------------------------------------ */

function createRainStream(position, randomStart = true) {

    const streamLength = Math.floor(
        rainRandom(9, 19)
    );


    const stream = {

        x: position,

        y: randomStart
            ? rainRandom(
                -RAIN_ENGINE.height,
                RAIN_ENGINE.height
            )
            : rainRandom(
                -300,
                -50
            ),

        speed: rainRandom(0.65, 1.65),

        length: streamLength,

        opacity: rainRandom(0.55, 0.85),

        characters: [],

        color: RAIN_ENGINE.colors[
            Math.floor(
                Math.random() *
                RAIN_ENGINE.colors.length
            )
        ],

        glow: Math.random() > 0.72

    };


    for (
        let i = 0;
        i < streamLength;
        i++
    ) {

        stream.characters.push(
            getRainCharacter()
        );

    }


    return stream;

}


/* ------------------------------------------------------------
   SECTION 05 — INITIALIZE RAIN STREAMS
   ------------------------------------------------------------ */

function initializeRainStreams() {

    RAIN_ENGINE.streams = [];


    if (
        !RAIN_ENGINE.width ||
        !RAIN_ENGINE.height
    ) {

        return;

    }


    const screenWidth = RAIN_ENGINE.width;


RAIN_ENGINE.streamGap =
    screenWidth < 600
        ? 45
        : screenWidth < 1000
            ? 40
            : 35;

    const streamCount = Math.ceil(
        screenWidth / RAIN_ENGINE.streamGap
    );


    for (
        let i = 0;
        i < streamCount;
        i++
    ) {

        const position =
            i * RAIN_ENGINE.streamGap +
            rainRandom(-8, 8);


        RAIN_ENGINE.streams.push(
            createRainStream(position, true)
        );

    }

}


/* ------------------------------------------------------------
   SECTION 06 — RESIZE RAIN CANVAS
   ------------------------------------------------------------ */

function resizeRainCanvas() {

    const canvas = RAIN_ENGINE.canvas;


    if (!elementExists(canvas)) {

        return;

    }


    const bounds = canvas.getBoundingClientRect();


    RAIN_ENGINE.width = Math.max(
        1,
        bounds.width || window.innerWidth
    );


    RAIN_ENGINE.height = Math.max(
        1,
        bounds.height || window.innerHeight
    );


    RAIN_ENGINE.pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        2
    );


    canvas.width = Math.floor(
        RAIN_ENGINE.width *
        RAIN_ENGINE.pixelRatio
    );


    canvas.height = Math.floor(
        RAIN_ENGINE.height *
        RAIN_ENGINE.pixelRatio
    );


    RAIN_ENGINE.context = canvas.getContext(
        "2d",
        { alpha: true }
    );


    if (!RAIN_ENGINE.context) {

        return;

    }


    RAIN_ENGINE.context.setTransform(
        RAIN_ENGINE.pixelRatio,
        0,
        0,
        RAIN_ENGINE.pixelRatio,
        0,
        0
    );


    RAIN_ENGINE.context.font =
        RAIN_ENGINE.fontSize +
        "px monospace";


    RAIN_ENGINE.context.textAlign = "center";


    initializeRainStreams();


    debugLog(
        "Rain canvas resized:",
        RAIN_ENGINE.width + " × " + RAIN_ENGINE.height
    );

}


/* ------------------------------------------------------------
   SECTION 07 — DRAW ONE RAIN STREAM
   ------------------------------------------------------------ */

function drawRainStream(stream) {

    const context = RAIN_ENGINE.context;


    if (!context) {

        return;

    }


    const lineHeight = RAIN_ENGINE.fontSize + 5;


    for (
        let i = 0;
        i < stream.characters.length;
        i++
    ) {

        const characterY =
            stream.y - i * lineHeight;


        if (
            characterY < -lineHeight ||
            characterY > RAIN_ENGINE.height + lineHeight
        ) {

            continue;

        }


        const fade = 1 - (
            i / stream.length
        );


        context.globalAlpha =
            stream.opacity *
            fade;


        context.fillStyle = stream.color;


        if (
            stream.glow &&
            i === 0
        ) {

            context.shadowColor = "#00D66B";

            context.shadowBlur = 8;

        } else {

            context.shadowBlur = 0;

        }


        context.fillText(
            stream.characters[i],
            stream.x,
            characterY
        );

    }


    context.shadowBlur = 0;

    context.globalAlpha = 1;

}


/* ------------------------------------------------------------
   SECTION 08 — UPDATE RAIN STREAM
   ------------------------------------------------------------ */

function updateRainStream(stream, deltaTime) {

    const speedMultiplier =
        Math.max(0.2, APP.rainSpeed || 1);


    stream.y +=
        stream.speed *
        speedMultiplier *
        deltaTime;


    if (
        Math.random() < 0.012
    ) {

        const characterIndex = Math.floor(
            Math.random() *
            stream.characters.length
        );


        stream.characters[characterIndex] =
            getRainCharacter();

    }


    if (
        stream.y -
        stream.length *
        (RAIN_ENGINE.fontSize + 5)
        > RAIN_ENGINE.height
    ) {

        stream.y = rainRandom(
            -500,
            -80
        );

        stream.speed = rainRandom(
            0.65,
            1.65
        );

        stream.opacity = rainRandom(
            0.55,
            0.85
        );

    }

}


/* ------------------------------------------------------------
   SECTION 09 — MAIN RAIN ANIMATION
   ------------------------------------------------------------ */

function animateDigitalRain(timestamp) {

    if (!RAIN_ENGINE.running) {

        return;

    }


    if (
        document.hidden ||
        RAIN_ENGINE.reducedMotion
    ) {

        RAIN_ENGINE.animationFrame =
            requestAnimationFrame(
                animateDigitalRain
            );

        return;

    }


    const elapsed =
        timestamp -
        RAIN_ENGINE.lastFrameTime;


    if (
        elapsed < RAIN_ENGINE.frameInterval
    ) {

        RAIN_ENGINE.animationFrame =
            requestAnimationFrame(
                animateDigitalRain
            );

        return;

    }


    const deltaTime = Math.min(
        elapsed / 16.67,
        2.5
    );


    RAIN_ENGINE.lastFrameTime = timestamp;


    const context = RAIN_ENGINE.context;


    if (!context) {

        return;

    }


    context.clearRect(
        0,
        0,
        RAIN_ENGINE.width,
        RAIN_ENGINE.height
    );


    context.font =
        RAIN_ENGINE.fontSize +
        "px monospace";


    context.textAlign = "center";


    RAIN_ENGINE.streams.forEach(
        function (stream) {

            updateRainStream(
                stream,
                deltaTime
            );


            drawRainStream(stream);

        }
    );


    RAIN_ENGINE.animationFrame =
        requestAnimationFrame(
            animateDigitalRain
        );

}


/* ------------------------------------------------------------
   SECTION 10 — START DIGITAL RAIN
   ------------------------------------------------------------ */

function startDigitalRain() {

    if (!APP.rainEnabled) {

        debugLog("Digital rain is disabled.");

        return;

    }


    if (RAIN_ENGINE.reducedMotion) {

        debugLog(
            "Digital rain skipped: reduced motion preference."
        );

        return;

    }


    if (!elementExists(RAIN_ENGINE.canvas)) {

        debugLog(
            "Rain canvas was not found."
        );

        return;

    }


    if (RAIN_ENGINE.running) {

        return;

    }


    resizeRainCanvas();


    if (!RAIN_ENGINE.context) {

        return;

    }


    RAIN_ENGINE.running = true;

    RAIN_ENGINE.lastFrameTime = 0;


    RAIN_ENGINE.animationFrame =
        requestAnimationFrame(
            animateDigitalRain
        );


    debugLog(
        "Elegant deep green digital rain started."
    );

}


/* ------------------------------------------------------------
   SECTION 11 — STOP DIGITAL RAIN
   ------------------------------------------------------------ */

function stopDigitalRain() {

    RAIN_ENGINE.running = false;


    if (RAIN_ENGINE.animationFrame !== null) {

        cancelAnimationFrame(
            RAIN_ENGINE.animationFrame
        );

        RAIN_ENGINE.animationFrame = null;

    }


    if (RAIN_ENGINE.context) {

        RAIN_ENGINE.context.clearRect(
            0,
            0,
            RAIN_ENGINE.width,
            RAIN_ENGINE.height
        );

    }


    debugLog(
        "Digital rain stopped."
    );

}


/* ------------------------------------------------------------
   SECTION 12 — RAIN EVENT LISTENERS
   ------------------------------------------------------------ */

function initializeRainEvents() {


    window.addEventListener(
        "resize",
        resizeRainCanvas,
        { passive: true }
    );


    document.addEventListener(
        "visibilitychange",
        function () {

            if (document.hidden) {

                if (RAIN_ENGINE.animationFrame !== null) {

                    cancelAnimationFrame(
                        RAIN_ENGINE.animationFrame
                    );

                    RAIN_ENGINE.animationFrame = null;

                }

                return;

            }


            if (RAIN_ENGINE.running) {

                RAIN_ENGINE.lastFrameTime = 0;

                RAIN_ENGINE.animationFrame =
                    requestAnimationFrame(
                        animateDigitalRain
                    );

            }

        }
    );


    debugLog(
        "Rain event listeners initialized."
    );

}


/* ============================================================
   END OF PART 5

   IMPORTANT:
   The animation is defined but not started yet.
   PART 6 WILL INITIALIZE THE COMPLETE APPLICATION.
   ============================================================ */

/* ============================================================
   KHAN QUEST — DIGITAL IDENTITY CARD
   PART 6 — MASTER INITIALIZATION & FINAL INTEGRATION

   SYSTEMS:
   01. Contact & Social Links
   02. Panel & Navigation Controls
   03. Services Details System
   04. Payment Information System
   05. Elegant Deep Green Digital Rain
   06. Final Application Startup
   ============================================================ */


/* ------------------------------------------------------------
   SECTION 01 — SAFE INITIALIZATION RUNNER
   ------------------------------------------------------------ */

function runInitializationTask(taskName, taskFunction) {

    try {

        taskFunction();


        debugLog(
            taskName + " initialized successfully."
        );

    } catch (error) {

        debugError(
            taskName + " initialization failed.",
            error
        );

    }

}


/* ------------------------------------------------------------
   SECTION 02 — INITIALIZE ALL APPLICATION SYSTEMS
   ------------------------------------------------------------ */

function initializeApplication() {

    debugLog(
        "Khan Quest Digital Identity Card is starting..."
    );


    /* -----------------------------------------
       SYSTEM 01 — CONTACT & SOCIAL LINKS
       ----------------------------------------- */

    runInitializationTask(
        "Contact & Social Links",
        initializeContactLinks
    );


    /* -----------------------------------------
       SYSTEM 02 — PANEL NAVIGATION
       ----------------------------------------- */

    runInitializationTask(
        "Panel & Navigation",
        initializePanelControls
    );


    /* -----------------------------------------
       SYSTEM 03 — SERVICES
       ----------------------------------------- */

    runInitializationTask(
        "Services",
        initializeServicesSystem
    );


    /* -----------------------------------------
       SYSTEM 04 — PAYMENT
       ----------------------------------------- */

    runInitializationTask(
        "Payment",
        initializePaymentSystem
    );


    /* -----------------------------------------
       SYSTEM 05 — RAIN EVENT LISTENERS
       ----------------------------------------- */

    runInitializationTask(
        "Rain Events",
        initializeRainEvents
    );


    /* -----------------------------------------
       SYSTEM 06 — START DIGITAL RAIN
       ----------------------------------------- */

    runInitializationTask(
        "Digital Rain",
        startDigitalRain
    );


    /* -----------------------------------------
       FINAL APPLICATION STATUS
       ----------------------------------------- */

    document.documentElement.classList.add(
        "app-initialized"
    );


    document.body.classList.add(
        "app-initialized"
    );


    debugLog(
        "KHAN QUEST DIGITAL IDENTITY CARD READY."
    );


    showNotification(
        "Welcome! Digital identity card is ready.",
        "success"
    );

}


/* ------------------------------------------------------------
   SECTION 03 — DOM READY CHECK
   ------------------------------------------------------------ */

function startApplicationWhenReady() {

    if (
        document.readyState === "loading"
    ) {

        document.addEventListener(
            "DOMContentLoaded",
            initializeApplication,
            { once: true }
        );

    } else {

        initializeApplication();

    }

}


/* ------------------------------------------------------------
   SECTION 04 — START APPLICATION
   ------------------------------------------------------------ */

startApplicationWhenReady();


/* ============================================================
   KHAN QUEST — DIGITAL IDENTITY CARD
   MASTER JAVASCRIPT SYSTEM
   ALL SIX PARTS COMPLETED
   ============================================================ */


/* ------------------------------------------------------------
   FINAL WRAPPER CLOSURE
   ------------------------------------------------------------ */

})();

/* ==========================================
   KHAN QUEST - NEON SOCIAL SHARE PANEL
========================================== */

(() => {
    if (document.getElementById("kqSharePanel")) return;

    const shareButton = document.getElementById("shareCardBtn");

    if (!shareButton) {
        console.warn("Khan Quest: Share button not found.");
        return;
    }

    const cardURL = () => window.location.href;
    const shareTitle = "Muhit Alam Khan Saikat | Khan Quest";
    const shareMessage =
        "Check out my Khan Quest Digital ID Card:";

    /* ---------- SHARE PANEL HTML ---------- */

    const panel = document.createElement("div");

    panel.id = "kqSharePanel";

    panel.innerHTML = `
        <div class="kq-share-overlay"></div>

        <div class="kq-share-box">

            <button class="kq-share-close" type="button"
                aria-label="Close">&times;</button>

            <div class="kq-share-heading">
                <span class="kq-share-heading-icon">
                    <i class="fa-solid fa-share-nodes"></i>
                </span>

                <h2>SHARE This ID</h2>
                <h3>Let others know who I am.</h3>
                <p>Choose your favourite platform</p>
            </div>

            <div class="kq-share-grid">

                <button class="kq-social whatsapp" data-share="whatsapp">
                    <i class="fa-brands fa-whatsapp"></i>
                    <span>WhatsApp</span>
                </button>

                <button class="kq-social messenger" data-share="messenger">
                    <i class="fa-brands fa-facebook-messenger"></i>
                    <span>Messenger</span>
                </button>

                <button class="kq-social instagram" data-share="instagram">
                    <i class="fa-brands fa-instagram"></i>
                    <span>Instagram</span>
                </button>

                <button class="kq-social facebook" data-share="facebook">
                    <i class="fa-brands fa-facebook-f"></i>
                    <span>Facebook</span>
                </button>

                <button class="kq-social telegram" data-share="telegram">
                    <i class="fa-brands fa-telegram"></i>
                    <span>Telegram</span>
                </button>

                <button class="kq-social linkedin" data-share="linkedin">
                    <i class="fa-brands fa-linkedin-in"></i>
                    <span>LinkedIn</span>
                </button>

                <button class="kq-social sms" data-share="sms">
                    <i class="fa-solid fa-comment-sms"></i>
                    <span>SMS</span>
                </button>

                <button class="kq-social copylink" data-share="copy">
                    <i class="fa-solid fa-link"></i>
                    <span>Copy Link</span>
                </button>

            </div>

            <div class="kq-share-footer">
                KHAN QUEST • SHARE YOUR IDENTITY
            </div>

        </div>
    `;

    document.body.appendChild(panel);


    /* ---------- PANEL CSS ---------- */

    const style = document.createElement("style");

    style.textContent = `
        #kqSharePanel {
            position: fixed;
            inset: 0;
            z-index: 99999;
            display: none;
            align-items: center;
            justify-content: center;
            padding: 16px;
            font-family: 'DM Sans', sans-serif;
        }

        #kqSharePanel.kq-active {
            display: flex;
        }

        .kq-share-overlay {
            position: absolute;
            inset: 0;
            background: rgba(2, 8, 18, 0.88);
            backdrop-filter: blur(9px);
        }

        .kq-share-box {
            position: relative;
            z-index: 1;
            width: 100%;
            max-width: 370px;
            padding: 27px 20px 18px;
            border: 1px solid rgba(65, 230, 210, 0.35);
            border-radius: 22px;
            background: linear-gradient(
                145deg,
                #16263a,
                #0c1728 70%
            );
            box-shadow:
                0 0 20px rgba(0, 220, 200, 0.15),
                0 0 45px rgba(0, 140, 255, 0.12);
            animation: kqPanelEnter 0.35s ease;
        }

        @keyframes kqPanelEnter {
            from {
                opacity: 0;
                transform: translateY(20px) scale(0.94);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }

        .kq-share-close {
            position: absolute;
            top: 10px;
            right: 13px;
            width: 30px;
            height: 30px;
            border: 1px solid rgba(255,255,255,0.15);
            border-radius: 50%;
            background: rgba(255,255,255,0.06);
            color: #fff;
            font-size: 23px;
            cursor: pointer;
        }

        .kq-share-heading {
            text-align: center;
            margin-bottom: 22px;
        }

        .kq-share-heading-icon {
            display: inline-flex;
            color: #53eaff;
            font-size: 25px;
            margin-bottom: 8px;
            filter: drop-shadow(0 0 8px #00cfff);
            animation: kqHeadingPulse 2s infinite alternate;
        }

        @keyframes kqHeadingPulse {
            to {
                transform: scale(1.15);
                filter: drop-shadow(0 0 13px #00eaff);
            }
        }

        .kq-share-heading h2 {
            color: #eaffff;
            font-size: 19px;
            letter-spacing: 2px;
            margin: 0 0 6px;
        }

        .kq-share-heading p {
            color: #9db4ca;
            font-size: 12px;
            margin: 0;
        }

        .kq-share-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 17px 9px;
        }

        .kq-social {
            min-width: 0;
            min-height: 78px;
            padding: 10px 3px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 8px;
            border: 1px solid rgba(255,255,255,0.10);
            border-radius: 13px;
            background: rgba(255,255,255,0.035);
            cursor: pointer;
            transition: transform .25s ease,
                        background .25s ease,
                        box-shadow .25s ease;
            animation: kqIconFloat 3s ease-in-out infinite;
        }

        .kq-social:nth-child(even) {
            animation-delay: .5s;
        }

        @keyframes kqIconFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-3px); }
        }

        .kq-social i {
            font-size: 25px;
            transition: transform .25s ease;
        }

        .kq-social span {
            color: #dceafa;
            font-size: 10px;
            font-weight: 600;
            white-space: nowrap;
        }

        .kq-social:hover {
            transform: translateY(-5px) scale(1.04);
            background: rgba(255,255,255,0.09);
        }

        .kq-social:hover i {
            transform: scale(1.2);
        }

        .kq-social.whatsapp { color: #25e879; }
        .kq-social.messenger { color: #45a4ff; }
        .kq-social.instagram { color: #ed79ce; }
        .kq-social.facebook { color: #5795ff; }
        .kq-social.telegram { color: #45c9ff; }
        .kq-social.linkedin { color: #4cb9ec; }
        .kq-social.sms { color: #c3ed70; }
        .kq-social.copylink { color: #e3c16b; }

        .kq-social.whatsapp:hover {
            box-shadow: 0 0 15px rgba(37,232,121,.28);
        }
        .kq-social.messenger:hover {
            box-shadow: 0 0 15px rgba(69,164,255,.28);
        }
        .kq-social.instagram:hover {
            box-shadow: 0 0 15px rgba(237,121,206,.28);
        }
        .kq-social.facebook:hover {
            box-shadow: 0 0 15px rgba(87,149,255,.28);
        }
        .kq-social.telegram:hover {
            box-shadow: 0 0 15px rgba(69,201,255,.28);
        }
        .kq-social.linkedin:hover {
            box-shadow: 0 0 15px rgba(76,185,236,.28);
        }

        .kq-share-footer {
            margin-top: 22px;
            padding-top: 13px;
            border-top: 1px solid rgba(255,255,255,.09);
            color: #7793ad;
            font-size: 9px;
            letter-spacing: 1.5px;
            text-align: center;
        }

        @media (max-width: 360px) {
            .kq-share-box {
                padding: 25px 13px 15px;
            }

            .kq-share-grid {
                gap: 12px 6px;
            }

            .kq-social {
                min-height: 70px;
            }

            .kq-social i {
                font-size: 22px;
            }

            .kq-social span {
                font-size: 9px;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .kq-share-box,
            .kq-social,
            .kq-share-heading-icon {
                animation: none;
            }
        }
    `;

    document.head.appendChild(style);


    /* ---------- OPEN / CLOSE ---------- */

    function openSharePanel() {
        panel.classList.add("kq-active");
        document.body.style.overflow = "hidden";
    }

    function closeSharePanel() {
        panel.classList.remove("kq-active");
        document.body.style.overflow = "";
    }

    shareButton.addEventListener("click", function(event) {
        event.preventDefault();
        openSharePanel();
    });

    panel.querySelector(".kq-share-close")
        .addEventListener("click", closeSharePanel);

    panel.querySelector(".kq-share-overlay")
        .addEventListener("click", closeSharePanel);

    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            closeSharePanel();
        }
    });


    /* ---------- COPY LINK ---------- */

    async function copyCardLink() {
        const url = cardURL();

        try {
            await navigator.clipboard.writeText(url);
            alert("Khan Quest ID Card link copied!");
        } catch (error) {
            const temp = document.createElement("textarea");
            temp.value = url;
            temp.style.position = "fixed";
            temp.style.opacity = "0";
            document.body.appendChild(temp);
            temp.select();

            const copied = document.execCommand("copy");
            temp.remove();

            alert(copied
                ? "Khan Quest ID Card link copied!"
                : "Please copy this link: " + url
            );
        }
    }


    /* ---------- NATIVE SHARE ---------- */

    async function nativeShare() {
        const url = cardURL();

        if (navigator.share) {
            try {
                await navigator.share({
                    title: shareTitle,
                    text: shareMessage,
                    url: url
                });
            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error("Share failed:", error);
                }
            }
        } else {
            await copyCardLink();
        }
    }


    /* ---------- SOCIAL PLATFORM ACTIONS ---------- */

    panel.querySelectorAll("[data-share]").forEach(button => {

        button.addEventListener("click", async function() {

            const platform = this.dataset.share;

            const url = cardURL();
            const message = shareMessage + " " + url;

            let shareURL = "";

            switch (platform) {

                case "whatsapp":
                    shareURL =
                        "https://wa.me/?text=" +
                        encodeURIComponent(message);
                    break;

                case "telegram":
                    shareURL =
                        "https://t.me/share/url?url=" +
                        encodeURIComponent(url) +
                        "&text=" +
                        encodeURIComponent(shareMessage);
                    break;

                case "facebook":
                    shareURL =
                        "https://www.facebook.com/sharer/sharer.php?u=" +
                        encodeURIComponent(url);
                    break;

                case "linkedin":
                    shareURL =
                        "https://www.linkedin.com/sharing/share-offsite/?url=" +
                        encodeURIComponent(url);
                    break;

                case "sms":
                    shareURL =
                        "sms:?body=" +
                        encodeURIComponent(message);
                    break;

                case "messenger":
                case "instagram":
                    closeSharePanel();
                    await nativeShare();
                    return;

                case "copy":
                    await copyCardLink();
                    closeSharePanel();
                    return;
            }

            if (shareURL) {
                window.open(
                    shareURL,
                    "_blank",
                    "noopener,noreferrer"
                );

                closeSharePanel();
            }
        });

    });

    console.log("Khan Quest Neon Share Panel initialized.");

})();

/* =====================================
   KHAN QUEST - SOCIAL SHARE SYSTEM
===================================== */

const shareButton = document.getElementById("shareCardBtn");
const sharePanel = document.getElementById("kqSharePanel");
const shareClose = document.querySelector(".kq-share-close");
const shareOverlay = document.querySelector(".kq-share-overlay");

// OPEN SHARE PANEL
if (shareButton && sharePanel) {
    shareButton.addEventListener("click", () => {
        sharePanel.classList.add("kq-active");
    });
}

// CLOSE SHARE PANEL
function closeKQSharePanel() {
    if (sharePanel) {
        sharePanel.classList.remove("kq-active");
    }
}

if (shareClose) {
    shareClose.addEventListener("click", closeKQSharePanel);
}

if (shareOverlay) {
    shareOverlay.addEventListener("click", closeKQSharePanel);
}

// CLOSE WITH ESCAPE KEY
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeKQSharePanel();
    }
});

/* =====================================
   KHAN QUEST - SAVE DIGITAL ID AS PNG
===================================== */


/* ==========================================
   KHAN QUEST - SAVE DIGITAL ID AS PDF
   CLICKABLE DIGITAL ID LINK
========================================== */

/* Add your published GitHub URL here later */
const DIGITAL_ID_URL = "";

/* Button and card */
const saveCardBtn = document.getElementById("saveCardBtn");
const mainGlassCard = document.getElementById("mainGlassCard");

if (saveCardBtn && mainGlassCard) {

    saveCardBtn.addEventListener("click", async function () {

        if (typeof html2canvas === "undefined") {
            alert("Image library is not loaded. Please refresh and try again.");
            return;
        }

        if (typeof window.jspdf === "undefined") {
            alert("PDF library is not loaded. Please refresh and try again.");
            return;
        }

        const originalText = saveCardBtn.innerHTML;

        saveCardBtn.disabled = true;

        try {

            /* Capture the actual ID card */
            const canvas = await html2canvas(mainGlassCard, {
                 backgroundColor: "#101827",
                 scale: 4,
                useCORS: true,
                allowTaint: false,
                logging: false,

                /* PDF-only CSS compatibility */
                onclone: function (clonedDocument) {

                    const compatibilityStyle =
                        clonedDocument.createElement("style");

                    compatibilityStyle.textContent = `

                        .contact-icon {
                            border-color: rgba(0,220,255,.55) !important;
                            background: rgba(0,220,255,.09) !important;
                            box-shadow:
                                0 0 10px rgba(0,220,255,.20),
                                inset 0 0 9px rgba(0,220,255,.08) !important;
                        }

                        .contact-item:hover {
                            background: rgba(0,220,255,.07) !important;
                            box-shadow: 0 0 17px rgba(0,220,255,.15) !important;
                        }

                        .contact-item:hover .contact-icon {
                            box-shadow: 0 0 14px rgba(0,220,255,.40) !important;
                        }

                        .glass-action-button {
                            border-color: rgba(0,220,255,.38) !important;
                            background: linear-gradient(
                                105deg,
                                rgba(0,220,255,.09),
                                rgba(255,255,255,.018),
                                rgba(0,220,255,.04)
                            ) !important;
                            box-shadow:
                                0 0 12px rgba(0,220,255,.12),
                                inset 0 1px 1px rgba(255,255,255,.15) !important;
                        }

                        .action-icon {
                            background: rgba(0,220,255,.10) !important;
                            border-color: rgba(0,220,255,.45) !important;
                            box-shadow: 0 0 13px rgba(0,220,255,.18) !important;
                        }

                        .glass-action-button:hover {
                            box-shadow:
                                0 0 12px rgba(0,220,255,.30),
                                0 0 28px rgba(0,220,255,.12) !important;
                        }

                        .service-card {
                            border-color: rgba(0,220,255,.25) !important;
                            background: linear-gradient(
                                145deg,
                                rgba(0,220,255,.06),
                                rgba(255,255,255,.018)
                            ) !important;
                        }

                        .service-card:hover {
                            box-shadow: 0 0 18px rgba(0,220,255,.16) !important;
                        }

                        .service-icon {
                            border-color: rgba(0,220,255,.45) !important;
                            background: rgba(0,220,255,.09) !important;
                            box-shadow: 0 0 13px rgba(0,220,255,.12) !important;
                        }

                        .service-details-button {
                            border-color: rgba(0,220,255,.38) !important;
                            background: rgba(0,220,255,.07) !important;
                        }

                        .service-details-button:hover {
                            background: rgba(0,220,255,.17) !important;
                            box-shadow: 0 0 14px rgba(0,220,255,.20) !important;
                        }

                        .payment-button {
                            border-color: rgba(0,220,255,.45) !important;
                            background: rgba(0,220,255,.08) !important;
                        }

                        .payment-button:hover {
                            box-shadow: 0 0 15px rgba(0,220,255,.25) !important;
                        }

                    `;

                    clonedDocument.head.appendChild(compatibilityStyle);
                }

            });

            /* Create PDF */
            const { jsPDF } = window.jspdf;

            const cardWidth = 100;
            const cardHeight =
                cardWidth * (canvas.height / canvas.width);

            const footerHeight = 27;

            const pdf = new jsPDF({
                orientation: "portrait",
                unit: "mm",
                format: [cardWidth, cardHeight + footerHeight]
            });

            /* Add clear card image */
            const imageData = canvas.toDataURL("image/png");

            pdf.addImage(
                imageData,
                "PNG",
                0,
                0,
                cardWidth,
                cardHeight
            );

            /* PDF footer */
            const linkText = "VISIT MY DIGITAL ID";

            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(13);
            pdf.setTextColor(25, 145, 170);

            const textWidth = pdf.getTextWidth(linkText);
            const textX = (cardWidth - textWidth) / 2;
            const textY = cardHeight + 11;

            pdf.text(linkText, textX, textY);

            /* Add clickable URL when available */
            if (DIGITAL_ID_URL.trim() !== "") {

                pdf.link(
                    textX - 1,
                    textY - 7,
                    textWidth + 2,
                    10,
                    { url: DIGITAL_ID_URL.trim() }
                );

                pdf.setFont("helvetica", "normal");
                pdf.setFontSize(8);
                pdf.setTextColor(110, 110, 110);

                const note = "Open your Digital ID online";

                const noteWidth = pdf.getTextWidth(note);

                pdf.text(
                    note,
                    (cardWidth - noteWidth) / 2,
                    cardHeight + 19
                );

            } else {

                pdf.setFont("helvetica", "normal");
                pdf.setFontSize(8);
                pdf.setTextColor(110, 110, 110);

                const note =
                    "Digital ID link will be activated after publishing.";

                const noteWidth = pdf.getTextWidth(note);

                pdf.text(
                    note,
                    (cardWidth - noteWidth) / 2,
                    cardHeight + 19
                );

            }

            /* Download PDF */
            pdf.save("Muhit-Alam-Khan-Saikat-Digital-ID.pdf");

        } catch (error) {

            console.error("Digital ID PDF Error:", error);

            alert(
                "Sorry! Your Digital ID PDF could not be created. Please try again."
            );

        } finally {

            saveCardBtn.disabled = false;
            saveCardBtn.innerHTML = originalText;

        }

    });

}
