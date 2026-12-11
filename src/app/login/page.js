"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { authRequest } from "@/lib/api";
import PasswordInput from "@/components/PasswordInput";
import { useLanguage } from "@/context/LanguageContext";

const LOGIN_COPY = {
  EN: {
    welcomeBack: "WELCOME BACK",
    loginTitle: "Login",
    email: "Email",
    password: "Password",
    passwordPh: "Enter your password",
    forgotLink: "Forgot password?",
    loginBtn: "Login",
    noAccount: "Don't have an account?",
    createAccount: "Create Account",
    recoveryEyebrow: "ACCOUNT RECOVERY",
    forgotTitle: "Forgot Password",
    accountEmail: "Account Email",
    accountEmailPh: "Enter your registered email",
    sendOtpBtn: "Send Verify Code (OTP)",
    backToLogin: "Back to Login",
    verifyEyebrow: "EMAIL VERIFICATION",
    verifyTitle: "Verify Code",
    otpSentTo: "OTP Code sent to",
    otpPh: "Enter verification code",
    verifyBtn: "Verify",
    resetEyebrow: "SET NEW PASSWORD",
    resetTitle: "Reset Password",
    newPassword: "New Password",
    newPasswordPh: "Min 8 chars, A-Z, a-z, 0-9, symbol",
    confirmPassword: "Confirm Password",
    confirmPasswordPh: "Re-enter new password",
    doneBtn: "Done",
    errInvalidLogin: "Invalid email or password.",
    errEnterEmail: "Please enter your account email.",
    errSendOtp: "Failed to send verification code.",
    errOtpLen: "Please enter the 6-digit verification code sent to your email.",
    errOtpInvalid: "Invalid verification code.",
    errPwdRegex:
      "Password must be at least 8 characters and include uppercase, lowercase, number, and special symbol.",
    errPwdMismatch: "New password and confirm password do not match.",
    errResetFail: "Failed to reset password.",
    msgOtpSent: "6-digit verification code sent to",
    msgOtpConfirmed: "Verification code confirmed. Please set your new password.",
    msgPwdUpdated: "Password updated successfully. Please login with your new password.",
  },
  AR: {
    welcomeBack: "مرحباً بعودتك",
    loginTitle: "تسجيل الدخول",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    passwordPh: "أدخل كلمة المرور",
    forgotLink: "نسيت كلمة المرور؟",
    loginBtn: "تسجيل الدخول",
    noAccount: "ليس لديك حساب؟",
    createAccount: "إنشاء حساب",
    recoveryEyebrow: "استعادة الحساب",
    forgotTitle: "نسيت كلمة المرور",
    accountEmail: "البريد الإلكتروني للحساب",
    accountEmailPh: "أدخل بريدك الإلكتروني المسجل",
    sendOtpBtn: "إرسال رمز التحقق (OTP)",
    backToLogin: "العودة لتسجيل الدخول",
    verifyEyebrow: "التحقق من البريد الإلكتروني",
    verifyTitle: "تأكيد الرمز",
    otpSentTo: "تم إرسال رمز التحقق إلى",
    otpPh: "أدخل رمز التحقق",
    verifyBtn: "تحقق",
    resetEyebrow: "تعيين كلمة مرور جديدة",
    resetTitle: "إعادة تعيين كلمة المرور",
    newPassword: "كلمة المرور الجديدة",
    newPasswordPh: "8 أحرف على الأقل تشمل حرف كبير وصغير ورقم ورمز",
    confirmPassword: "تأكيد كلمة المرور",
    confirmPasswordPh: "أعد إدخال كلمة المرور الجديدة",
    doneBtn: "تم",
    errInvalidLogin: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
    errEnterEmail: "يرجى إدخال البريد الإلكتروني للحساب.",
    errSendOtp: "فشل إرسال رمز التحقق.",
    errOtpLen: "يرجى إدخال رمز التحقق المكون من 6 أرقام المرسل إلى بريدك.",
    errOtpInvalid: "رمز التحقق غير صحيح.",
    errPwdRegex:
      "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل وتشمل حرفاً كبيراً وصغيراً ورقماً ورمزاً خاصاً.",
    errPwdMismatch: "كلمة المرور الجديدة وتأكيد كلمة المرور غير متطابقتين.",
    errResetFail: "فشل إعادة تعيين كلمة المرور.",
    msgOtpSent: "تم إرسال رمز تحقق من 6 أرقام إلى",
    msgOtpConfirmed: "تم تأكيد رمز التحقق. يرجى تعيين كلمة مرور جديدة.",
    msgPwdUpdated: "تم تحديث كلمة المرور بنجاح. يرجى تسجيل الدخول بكلمة المرور الجديدة.",
  },
};

const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

