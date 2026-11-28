import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { PRODUCTS, ROBOT_SERVICES } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addSubmission } from "../../store/slices/contactSlice";
import { closeContactModal, showToast } from "../../store/slices/uiSlice";
import type { ContactModalMode } from "../../types";
import Button from "./Button";
import Modal from "./Modal";

const MODE_META: Record<
  ContactModalMode,
  { title: string; subtitle: string; submitLabel: string; toastMessage: string }
> = {
  contact: {
    title: "Contact Robotics AI",
    subtitle: "Speak with our robotics architects about custom autonomous deployments.",
    submitLabel: "Send Message",
    toastMessage: "Message received! Our robotics engineering team will reach out shortly.",
  },
  community: {
    title: "Join the Robotics AI Community",
    subtitle: "Connect with AI engineers, researchers, and early hardware SDK adopters.",
    submitLabel: "Join Community",
    toastMessage: "Welcome aboard! Your Robotics AI community invite has been queued.",
  },
  demo: {
    title: "Request a Live Robotics Demo",
    subtitle: "Schedule an interactive walkthrough tailored to your operational environment.",
    submitLabel: "Schedule Demo",
    toastMessage: "Demo request confirmed! We will email your session options shortly.",
  },
};

const TOPIC_OPTIONS = [
  "General Inquiry",
  "Robotics AI Community",
  "Enterprise Robotics Demo",
  "Enterprise Partnership",
  "Partner Program",
  "Technical Support",
  "Sales Inquiry",
  ...PRODUCTS.map((product) => `Product — ${product.name}`),
  ...ROBOT_SERVICES.map((unit) => `Service — ${unit.name}`),
];

interface FormErrors {
  fullName?: string;
  email?: string;
  organization?: string;
  message?: string;
}

interface ContactFormProps {
  mode: ContactModalMode;
  initialTopic: string;
  submitLabel: string;
  toastMessage: string;
  onClose: () => void;
}

const ContactForm = ({
  mode,
  initialTopic,
  submitLabel,
  toastMessage,
  onClose,
}: ContactFormProps) => {
  const dispatch = useAppDispatch();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [topic, setTopic] = useState(initialTopic || "General Inquiry");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid work email address.";
    }
    if (organization.trim().length < 2) {
      nextErrors.organization = "Please enter your company or organization.";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Please include at least 10 characters about your goals.";
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    dispatch(
      addSubmission({
        id: `sub-${Date.now()}`,
        mode,
        fullName: fullName.trim(),
        email: email.trim(),
        organization: organization.trim(),
        topic,
        message: message.trim(),
        createdAt: new Date().toISOString(),
      })
    );

    setSubmitted(true);
    dispatch(showToast({ message: toastMessage, type: "success" }));
  };

  const topicChoices = TOPIC_OPTIONS.includes(topic) ? TOPIC_OPTIONS : [topic, ...TOPIC_OPTIONS];

  if (submitted) {
    return (
      <div className="flex flex-col items-center py-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-secondary/40 bg-secondary/10 text-secondary">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h4 className="mt-5 font-poppins text-xl font-semibold text-white">
          Thank you, {fullName}!
        </h4>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-dimWhite">
          We have logged your request regarding{" "}
          <span className="font-medium text-white">{topic}</span> and sent a confirmation summary to{" "}
          <span className="text-secondary">{email}</span>.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button variant="explore" onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-white mb-1.5">
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Alex Rivera"
            className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-secondary focus:outline-none"
          />
          {errors.fullName && <p className="mt-1 text-xs text-[#ff8a75]">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-white mb-1.5">
            Work Email
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-secondary focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-[#ff8a75]">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-org" className="block text-sm font-medium text-white mb-1.5">
            Company / Organization
          </label>
          <input
            id="contact-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Orbital Robotics Corp"
            className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-secondary focus:outline-none"
          />
          {errors.organization && (
            <p className="mt-1 text-xs text-[#ff8a75]">{errors.organization}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-topic" className="block text-sm font-medium text-white mb-1.5">
            Topic / Product
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#1d2236] px-4 py-3 text-sm text-white focus:border-secondary focus:outline-none"
          >
            {topicChoices.map((option) => (
              <option key={option} value={option} className="bg-[#161927] text-white">
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-white mb-1.5">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your robotics automation goals, environment, or timeline..."
          className="w-full resize-none rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-secondary focus:outline-none"
        />
        {errors.message && <p className="mt-1 text-xs text-[#ff8a75]">{errors.message}</p>}
      </div>

      <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onClose}
          className="w-full sm:w-auto sm:min-w-[140px] h-12 inline-flex items-center justify-center rounded-xl border border-white/15 px-6 text-sm font-semibold text-dimWhite transition hover:bg-white/10 hover:text-white cursor-pointer"
        >
          Cancel
        </button>
        <Button
          type="submit"
          variant="explore"
          className="w-full sm:w-auto sm:!min-w-[156px] !h-12 !px-6 !text-sm"
        >
          {submitLabel}
        </Button>
      </div>
    </form>
  );
};

const ContactModal = () => {
  const dispatch = useAppDispatch();
  const { isOpen, mode, preselectedTopic } = useAppSelector((state) => state.ui.contactModal);
  const meta = MODE_META[mode];

  const handleClose = () => {
    dispatch(closeContactModal());
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={meta.title}
      subtitle={meta.subtitle}
      maxWidthClass="max-w-xl"
    >
      {isOpen && (
        <ContactForm
          key={`${mode}-${preselectedTopic}`}
          mode={mode}
          initialTopic={preselectedTopic}
          submitLabel={meta.submitLabel}
          toastMessage={meta.toastMessage}
          onClose={handleClose}
        />
      )}
    </Modal>
  );
};

export default ContactModal;
