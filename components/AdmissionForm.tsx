"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { saveAdmissionEnquiry } from "@/lib/supabase";

export default function AdmissionForm() {
  const form = useRef<HTMLFormElement>(null);

  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [parentMobile, setParentMobile] = useState("");
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.current) return;

    setSending(true);
    setStatusMessage(null);

    const formData = new FormData(form.current);
    const student_name = String(formData.get("student_name") || "").trim();
    const dob = String(formData.get("dob") || "").trim();
    const gender = String(formData.get("gender") || "").trim();
    const class_applying = String(formData.get("class_applying") || "").trim();
    const father_name = String(formData.get("father_name") || "").trim();
    const mother_name = String(formData.get("mother_name") || "").trim();
    const mobile = String(formData.get("mobile") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const address = String(formData.get("address") || "").trim();
    const query = String(formData.get("query") || "").trim();

    try {
      // 1. Save directly into Supabase Database
      const supabaseResult = await saveAdmissionEnquiry({
        student_name,
        dob,
        gender,
        class_applying,
        father_name,
        mother_name,
        mobile,
        email,
        address,
        query,
      });

      if (!supabaseResult.success) {
        console.warn("Supabase save notification:", supabaseResult.error);
      }

      // 2. Dual Send: Try sending email via EmailJS if configured
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (serviceId && templateId && publicKey) {
        try {
          await emailjs.sendForm(
            serviceId,
            templateId,
            form.current,
            publicKey
          );
        } catch (emailErr) {
          console.warn("EmailJS notification skipped/error:", emailErr);
        }
      }

      setSent(true);
      setStatusMessage({
        type: "success",
        text: "Your admission enquiry has been saved and submitted to the school administration.",
      });

      if (form.current) {
        form.current.reset();
      }
      setParentMobile("");
    } catch (error) {
      console.error("Admission submission error:", error);
      setStatusMessage({
        type: "error",
        text: "Could not submit your enquiry. Please try again or reach out to us directly.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="bg-[#F4F2EC] px-5 py-24 md:py-32">
      <div className="mx-auto max-w-[1000px]">
        {/* Heading */}
        <div className="mb-12">
          <p className="text-sm font-extrabold uppercase tracking-[0.25em] text-[#A87B22]">
            Admission Enquiry
          </p>

          <h2 className="mt-4 text-[clamp(2.2rem,5vw,4rem)] font-black uppercase leading-[0.95] tracking-tight text-[#0F2747]">
            Admission Enquiry Form
          </h2>

          <div className="mt-6 h-[5px] w-24 bg-[#C89B3C]" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#2E3A4D]">
            Fill the form and our admission team will contact you shortly.
          </p>
        </div>

        {/* Success Message */}
        {sent && (
          <div className="mb-8 space-y-5">
            <div className="border-l-4 border-green-600 bg-green-100 p-5 text-center text-green-800 sm:p-6">
              <h3 className="text-lg font-bold">
                🎉 Admission Enquiry Submitted Successfully!
              </h3>

              <p className="mt-2 text-sm leading-6 sm:text-base">
                Thank you for your interest in St. An&apos;s Secondary School. Our
                admissions office has received your application and will reach out
                to you soon.
              </p>
            </div>

            <div className="text-center">
              <a
                href="https://wa.me/919413516345?text=Hello%20St.%20Ans%20School,%20I%20have%20submitted%20an%20admission%20enquiry%20through%20your%20website.%20Kindly%20assist%20me."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 bg-green-700 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-green-700 sm:w-auto"
              >
                💬 Chat with us on WhatsApp
              </a>
            </div>
          </div>
        )}

        {statusMessage && statusMessage.type === "error" && (
          <div className="mb-6 border-l-4 border-red-600 bg-red-50 p-4 text-center text-sm font-medium text-red-800">
            {statusMessage.text}
          </div>
        )}

        {/* Form */}
        <form
          ref={form}
          onSubmit={handleSubmit}
          className="grid gap-5 border-t-[6px] border-[#C89B3C] bg-white p-6 shadow-[0_24px_60px_rgba(15,39,71,0.10)] sm:p-10 md:grid-cols-2"
        >
          <div>
            <label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#0F2747]">
              Student Name *
            </label>
            <input
              name="student_name"
              placeholder="Enter student name"
              required
              className="input"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#0F2747]">
              Date of Birth *
            </label>
            <input
              type="date"
              name="dob"
              required
              className="input"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#0F2747]">
              Gender *
            </label>
            <select
              name="gender"
              defaultValue=""
              required
              className="input"
            >
              <option value="" disabled>
                Select gender
              </option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#0F2747]">
              Class Applying For *
            </label>
            <select
              name="class_applying"
              defaultValue=""
              required
              className="input"
            >
              <option value="" disabled>
                Select class
              </option>
              <option value="Play Group">Play Group</option>
              <option value="Nursery">Nursery</option>
              <option value="LKG">LKG</option>
              <option value="UKG">UKG</option>
              <option value="Class 1">Class 1</option>
              <option value="Class 2">Class 2</option>
              <option value="Class 3">Class 3</option>
              <option value="Class 4">Class 4</option>
              <option value="Class 5">Class 5</option>
              <option value="Class 6">Class 6</option>
              <option value="Class 7">Class 7</option>
              <option value="Class 8">Class 8</option>
              <option value="Class 9">Class 9</option>
              <option value="Class 10">Class 10</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#0F2747]">
              Father&apos;s Name *
            </label>
            <input
              name="father_name"
              placeholder="Enter father's name"
              required
              className="input"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#0F2747]">
              Mother&apos;s Name
            </label>
            <input
              name="mother_name"
              placeholder="Enter mother's name"
              className="input"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#0F2747]">
              Mobile Number *
            </label>
            <input
              type="tel"
              name="mobile"
              placeholder="10-digit mobile number"
              required
              inputMode="numeric"
              pattern="[6-9][0-9]{9}"
              maxLength={10}
              title="Please enter a valid 10-digit Indian mobile number."
              value={parentMobile}
              onChange={(e) => {
                const onlyNumbers = e.target.value.replace(/\D/g, "");
                setParentMobile(onlyNumbers.slice(0, 10));
              }}
              className="input"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#0F2747]">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              required
              className="input"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#0F2747]">
              Address
            </label>
            <textarea
              name="address"
              placeholder="Enter full address"
              rows={4}
              className="input resize-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#0F2747]">
              Any Query
            </label>
            <textarea
              name="query"
              placeholder="Write your query here"
              rows={4}
              className="input resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="
              md:col-span-2
              mt-2
              w-full
              bg-[#0F2747]
              px-8
              py-5
              text-sm
              font-extrabold
              uppercase
              tracking-wider
              text-white
              transition-colors
              hover:bg-[#17365F]
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            {sending ? "Submitting to Admissions..." : "Submit Admission Enquiry"}
          </button>
        </form>
      </div>
    </section>
  );
}