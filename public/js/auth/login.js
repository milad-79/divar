const btn = document.getElementById("login-btn");
const otpBtn = document.getElementById("otp-btn");

if (btn) {
  btn.addEventListener("click", async (e) => {
    e.preventDefault();
    email = document.getElementById("email").value;

    try {
      const res = await fetch("/auth/send-otp", {
        method: "POST",
        body: JSON.stringify({ email }),
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("email", email);
        window.location.href = "/auth/otp";
      } else {
        alert(data.message || "Failed to send OTP");
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
    }
  });
}

if (otpBtn) {
  otpBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    const otpCode = document.getElementById("otp-input").value;
    const email = localStorage.getItem("email");

    try {
      const res = await fetch("/auth/check-otp", {
        method: "POST",
        body: JSON.stringify({ code: otpCode, email }),
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();

      if (res.ok) {
        window.location.href = "/";
      } else {
        alert(data.message || "OTP verification failed");
      }
    } catch (error) {
      console.error("Error verifying OTP:", error);
    }
  });
}
