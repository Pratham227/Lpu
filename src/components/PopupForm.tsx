import { X, CheckCircle } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { toast } from "sonner";
import { useEnquiry } from "./EnquiryContext";

const WEBHOOK_URL =
  "https://v1hooks.superleap.com/VHaSg6/VHaSg6_SyNOWz9cp6mv0aukfTgu/kimeedu_website_lead";

/* ---------------- ALL INDIA STATES + UT ---------------- */

const states = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",

  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

/* ---------------- COURSES ---------------- */

const courses = [
  { label: "Online MBA", slug: "MBA" },
  { label: "Online M.Com", slug: "MCOM" },
  { label: "Online MCA", slug: "MCA" },
  { label: "Online MA", slug: "MA" },
  { label: "Online M.Sc", slug: "MSC" },
  { label: "Online BA", slug: "BA" },
  { label: "Online BBA", slug: "BBA" },
  { label: "Online BBA (Hons.)", slug: "BBA(Hons.)" },
  { label: "Online BCA", slug: "BCA" },
  { label: "Online BCOM", slug: "BCOM" },
  { label: "Online BSC", slug: "BSC" },
];

const PopupForm = () => {
  const { isOpen, close } = useEnquiry();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    course: "",
  });

  /* ---------------- ESC CLOSE ---------------- */

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  /* ---------------- INPUT CHANGE ---------------- */

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* ---------------- SUBMIT ---------------- */

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(form.phone)) {
      toast.error("Enter valid 10 digit phone number");
      return;
    }

    setLoading(true);

    try {
      const selectedCourse = courses.find((c) => c.slug === form.course);

      const payload = {
        university: "LPU",
        name: form.name,
        email: form.email,
        phone: form.phone,
        state: form.state,
        course: selectedCourse?.slug,
        course_name: selectedCourse?.label,
        source: "Website",
      };

      fetch(WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      

      toast.success(
        "Thank you! Our admission counsellor will contact you shortly."
      );

      setForm({
        name: "",
        email: "",
        phone: "",
        state: "",
        course: "",
      });

      close();
    } catch (error) {
      toast.error("Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={close}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
      >
        {/* Close */}
        <button
          onClick={close}
          className="absolute right-3 top-3 rounded-full p-1 text-gray-500 hover:bg-gray-100"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Logo */}
        <img
          src="/lpuonline/lpulogo.png"
          alt="LPU Logo"
          className="mx-auto mb-2 h-12 w-32 object-contain"
        />

        {/* Title */}
        <h3 className="mb-4 text-center text-xl font-bold text-gray-900">
          Speak to an admission counsellor
        </h3>

        {/* Benefits */}
        <div className="mb-5 flex flex-wrap justify-center gap-4 text-sm font-semibold text-teal-600">
          <div className="flex items-center gap-1">
            <CheckCircle className="h-4 w-4 fill-current" />
            Online Exam
          </div>

          <div className="flex items-center gap-1">
            <CheckCircle className="h-4 w-4 fill-current" />
            100% Placement Assistance
          </div>
        </div>

        {/* Form */}
        <form onSubmit={onSubmit} className="space-y-3">
          <input
            required
            name="name"
            value={form.name}
            onChange={handleChange}
            type="text"
            placeholder="Enter Name"
            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-orange-500"
          />

          <input
            required
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            placeholder="Enter Email"
            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-orange-500"
          />

          <input
            required
            name="phone"
            value={form.phone}
            onChange={handleChange}
            type="tel"
            maxLength={10}
            placeholder="Enter Phone No."
            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-orange-500"
          />

          {/* State */}
          <select
            required
            name="state"
            value={form.state}
            onChange={handleChange}
            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-orange-500"
          >
            <option value="">Select State</option>

            {states.map((state) => (
              <option key={state}>{state}</option>
            ))}
          </select>

          {/* Course */}
          <select
            required
            name="course"
            value={form.course}
            onChange={handleChange}
            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-orange-500"
          >
            <option value="">Select Course</option>

            {courses.map((course) => (
              <option key={course.slug} value={course.slug}>
                {course.label}
              </option>
            ))}
          </select>

          {/* Info */}
          <div className="rounded-xl bg-blue-50 px-4 py-3 text-sm text-gray-600">
            Only a certified mentor will assist you
          </div>

          {/* Consent */}
          <p className="text-xs leading-relaxed text-gray-500">
            I authorize a representative to contact me via phone and/or email.
            This will override registry on DND/NDNC.
          </p>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Apply Now"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PopupForm;