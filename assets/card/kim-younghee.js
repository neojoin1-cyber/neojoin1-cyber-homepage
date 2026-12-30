(function () {
  "use strict";

  const CONFIG = window.CARD_PROFILE || {};
  const API_BASE = CONFIG.apiBase || "https://gyo6-law-info-ai.gyo6.workers.dev";
  const CARD_URL = CONFIG.cardUrl || "https://gyo6.kr/card/kim-younghee/";
  const OWNER_STORAGE_KEY = CONFIG.ownerStorageKey || "gyo6.business-card.owner.kim-younghee";
  const CONTACT_MEDIA = CONFIG.contactMedia || {
    photo: "../../assets/card/kim-younghee-portrait-20261213.jpg?v=20261213-draw1",
    logo: "https://gyo6.kr/brand/logo/png/app-icon-512.png"
  };
  const PROFILE = CONFIG.profile || {
    name: "김영희",
    organization: "유한회사 설탕과소금",
    title: "대표 · 이사",
    mobile: "010-3534-7163",
    officePhone: "054-772-7576",
    fax: "0504-034-7163",
    email: "admin@gyo6.kr",
    address: "경북 경주시 원지길12번길 56-5, 1층"
  };
  const MODES = CONFIG.modes || {
    general: {
      label: "설탕과소금 대표",
      message: "교육 현장의 경험과 기술을 바탕으로 교재·게임·디지털 도구를 만듭니다."
    },
    vocational: {
      label: "특성화고 교육지원센터",
      message: "JOB고 학습앱과 교사 자료로 학생의 연습·재도전과 학교의 지도를 돕습니다."
    },
    exam: {
      label: "AI 실전학습연구소",
      message: "수능 무료 자료와 교원임용 학습자료를 제공하고, 한국사 심화·국가직 7급은 검증 중입니다."
    },
    studio: {
      label: "디지털 프로젝트 스튜디오",
      message: "스텔라 매치를 출시하고, 앱·웹·콘텐츠 프로젝트를 기획·개발합니다."
    }
  };
  const QR_VARIANTS = CONFIG.qrVariants || {
    general: {
      image: "../../assets/card/qr-general.png",
      label: "기본 명함",
      description: "유한회사 설탕과소금 공식 명함",
      url: `${CARD_URL}?src=paper`
    },
    vocational: {
      image: "../../assets/card/qr-vocational.png",
      label: "특성화고 교육지원",
      description: "학교·교육청·교사 미팅",
      url: `${CARD_URL}?mode=vocational&src=vocational`
    },
    exam: {
      image: "../../assets/card/qr-exam.png",
      label: "AI 실전학습연구소",
      description: "수능·교원임용 학습자료",
      url: `${CARD_URL}?mode=exam&src=exam`
    },
    studio: {
      image: "../../assets/card/qr-studio.png",
      label: "디지털 프로젝트 스튜디오",
      description: "웹·앱·AI 프로젝트 미팅",
      url: `${CARD_URL}?mode=studio&src=studio`
    },
    video: {
      image: "../../assets/card/qr-job-video.png",
      label: "JOB고 3분 소개영상",
      description: "특성화고 고졸채용 올인원 학습앱",
      hint: "상대방이 QR을 비추면 JOB고 3분 소개영상이 열립니다.",
      shareText: "JOB고 3분 소개영상 | 유한회사 설탕과소금",
      url: "https://app.gyo6.kr/school-materials/promo-ai-20261209-3m.html?src=card-qr"
    },
    contact: {
      image: "../../assets/card/qr-kyh-contact.png",
      label: "연락처 바로 저장",
      description: "카메라로 찍으면 '연락처에 추가'가 바로 뜹니다",
      hint: "상대방이 휴대전화 카메라로 비추면 연락처 추가 화면이 바로 열립니다.",
      shareText: "김영희 대표·이사 | 유한회사 설탕과소금",
      url: `${CARD_URL}?src=contact-qr`
    },    stella: {
      image: "../../assets/card/qr-stella-play.png",
      label: "스텔라 매치 설치",
      description: "Google Play · Android 퍼즐 게임",
      hint: "상대방이 QR을 비추면 Google Play 설치 화면이 열립니다.",
      shareText: "스텔라 매치 | Google Play에서 설치",
      url: "https://play.google.com/store/apps/details?id=com.bubblenova.star&referrer=utm_source%3Dbusiness_card%26utm_medium%3Dcard_qr%26utm_campaign%3Dkim_card"
    }
  };
  const DEFAULT_QR_HINT = "상대방이 휴대전화 카메라로 QR을 비추면 디지털 명함이 열립니다.";

  const CARD_SLUG = CONFIG.cardSlug || "kim-younghee";
  const EXCHANGE_SLUG = CONFIG.exchangeSlug || CARD_SLUG;
  const EXCHANGE_SOURCE_PREFIX = CONFIG.exchangeSourcePrefix || "";
  const EXCHANGE_NOTE_PREFIX = CONFIG.exchangeNotePrefix || "";
  const CONTACT_FILENAME = CONFIG.contactFilename || "kim-younghee-gyo6.vcf";
  const CONTACT_VCF_URL = CONFIG.contactVcfUrl || "https://gyo6.kr/assets/card/kim-younghee-gyo6.vcf?v=20261213-vcf1";
  const SHARE_TITLE = CONFIG.shareTitle || "김영희 대표·이사 | 유한회사 설탕과소금";
  const SHARE_TEXT = CONFIG.shareText || "유한회사 설탕과소금 김영희 대표·이사 디지털 명함";
  const INSTALL_NAME = CONFIG.installName || `${PROFILE.name} 명함`;
  const CONTACT_SUCCESS = CONFIG.contactSuccess || "받은 파일을 눌러 연락처에 저장해 주세요.";
  const params = new URLSearchParams(window.location.search);
  const mode = Object.hasOwn(MODES, params.get("mode")) ? params.get("mode") : "general";
  const source = cleanParam(params.get("src"), 60) || "direct";
  const legacyOwnerRequested = params.get("owner") === "1";
  const ownerRequested = legacyOwnerRequested || source === "owner";
  let ownerStored = false;
  try {
    if (ownerRequested) window.localStorage.setItem(OWNER_STORAGE_KEY, "1");
    ownerStored = window.localStorage.getItem(OWNER_STORAGE_KEY) === "1";
  } catch {
    ownerStored = false;
  }
  const isOwnerView = ownerRequested || ownerStored;
  if (legacyOwnerRequested) {
    const stableOwnerUrl = new URL(window.location.href);
    stableOwnerUrl.searchParams.delete("owner");
    stableOwnerUrl.searchParams.set("src", "owner");
    window.history.replaceState(null, "", stableOwnerUrl);
  }
  const exchangeDialog = document.querySelector("[data-exchange-dialog]");
  const qrDialog = document.querySelector("[data-qr-dialog]");
  const installDialog = document.querySelector("[data-install-dialog]");
  const form = document.querySelector("[data-exchange-form]");
  const message = document.querySelector("[data-form-message]");
  const toast = document.querySelector("[data-toast]");
  let activeQrMode = mode;
  let installPromptEvent = null;
  let toastTimer = 0;

  applyMode();
  applyOwnerView();
  bindEvents();

  function applyMode() {
    const current = MODES[mode];
    const label = document.querySelector("[data-mode-label]");
    const modeMessage = document.querySelector("[data-mode-message]");
    if (label) label.textContent = current.label;
    if (modeMessage) modeMessage.textContent = current.message;

    document.querySelectorAll("[data-mode-link]").forEach((link) => {
      const targetMode = link.dataset.modeLink;
      const url = new URL(window.location.href);
      url.search = "";
      url.hash = "";
      url.searchParams.set("mode", targetMode);
      if (source !== "direct") url.searchParams.set("src", source);
      if (isOwnerView && !ownerStored) url.searchParams.set("owner", "1");
      link.href = url.toString();
      link.classList.toggle("is-active", targetMode === mode);
      if (targetMode === mode) link.setAttribute("aria-current", "true");
    });
  }

  function applyOwnerView() {
    const qrButton = document.querySelector("[data-show-qr]");
    const installButton = document.querySelector("[data-install-card]");
    if (qrButton) qrButton.hidden = !isOwnerView;
    if (installButton) installButton.hidden = !isOwnerView || isStandaloneApp();
    document.body.dataset.cardView = isOwnerView ? "owner" : "visitor";
  }

  function bindEvents() {
    document.querySelectorAll("[data-save-contact]").forEach((button) => {
      button.addEventListener("click", downloadVcard);
    });
    document.querySelectorAll("[data-open-exchange]").forEach((button) => {
      button.addEventListener("click", openExchange);
    });
    document.querySelector("[data-show-qr]")?.addEventListener("click", openQr);
    document.querySelector("[data-install-card]")?.addEventListener("click", installCardApp);
    document.querySelector("[data-close-exchange]")?.addEventListener("click", closeExchange);
    document.querySelector("[data-close-qr]")?.addEventListener("click", closeQr);
    document.querySelector("[data-close-install]")?.addEventListener("click", closeInstallDialog);
    document.querySelector("[data-share-card]")?.addEventListener("click", () => shareCard(mode));
    document.querySelector("[data-share-qr]")?.addEventListener("click", () => shareCard(activeQrMode, QR_VARIANTS[activeQrMode].url, QR_VARIANTS[activeQrMode].shareText));
    document.querySelector("[data-copy-qr-url]")?.addEventListener("click", copyQrUrl);
    document.querySelectorAll("[data-qr-mode]").forEach((button) => {
      button.addEventListener("click", () => renderQr(button.dataset.qrMode));
    });
    exchangeDialog?.addEventListener("click", (event) => {
      if (event.target === exchangeDialog) closeExchange();
    });
    qrDialog?.addEventListener("click", (event) => {
      if (event.target === qrDialog) closeQr();
    });
    installDialog?.addEventListener("click", (event) => {
      if (event.target === installDialog) closeInstallDialog();
    });
    form?.addEventListener("submit", submitExchange);
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      installPromptEvent = event;
      applyOwnerView();
    });
    window.addEventListener("appinstalled", () => {
      installPromptEvent = null;
      applyOwnerView();
      showToast(`${INSTALL_NAME} 앱을 홈 화면에 설치했습니다.`);
    });
  }

  async function buildVcard() {
    const note = `${MODES[mode].label} | ${MODES[mode].message}`;
    const photo = await loadVcardImage(CONTACT_MEDIA.photo);
    const mobile = PROFILE.mobile || PROFILE.phone || "";
    const officePhone = PROFILE.officePhone || "";
    const fax = PROFILE.fax || "";
    const lines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${escapeVcard(PROFILE.name)}`,
      `N:${escapeVcard(PROFILE.name)};;;;`,
      `ORG:${escapeVcard(PROFILE.organization)}`,
      `TITLE:${escapeVcard(PROFILE.title)}`,
      photo ? `PHOTO;ENCODING=b;TYPE=JPEG:${photo}` : "",
      `LOGO;VALUE=uri:${CONTACT_MEDIA.logo}`,
      mobile ? `TEL;TYPE=CELL:${mobile.replaceAll("-", "")}` : "",
      officePhone ? `TEL;TYPE=WORK,VOICE:${officePhone.replaceAll("-", "")}` : "",
      fax ? `TEL;TYPE=WORK,FAX:${fax.replaceAll("-", "")}` : "",
      `EMAIL;TYPE=WORK:${PROFILE.email}`,
      `URL:${PROFILE.website || CARD_URL}`,
      PROFILE.vcardAddress ? `ADR;TYPE=WORK:${PROFILE.vcardAddress}` : `ADR;TYPE=WORK:;;${escapeVcard(PROFILE.address)};;;;대한민국`,
      `NOTE:${escapeVcard(note)}`,
      "END:VCARD"
    ].filter(Boolean);
    return `${lines.map(foldVcardLine).join("\r\n")}\r\n`;
  }

  function contactDevice() {
    const ua = navigator.userAgent || "";
    const ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const android = /Android/i.test(ua);
    const inApp = /KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\/|; wv\)|DaumApps|everytimeApp|BAND\//i.test(ua);
    return { ios, android, inApp };
  }

  function buildAndroidContactIntent() {
    const e = (value) => encodeURIComponent(String(value || ""));
    const digits = (value) => String(value || "").replaceAll("-", "");
    const parts = [
      "action=android.intent.action.INSERT",
      "type=vnd.android.cursor.dir/raw_contact",
      `S.name=${e(PROFILE.name)}`,
      `S.company=${e(PROFILE.organization)}`,
      `S.job_title=${e(PROFILE.title)}`,
      `S.phone=${e(digits(PROFILE.mobile || PROFILE.phone))}`,
      "i.phone_type=2",
      PROFILE.officePhone ? `S.secondary_phone=${e(digits(PROFILE.officePhone))}` : "",
      PROFILE.officePhone ? "i.secondary_phone_type=3" : "",
      `S.email=${e(PROFILE.email)}`,
      "i.email_type=2",
      PROFILE.address ? `S.postal=${e(PROFILE.address)}` : "",
      PROFILE.address ? "i.postal_type=2" : "",
      `S.browser_fallback_url=${e(CONTACT_VCF_URL)}`
    ].filter(Boolean);
    return `intent:#Intent;${parts.join(";")};end`;
  }

  async function downloadVcard() {
    const device = contactDevice();
    if (CONTACT_VCF_URL && device.ios) {
      showToast("열린 화면에서 '새로운 연락처 생성'을 누르면 사진까지 저장됩니다.");
      window.location.href = CONTACT_VCF_URL;
      return;
    }
    return downloadVcardFile(device);
  }

  function showSaveGuide(device) {
    if (!device.android) return;
    document.querySelector(".save-guide")?.remove();
    if (toast) { window.clearTimeout(toastTimer); toast.hidden = true; }
    const sheet = document.createElement("div");
    sheet.className = "save-guide";
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-label", "연락처 저장 방법");
    sheet.innerHTML = `
      <div class="save-guide__card">
        <p class="save-guide__title">거의 다 됐어요! 세 번만 누르면 저장돼요</p>
        <ol>
          <li>화면 위(또는 아래)에 뜬 <b>'열기'</b>를 누르세요<br><small>안 보이면 알림창의 '다운로드 완료'를 누르세요</small></li>
          <li>앱을 고르라고 하면 <b>'연락처'</b>를 누르세요</li>
          <li>연락처 화면에서 <b>'가져오기'</b>(또는 '저장')를 누르세요</li>
        </ol>
        <button type="button" class="save-guide__close">알겠어요</button>
      </div>`;
    sheet.addEventListener("click", (event) => {
      if (event.target === sheet || event.target.closest(".save-guide__close")) sheet.remove();
    });
    document.body.append(sheet);
  }

  async function downloadVcardFile(device = contactDevice()) {
    const buttons = [...document.querySelectorAll("[data-save-contact]")];
    buttons.forEach((button) => { button.disabled = true; });
    showToast("회사 연락처를 준비하고 있습니다.");
    try {
      const blob = new Blob([await buildVcard()], { type: "text/vcard" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      const stamp = new Date().toTimeString().slice(0, 8).replaceAll(":", "");
      anchor.download = device.android ? CONTACT_FILENAME.replace(/\.vcf$/i, `-${stamp}.vcf`) : CONTACT_FILENAME;
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
      if (device.android) showSaveGuide(device); else showToast(CONTACT_SUCCESS);
    } catch {
      showToast("연락처 파일을 만들지 못했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      buttons.forEach((button) => { button.disabled = false; });
    }
  }

  async function loadVcardImage(path) {
    try {
      const response = await fetch(new URL(path, document.baseURI));
      if (!response.ok) return "";
      const blob = await response.blob();
      return await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.addEventListener("load", () => resolve(String(reader.result || "").split(",")[1] || ""), { once: true });
        reader.addEventListener("error", () => reject(reader.error), { once: true });
        reader.readAsDataURL(blob);
      });
    } catch {
      return "";
    }
  }

  function foldVcardLine(line) {
    const encoder = new TextEncoder();
    if (encoder.encode(line).length <= 75) return line;
    const folded = [];
    let current = "";
    let byteLimit = 75;
    for (const character of line) {
      if (current && encoder.encode(current + character).length > byteLimit) {
        folded.push(folded.length ? ` ${current}` : current);
        current = character;
        byteLimit = 74;
      } else {
        current += character;
      }
    }
    if (current) folded.push(folded.length ? ` ${current}` : current);
    return folded.join("\r\n");
  }

  async function shareCard(sharedMode = mode, explicitUrl = "", explicitText = "") {
    const shareUrl = explicitUrl || buildOfficialUrl(sharedMode, "share");
    const shareData = {
      title: explicitText || SHARE_TITLE,
      text: explicitText || MODES[sharedMode]?.shareText || SHARE_TEXT,
      url: shareUrl
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      await copyText(shareUrl);
      showToast("디지털 명함 주소를 복사했습니다.");
    } catch (error) {
      if (error?.name !== "AbortError") showToast("주소를 복사하지 못했습니다.");
    }
  }

  function openExchange() {
    if (!exchangeDialog) return;
    if (typeof exchangeDialog.showModal === "function") {
      exchangeDialog.showModal();
    } else {
      exchangeDialog.setAttribute("open", "");
    }
    window.setTimeout(() => form?.elements.name?.focus({ preventScroll: true }), 0);
  }

  function closeExchange() {
    if (!exchangeDialog) return;
    if (typeof exchangeDialog.close === "function") exchangeDialog.close();
    else exchangeDialog.removeAttribute("open");
  }

  function openQr() {
    if (!qrDialog) return;
    renderQr(mode);
    if (typeof qrDialog.showModal === "function") qrDialog.showModal();
    else qrDialog.setAttribute("open", "");
  }

  function closeQr() {
    if (!qrDialog) return;
    if (typeof qrDialog.close === "function") qrDialog.close();
    else qrDialog.removeAttribute("open");
  }

  async function installCardApp() {
    if (isStandaloneApp()) {
      showToast("이미 홈 화면 명함 앱으로 실행 중입니다.");
      return;
    }
    if (installPromptEvent) {
      installPromptEvent.prompt();
      const choice = await installPromptEvent.userChoice;
      installPromptEvent = null;
      if (choice.outcome === "accepted") {
        showToast("명함 앱을 홈 화면에 추가하고 있습니다.");
      }
      return;
    }
    if (typeof installDialog?.showModal === "function") installDialog.showModal();
    else installDialog?.setAttribute("open", "");
  }

  function closeInstallDialog() {
    if (!installDialog) return;
    if (typeof installDialog.close === "function") installDialog.close();
    else installDialog.removeAttribute("open");
  }

  function isStandaloneApp() {
    return window.matchMedia?.("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }

  function renderQr(nextMode) {
    if (!Object.hasOwn(QR_VARIANTS, nextMode)) return;
    activeQrMode = nextMode;
    const variant = QR_VARIANTS[nextMode];
    const image = document.querySelector("[data-qr-image]");
    if (image) {
      image.src = variant.image;
      image.alt = variant.hint ? `${variant.label} QR` : `${PROFILE.name} ${variant.label} 디지털 명함 QR`;
    }
    const label = document.querySelector("[data-qr-label]");
    const description = document.querySelector("[data-qr-description]");
    if (label) label.textContent = variant.label;
    if (description) description.textContent = variant.description;
    const hint = document.querySelector(".qr-dialog__hint");
    if (hint && qrDialog?.contains(hint)) hint.textContent = variant.hint || DEFAULT_QR_HINT;
    document.querySelectorAll("[data-qr-mode]").forEach((button) => {
      const selected = button.dataset.qrMode === nextMode;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  async function copyQrUrl() {
    try {
      await copyText(QR_VARIANTS[activeQrMode].url);
      showToast("선택한 명함 주소를 복사했습니다.");
    } catch {
      showToast("주소를 복사하지 못했습니다.");
    }
  }

  function buildOfficialUrl(selectedMode, selectedSource) {
    const url = new URL(CARD_URL);
    if (selectedMode !== "general") url.searchParams.set("mode", selectedMode);
    url.searchParams.set("src", selectedSource);
    return url.toString();
  }

  async function copyText(value) {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return;
    }
    const input = document.createElement("textarea");
    input.value = value;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.append(input);
    input.select();
    const copied = document.execCommand("copy");
    input.remove();
    if (!copied) throw new Error("copy failed");
  }

  async function submitExchange(event) {
    event.preventDefault();
    if (!form || !message) return;

    const data = new FormData(form);
    const phone = data.get("phone")?.toString().trim() || "";
    const email = data.get("email")?.toString().trim() || "";
    if (!phone && !email) {
      setMessage("전화번호 또는 이메일 중 하나를 입력해 주세요.");
      form.elements.phone?.focus();
      return;
    }

    const submitButton = form.querySelector("button[type='submit']");
    if (submitButton) submitButton.disabled = true;
    setMessage("명함을 안전하게 교환하는 중입니다.");

    try {
      const response = await fetch(`${API_BASE}/api/card/exchange`, {
        method: "POST",
        headers: { accept: "application/json", "content-type": "application/json" },
        body: JSON.stringify({
          cardSlug: EXCHANGE_SLUG,
          name: data.get("name")?.toString() || "",
          phone,
          email,
          organization: data.get("organization")?.toString() || "",
          title: data.get("title")?.toString() || "",
          note: (EXCHANGE_NOTE_PREFIX + (data.get("note")?.toString() || "")).slice(0, 300),
          website: data.get("website")?.toString() || "",
          mode,
          source: (EXCHANGE_SOURCE_PREFIX + source).slice(0, 60),
          consent: data.get("consent") === "yes",
          consentVersion: "card-exchange-2026-08-04"
        })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.error) {
        throw new Error(result.error || `명함 교환 오류 (${response.status})`);
      }

      form.reset();
      setMessage(`명함 교환이 완료되었습니다. ${PROFILE.name}님의 연락처도 저장해 주세요.`, true);
      downloadVcard();
      window.setTimeout(closeExchange, 1800);
    } catch (error) {
      setMessage(error.message || "명함을 교환하지 못했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  }

  function setMessage(text, success = false) {
    if (!message) return;
    message.textContent = text;
    message.classList.toggle("is-success", success);
  }

  function showToast(text) {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = text;
    toast.hidden = false;
    toastTimer = window.setTimeout(() => { toast.hidden = true; }, 2800);
  }

  function escapeVcard(value) {
    return String(value || "")
      .replaceAll("\\", "\\\\")
      .replaceAll("\n", "\\n")
      .replaceAll(";", "\\;")
      .replaceAll(",", "\\,");
  }

  function cleanParam(value, maxLength) {
    return String(value || "")
      .trim()
      .replace(/[^a-zA-Z0-9._-]/g, "")
      .slice(0, maxLength);
  }
})();
