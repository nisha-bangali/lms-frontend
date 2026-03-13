import React, { useState, useEffect, useRef, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function ForgotPasswordOTP() {
  const [step, setStep] = useState("enter"); // enter → verify → reset → done
  const [loading, setLoading] = useState(false);

  const {url} = useContext(AuthContext)
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [resetToken, setResetToken] = useState(null);

  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  const [timer, setTimer] = useState(0);
  const timerRef = useRef(null);

  // Timer for OTP resend
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startTimer = (seconds) => {
    setTimer(seconds);
    timerRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const formatTimer = (s) => {
    const mm = Math.floor(s / 60).toString().padStart(2, "0");
    const ss = (s % 60).toString().padStart(2, "0");
    return `${mm}:${ss}`;
  };

  // POST helper
  const postData = async (url, data) => {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.msg || errData.message || `Error ${res.status}`);
    }
    return res.json();
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!email.trim()) return setError("Please enter your email.");

    setLoading(true);
    try {
      const res = await postData(
        `${url}/api/user/forgot-password`,
        { email }
      );
      setMessage(res.msg || "OTP sent successfully.");
      setStep("verify");
      startTimer(300); // 5 minutes
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!otp.trim()) return setError("Please enter OTP.");

    setLoading(true);
    try {
      const res = await postData(
        `${url}/api/user/verify-otp`,
        { email, otp }
      );
      setMessage(res.msg || "OTP verified.");
      setResetToken(res.resetToken);
      setStep("reset");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!newPassword) return setError("Please enter a new password.");
    if (newPassword.length < 6)
      return setError("Password must be at least 6 characters.");
    if (newPassword !== confirmPassword) return setError("Passwords do not match.");

    setLoading(true);
    try {
      const res = await postData(
        `${url}/api/user/reset-password`,
        { email, newPassword, resetToken  }
      );
      setMessage(res.msg || "Password reset successful.");
      setStep("done");
      setOtp("");
      setNewPassword("");
      setConfirmPassword("");
      setTimer(0);
      if (timerRef.current) clearInterval(timerRef.current);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (timer > 0) return;
    if (!email.trim()) return setError("Please enter your email first.");

    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const res = await postData(
        `${url}/api/user/forgot-password`,
        { email }
      );
      setMessage(res.msg || "OTP resent successfully.");
      startTimer(300);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white rounded-xl shadow-md p-6 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Forgot Password</h2>

        {error && <div className="mb-3 px-3 py-2 bg-red-100 text-red-700 rounded">{error}</div>}
        {message && <div className="mb-3 px-3 py-2 bg-green-100 text-green-700 rounded">{message}</div>}

        {step === "enter" && (
          <form onSubmit={handleSendOtp}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-4"
              placeholder="Enter your email"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500"
            >
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </form>
        )}

        {step === "verify" && (
          <form onSubmit={handleVerifyOtp}>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-4"
              placeholder="Enter OTP"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
            <div className="flex justify-between items-center mt-2">
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={loading || timer > 0}
                className="text-sm text-indigo-600 underline"
              >
                {timer > 0 ? `Resend OTP (${formatTimer(timer)})` : "Resend OTP"}
              </button>
              <p
                onClick={() => setStep("enter")}
                className="text-sm text-indigo-600 underline cursor-pointer"
              >
                Edit Email
              </p>
            </div>
          </form>
        )}

        {step === "reset" && (
          <form onSubmit={handleResetPassword}>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-3"
              placeholder="New Password"
              required
            />
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-4"
              placeholder="Confirm Password"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500"
            >
              {loading ? "Resetting..." : "Set New Password"}
            </button>
          </form>
        )}

        {step === "done" && (
          <div className="text-center">
            <h4 className="text-lg font-medium mb-2">Password Reset Successful</h4>
            <a
              href="/login"
              className="inline-block px-6 py-2 bg-indigo-600 text-white rounded"
            >
              Go to Login
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
