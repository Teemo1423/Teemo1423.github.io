/* Mohyeon Somang Church | GA4 web analytics
   Activated only with ga4ConsentMeasurementId and explicit visitor consent.
   The same loader is used by the public site, mobile browser and installed PWA.
*/
(() => {
  "use strict";
  if (window.__mohyeonGa4Init) return;
  if (/\/(?:admin|editor)(?:\.html)?$/i.test(location.pathname)) return;
  if (!/(^|\.)mohyeonsomang\.org$/i.test(location.hostname)) return;
  window.__mohyeonGa4Init = true;
  const consentKey = "mohyeon.analytics.choice.v1";
  const readConsent = () => {
    try { return localStorage.getItem(consentKey); }
    catch (_) { return null; }
  };

  function showPreference(measurementId, onAccept) {
    let current = readConsent();
    const footer = document.querySelector("footer") || document.body;
    const options = document.createElement("details");
    options.className = "analytics-preferences";
    options.open = current === null;
    options.innerHTML = '<summary>방문 통계 설정</summary><div><p>홈페이지 이용을 개선하기 위해 Google 애널리틱스로 페이지 조회와 버튼 클릭을 집계합니다. 허용하지 않아도 홈페이지를 이용할 수 있습니다. <a href="/privacy.html">개인정보처리방침</a></p><button type="button" data-choice="denied">허용 안 함</button> <button type="button" data-choice="granted">허용</button></div>';
    footer.appendChild(options);
    options.addEventListener("click", (event) => {
      const choice = event.target.closest?.("button[data-choice]")?.dataset.choice;
      if (!choice) return;
      const previous = current;
      current = choice;
      try { localStorage.setItem(consentKey, choice); } catch (_) {}
      options.open = false;
      if (choice === "granted") {
        window["ga-disable-" + measurementId] = false;
        onAccept();
      } else if (previous === "granted") {
        window["ga-disable-" + measurementId] = true;
        for (const part of document.cookie.split(";")) {
          const name = part.split("=")[0].trim();
          if (!/^_ga(?:_[A-Z0-9]+)?$/i.test(name)) continue;
          for (const domain of ["", "; domain=mohyeonsomang.org"]) {
            document.cookie = name + "=; Max-Age=0; path=/" + domain;
          }
        }
        location.reload();
      }
    });
    return current;
  }

  function isValidId(value) {
    return /^G-[A-Z0-9]{6,20}$/.test(String(value || "").trim());
  }

  async function initialize() {
    let settings;
    try {
      const response = await fetch("/content/site.json?v=" + Date.now(), { cache: "no-store" });
      if (!response.ok) return;
      settings = await response.json();
    } catch (error) {
      console.warn("[Analytics] GA4 configuration unavailable.", error);
      return;
    }

    const measurementId = String(settings.ga4ConsentMeasurementId || "").trim().toUpperCase();
    if (!isValidId(measurementId)) return;

    const start = () => activate(measurementId);
    if (showPreference(measurementId, start) === "granted") start();
  }

  function activate(measurementId) {
    // Avoid duplicate Google tags if another integration is ever introduced.
    if (window.__mohyeonGa4Active) return;
    window.__mohyeonGa4Active = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    window.gtag("js", new Date());
    // Do not send specific post titles or arbitrary URL query strings to GA4.
    // Retain only campaign attribution parameters for Kakao channel reporting.
    const allowedCampaignParams = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
    const pageForAnalytics = new URL(location.origin + location.pathname);
    allowedCampaignParams.forEach((name) => {
      const value = new URLSearchParams(location.search).get(name);
      if (value && value.length <= 120) pageForAnalytics.searchParams.set(name, value);
    });
    const config = {
      page_location: pageForAnalytics.href,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    };
    try { config.page_referrer = new URL(document.referrer).origin; } catch (_) {}
    window.gtag("config", measurementId, config);

    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
    tag.setAttribute("data-mohyeon-ga4", measurementId);
    document.head.appendChild(tag);

    function track(name, parameters) {
      try { window.gtag("event", name, parameters || {}); }
      catch (error) { console.warn("[Analytics] Event not sent", error); }
    }

    document.addEventListener("click", function (event) {
      const link = event.target.closest && event.target.closest("a[href]");
      if (link) {
        let url;
        try { url = new URL(link.href, location.href); }
        catch (error) { return; }
        const host = url.hostname.toLowerCase();
        if (host === "youtube.com" || host === "youtu.be" || host.endsWith(".youtube.com") || host.endsWith(".youtu.be") || host === "youtube-nocookie.com" || host.endsWith(".youtube-nocookie.com")) {
          track("youtube_click", { link_url: url.href, page_path: location.pathname });
        } else if (host === "pf.kakao.com" || host.endsWith(".pf.kakao.com")) {
          track("kakao_channel_click", { link_url: url.href, page_path: location.pathname });
        }
      }

      if (/\/(?:sarangbang-sharing|sunday-school-news|news)\.html$/i.test(location.pathname)) {
        const rowButton = event.target.closest && event.target.closest(".news-head");
        if (rowButton) {
          const row = rowButton.closest(".news-row");
          if (row) {
            track("post_select", {
              section: location.pathname.includes("sarangbang") ? "sarangbang" : location.pathname.includes("sunday-school") ? "sunday_school" : "church_news",
              post_action: row.classList.contains("open") ? "open" : "close"
            });
          }
        }
      }
    }, false);
  }

  initialize();
})();
