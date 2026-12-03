import { useState } from "react";

const INITIAL_FORM = {
  name: "",
  email: "",
  age: "",
  phone: "",
  message: "",
};

// Form with 5 fields and simple validations
const Form = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Validation logic
  const validate = () => {
    const newErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedMessage = formData.message.trim();
    const ageNum = Number(formData.age);

    // Name: required, min 3 chars
    if (!trimmedName) {
      newErrors.name = "Name is required";
    } else if (trimmedName.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    // Email: required, basic format check
    if (!trimmedEmail) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      newErrors.email = "Enter a valid email address";
    }

    // Age: required, number between 1-120
    if (!formData.age) {
      newErrors.age = "Age is required";
    } else if (Number.isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
      newErrors.age = "Age must be between 1 and 120";
    }

    // Phone: required, 10 digits
    if (!trimmedPhone) {
      newErrors.phone = "Phone is required";
    } else if (!/^\d{10}$/.test(trimmedPhone)) {
      newErrors.phone = "Phone must be exactly 10 digits";
    }

    // Message: optional, min 10 chars if filled
    if (trimmedMessage && trimmedMessage.length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    console.log("Form Data Submitted:", formData);
    // BE Logic
  };

  return (
    <section className="example-section">
      <h2>📝 Form with Validations</h2>

      <form onSubmit={handleSubmit} className="form-container" noValidate>
        {/* Name */}
        <div className="form-group">
          <label htmlFor="form-name">Name</label>
          <input
            id="form-name"
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? "input-error" : ""}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="form-email">Email</label>
          <input
            id="form-email"
            type="text"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? "input-error" : ""}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        {/* Age & Phone side by side on wider screens */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="form-age">Age</label>
            <input
              id="form-age"
              type="number"
              name="age"
              placeholder="Enter your age"
              value={formData.age}
              onChange={handleChange}
              className={errors.age ? "input-error" : ""}
            />
            {errors.age && <span className="error">{errors.age}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="form-phone">Phone</label>
            <input
              id="form-phone"
              type="text"
              name="phone"
              placeholder="10 digit number"
              value={formData.phone}
              onChange={handleChange}
              className={errors.phone ? "input-error" : ""}
            />
            {errors.phone && <span className="error">{errors.phone}</span>}
          </div>
        </div>

        {/* Message */}
        <div className="form-group">
          <label htmlFor="form-message">Message (optional)</label>
          <textarea
            id="form-message"
            name="message"
            placeholder="Write something..."
            value={formData.message}
            onChange={handleChange}
            rows="3"
            className={errors.message ? "input-error" : ""}
          />
          {errors.message && <span className="error">{errors.message}</span>}
        </div>

        <button type="submit">Submit</button>
      </form>

      {/* Success message */}
      {submitted && (
        <div className="success-msg">
          ✅ Form submitted successfully! Check console for data.
        </div>
      )}
    </section>
  );
};

export default Form;
