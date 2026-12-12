"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { COUNTRY_CODES } from "@/data/countryCodes";
import { authRequest } from "@/lib/api";
import PasswordInput from "@/components/PasswordInput";
import { useLanguage } from "@/context/LanguageContext";

const REG_COPY = {
  EN: {
    eyebrow: "JOIN Aviorr",
    title: "Create Account",
    firstName: "First Name",
    lastName: "Last Name",
    email: "Email",
    phone: "Phone Number",
    phonePh: "Phone number",
    country: "Country",
    city: "City",
    zipCode: "Zip Code (Optional)",
    zipPh: "Zip code (optional)",
    fullAddress: "Full Address",
    addressPh: "House no., Street, Landmark",
    password: "Password",
    passwordPh: "Min 8 chars, A-Z, a-z, 0-9, symbol",
    confirmPassword: "Confirm Password",
    confirmPh: "Confirm password",
    sendCode: "Send Verification Code",
    sendingCode: "Sending Code...",
    otpLabel: "6-Digit Verification Code sent to",
    otpPh: "Enter 6-digit code",
    verifyCreate: "Verify & Create Account",
    verifying: "Verifying...",
    resendOtp: "Resend Verification Code",
    editDetails: "Edit Registration Details",
    alreadyAccount: "Already have an account?",
    loginLink: "Login",
    errPwdRegex:
      "Password must be at least 8 characters with at least one uppercase letter, one lowercase letter, one number, and one special symbol.",
    errPwdMismatch: "Password and Confirm Password do not match.",
    errSendOtp: "Failed to send verification code.",
    errOtpLen: "Please enter the 6-digit verification code from your email.",
    errOtpInvalid: "Invalid verification code.",
    msgOtpSent: "6-digit verification code sent to",
    msgSuccess: "Email verified & registration successful! Redirecting...",
  },
  AR: {
    eyebrow: "انضم إلى Aviorr",
    title: "إنشاء حساب",
    firstName: "الاسم الأول",
    lastName: "اسم العائلة",
    email: "البريد الإلكتروني",
    phone: "رقم الهاتف",
    phonePh: "رقم الهاتف",
    country: "الدولة",
    city: "المدينة",
    zipCode: "الرمز البريدي (اختياري)",
    zipPh: "الرمز البريدي (اختياري)",
    fullAddress: "العنوان الكامل",
    addressPh: "رقم المنزل، الشارع، أقرب معلم",
    password: "كلمة المرور",
    passwordPh: "8 أحرف على الأقل تشمل حرف كبير وصغير ورقم ورمز",
    confirmPassword: "تأكيد كلمة المرور",
    confirmPh: "تأكيد كلمة المرور",
    sendCode: "إرسال رمز التحقق",
    sendingCode: "جارٍ الإرسال...",
    otpLabel: "تم إرسال رمز تحقق من 6 أرقام إلى",
    otpPh: "أدخل الرمز المكون من 6 أرقام",
    verifyCreate: "تأكيد وإنشاء الحساب",
    verifying: "جارٍ التحقق...",
    resendOtp: "إعادة إرسال رمز التحقق",
    editDetails: "تعديل بيانات التسجيل",
    alreadyAccount: "لديك حساب بالفعل؟",
    loginLink: "تسجيل الدخول",
    errPwdRegex:
      "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل وتشمل حرفاً كبيراً وصغيراً ورقماً ورمزاً خاصاً.",
    errPwdMismatch: "كلمة المرور وتأكيد كلمة المرور غير متطابقتين.",
    errSendOtp: "فشل إرسال رمز التحقق.",
    errOtpLen: "يرجى إدخال رمز التحقق المكون من 6 أرقام من بريدك الإلكتروني.",
    errOtpInvalid: "رمز التحقق غير صحيح.",
    msgOtpSent: "تم إرسال رمز تحقق من 6 أرقام إلى",
    msgSuccess: "تم تأكيد البريد الإلكتروني والتسجيل بنجاح! جارٍ التحويل...",
  },
};

const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

