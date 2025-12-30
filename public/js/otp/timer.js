document.addEventListener("DOMContentLoaded", function () {
  const TIMER_KEY = "otp_expire_time";
  const OTP_DURATION = 120; // 2 minutes

  const timerElement = document.getElementById("timer");
  const resendLink = document.getElementById("resendOtp");
  const sendBtn = document.getElementById("otp-btn");

  if (!timerElement || !resendLink || !sendBtn) return;

  const disableResend = () => {
    resendLink.style.pointerEvents = "none";
    resendLink.style.opacity = "0.5";
  };

  const enableResend = () => {
    resendLink.style.pointerEvents = "auto";
    resendLink.style.opacity = "1";
  };

  const disableSend = () => {
    sendBtn.style.pointerEvents = "none";
    sendBtn.style.opacity = "0.5";
  };

  const enableSend = () => {
    sendBtn.style.pointerEvents = "auto";
    sendBtn.style.opacity = "1";
  };

  const startTimer = (expireTime) => {
    const interval = setInterval(() => {
      const now = Math.floor(Date.now() / 1000);
      const remaining = expireTime - now;

      if (remaining <= 0) {
        clearInterval(interval);
        timerElement.textContent = "00:00";
        enableResend();
        disableSend();
        localStorage.removeItem(TIMER_KEY);
        return;
      }

      const minutes = Math.floor(remaining / 60);
      const seconds = remaining % 60;
      timerElement.textContent =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");
    }, 1000);
  };

  let expireTime = parseInt(localStorage.getItem(TIMER_KEY), 10);

  const now = Math.floor(Date.now() / 1000);
  if (!expireTime || expireTime <= now) {
    // Timer not set or expired → start new timer
    expireTime = now + OTP_DURATION;
    localStorage.setItem(TIMER_KEY, expireTime);
  }

  disableResend();
  enableSend();
  startTimer(expireTime);
});