export default function LoginPage() {
  const { lang } = useLanguage();
  const c = LOGIN_COPY[lang] || LOGIN_COPY.EN;
  // mode: "login" | "forgot-email" | "forgot-otp" | "forgot-reset"
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Forgot password flow states
  const [forgotEmail, setForgotEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    try {
      const res = await authRequest({ action: "login", email, password });
      localStorage.setItem("aviorr_user", JSON.stringify(res.user));
      window.location.href = "/account";
    } catch (err) {
      setErrorMsg(lang === "AR" ? c.errInvalidLogin : err.message || c.errInvalidLogin);
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (!forgotEmail.trim()) {
      setErrorMsg(c.errEnterEmail);
      return;
    }
    try {
      const res = await authRequest({
        action: "send_reset_otp",
        email: forgotEmail.trim(),
      });
      setStatusMsg(lang === "AR" ? `${c.msgOtpSent} ${forgotEmail}.` : res.message || `${c.msgOtpSent} ${forgotEmail}.`);
      setMode("forgot-otp");
    } catch (err) {
      setErrorMsg(lang === "AR" ? c.errSendOtp : err.message || c.errSendOtp);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (otp.trim().length < 6) {
      setErrorMsg(c.errOtpLen);
      return;
    }
    try {
      await authRequest({
        action: "verify_reset_otp",
        email: forgotEmail.trim(),
        code: otp.trim(),
      });
      setStatusMsg(c.msgOtpConfirmed);
      setMode("forgot-reset");
    } catch (err) {
      setErrorMsg(lang === "AR" ? c.errOtpInvalid : err.message || c.errOtpInvalid);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (!PASSWORD_REGEX.test(newPassword)) {
      setErrorMsg(c.errPwdRegex);
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setErrorMsg(c.errPwdMismatch);
      return;
    }
    try {
      await authRequest({
        action: "reset_password",
        email: forgotEmail.trim(),
        code: otp.trim(),
        newPassword,
      });
      setOtp("");
      setNewPassword("");
      setConfirmNewPassword("");
      setStatusMsg(c.msgPwdUpdated);
      setMode("login");
    } catch (err) {
      setErrorMsg(lang === "AR" ? c.errResetFail : err.message || c.errResetFail);
    }
  };

  return (
    <>
      <Header />
      <main className="auth-page">
        <div className="auth-card">
          {mode === "login" && (
            <>
              <p className="auth-eyebrow">{c.welcomeBack}</p>
              <h1 className="auth-title">{c.loginTitle}</h1>

              {statusMsg && <p className="auth-success">{statusMsg}</p>}
              {errorMsg && <p className="auth-error">{errorMsg}</p>}

              <form onSubmit={handleLoginSubmit} className="auth-form">
                <div className="auth-field">
                  <label htmlFor="login-email">{c.email}</label>
                  <input
                    id="login-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>

                <div className="auth-field">
                  <label htmlFor="login-password">{c.password}</label>
                  <PasswordInput
                    id="login-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={c.passwordPh}
                  />
                </div>

                <div className="auth-forgot-row">
                  <button
                    type="button"
                    className="auth-link-btn"
                    onClick={() => {
                      setErrorMsg("");
                      setStatusMsg("");
                      setForgotEmail(email);
                      setMode("forgot-email");
                    }}
                  >
                    {c.forgotLink}
                  </button>
                </div>

                <button type="submit" className="auth-submit-btn">
                  {c.loginBtn}
                </button>
              </form>

              <p className="auth-switch-text">
                {c.noAccount}{" "}
                <Link href="/register">{c.createAccount}</Link>
              </p>
            </>
          )}

          {mode === "forgot-email" && (
            <>
              <p className="auth-eyebrow">{c.recoveryEyebrow}</p>
              <h1 className="auth-title">{c.forgotTitle}</h1>
              {errorMsg && <p className="auth-error">{errorMsg}</p>}

              <form onSubmit={handleSendOtp} className="auth-form">
                <div className="auth-field">
                  <label htmlFor="forgot-email">{c.accountEmail}</label>
                  <input
                    id="forgot-email"
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder={c.accountEmailPh}
                  />
                </div>

                <button type="submit" className="auth-submit-btn">
                  {c.sendOtpBtn}
                </button>

                <button
                  type="button"
                  className="auth-secondary-btn"
                  onClick={() => {
                    setErrorMsg("");
                    setStatusMsg("");
                    setMode("login");
                  }}
                >
                  {c.backToLogin}
                </button>
              </form>
            </>
          )}

          {mode === "forgot-otp" && (
            <>
              <p className="auth-eyebrow">{c.verifyEyebrow}</p>
              <h1 className="auth-title">{c.verifyTitle}</h1>
              {statusMsg && <p className="auth-success">{statusMsg}</p>}
              {errorMsg && <p className="auth-error">{errorMsg}</p>}

              <form onSubmit={handleVerifyOtp} className="auth-form">
                <div className="auth-field">
                  <label htmlFor="forgot-otp">{c.otpSentTo} {forgotEmail}</label>
                  <input
                    id="forgot-otp"
                    type="text"
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder={c.otpPh}
                  />
                </div>

                <button type="submit" className="auth-submit-btn">
                  {c.verifyBtn}
                </button>
              </form>
            </>
          )}

          {mode === "forgot-reset" && (
            <>
              <p className="auth-eyebrow">{c.resetEyebrow}</p>
              <h1 className="auth-title">{c.resetTitle}</h1>
              {statusMsg && <p className="auth-success">{statusMsg}</p>}
              {errorMsg && <p className="auth-error">{errorMsg}</p>}

              <form onSubmit={handleResetPassword} className="auth-form">
                <div className="auth-field">
                  <label htmlFor="new-password">{c.newPassword}</label>
                  <input
                    id="new-password"
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder={c.newPasswordPh}
                  />
                </div>

                <div className="auth-field">
                  <label htmlFor="confirm-new-password">{c.confirmPassword}</label>
                  <input
                    id="confirm-new-password"
                    type="password"
                    required
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    placeholder={c.confirmPasswordPh}
                  />
                </div>

                <button type="submit" className="auth-submit-btn">
                  {c.doneBtn}
                </button>
              </form>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