export default function RegisterPage() {
  const { lang } = useLanguage();
  const c = REG_COPY[lang] || REG_COPY.EN;
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    countryCode: "+971",
    phone: "",
    country: "",
    city: "",
    zipCode: "",
    fullAddress: "",
    password: "",
    confirmPassword: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [step, setStep] = useState("form"); // "form" | "verify"
  const [otpCode, setOtpCode] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!PASSWORD_REGEX.test(form.password)) {
      setErrorMsg(c.errPwdRegex);
      return;
    }

    if (form.password !== form.confirmPassword) {
      setErrorMsg(c.errPwdMismatch);
      return;
    }

    setSubmitting(true);
    try {
      const res = await authRequest({ action: "send_register_otp", ...form });
      setSuccessMsg(
        lang === "AR"
          ? `${c.msgOtpSent} ${form.email}.`
          : res.message || `${c.msgOtpSent} ${form.email}.`
      );
      setStep("verify");
    } catch (err) {
      setErrorMsg(lang === "AR" ? c.errSendOtp : err.message || c.errSendOtp);
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    if (otpCode.trim().length !== 6) {
      setErrorMsg(c.errOtpLen);
      return;
    }
    setSubmitting(true);
    try {
      const res = await authRequest({
        action: "verify_register_otp",
        email: form.email,
        code: otpCode.trim(),
      });
      localStorage.setItem("aviorr_user", JSON.stringify(res.user));
      setSuccessMsg(c.msgSuccess);
      setTimeout(() => {
        window.location.href = "/account";
      }, 900);
    } catch (err) {
      setErrorMsg(lang === "AR" ? c.errOtpInvalid : err.message || c.errOtpInvalid);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Header />
      <main className="auth-page">
        <div className="auth-card auth-card-wide">
          <p className="auth-eyebrow">{c.eyebrow}</p>
          <h1 className="auth-title">{c.title}</h1>

          {errorMsg && <p className="auth-error">{errorMsg}</p>}
          {successMsg && <p className="auth-success">{successMsg}</p>}

          {step === "form" ? (
            <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-grid-2">
              <div className="auth-field">
                <label htmlFor="reg-first-name">{c.firstName}</label>
                <input
                  id="reg-first-name"
                  type="text"
                  required
                  value={form.firstName}
                  onChange={handleChange("firstName")}
                  placeholder={c.firstName}
                />
              </div>

              <div className="auth-field">
                <label htmlFor="reg-last-name">{c.lastName}</label>
                <input
                  id="reg-last-name"
                  type="text"
                  required
                  value={form.lastName}
                  onChange={handleChange("lastName")}
                  placeholder={c.lastName}
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="reg-email">{c.email}</label>
              <input
                id="reg-email"
                type="email"
                required
                value={form.email}
                onChange={handleChange("email")}
                placeholder="you@example.com"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="reg-phone">{c.phone}</label>
              <div className="auth-phone-row">
                <select
                  aria-label="Country code"
                  value={form.countryCode}
                  onChange={handleChange("countryCode")}
                >
                  {COUNTRY_CODES.map((code) => (
                    <option key={code} value={code}>
                      {code}
                    </option>
                  ))}
                </select>
                <input
                  id="reg-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={handleChange("phone")}
                  placeholder={c.phonePh}
                />
              </div>
            </div>

            <div className="auth-grid-3">
              <div className="auth-field">
                <label htmlFor="reg-country">{c.country}</label>
                <input
                  id="reg-country"
                  type="text"
                  required
                  value={form.country}
                  onChange={handleChange("country")}
                  placeholder={c.country}
                />
              </div>

              <div className="auth-field">
                <label htmlFor="reg-city">{c.city}</label>
                <input
                  id="reg-city"
                  type="text"
                  required
                  value={form.city}
                  onChange={handleChange("city")}
                  placeholder={c.city}
                />
              </div>

              <div className="auth-field">
                <label htmlFor="reg-zip">{c.zipCode}</label>
                <input
                  id="reg-zip"
                  type="text"
                  value={form.zipCode}
                  onChange={handleChange("zipCode")}
                  placeholder={c.zipPh}
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="reg-address">{c.fullAddress}</label>
              <textarea
                id="reg-address"
                rows={3}
                required
                value={form.fullAddress}
                onChange={handleChange("fullAddress")}
                placeholder={c.addressPh}
              />
            </div>

            <div className="auth-grid-2">
              <div className="auth-field">
                <label htmlFor="reg-password">{c.password}</label>
                <PasswordInput
                  id="reg-password"
                  required
                  value={form.password}
                  onChange={handleChange("password")}
                  placeholder={c.passwordPh}
                />
              </div>

              <div className="auth-field">
                <label htmlFor="reg-confirm-password">{c.confirmPassword}</label>
                <PasswordInput
                  id="reg-confirm-password"
                  required
                  value={form.confirmPassword}
                  onChange={handleChange("confirmPassword")}
                  placeholder={c.confirmPh}
                />
              </div>
            </div>

            <button type="submit" disabled={submitting} className="auth-submit-btn">
              {submitting ? c.sendingCode : c.sendCode}
            </button>
          </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="auth-form">
              <div className="auth-field">
                <label htmlFor="reg-otp">{c.otpLabel} {form.email}</label>
                <input
                  id="reg-otp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                  placeholder={c.otpPh}
                />
              </div>
              <button type="submit" disabled={submitting} className="auth-submit-btn">
                {submitting ? c.verifying : c.verifyCreate}
              </button>
              <button
                type="button"
                className="auth-link-btn"
                onClick={handleSubmit}
                disabled={submitting}
              >
                {c.resendOtp}
              </button>
              <button
                type="button"
                className="auth-link-btn"
                onClick={() => {
                  setStep("form");
                  setOtpCode("");
                  setErrorMsg("");
                  setSuccessMsg("");
                }}
              >
                {c.editDetails}
              </button>
            </form>
          )}

          <p className="auth-switch-text">
            {c.alreadyAccount} <Link href="/login">{c.loginLink}</Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
