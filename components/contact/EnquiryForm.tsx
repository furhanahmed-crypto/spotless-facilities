"use client";

import { useState } from "react";
import { BRAND } from "@/brand_manifest";
import { EnquiryFields, type EnquiryErrors } from "@/components/contact/EnquiryFields";
import { Button } from "@/components/ui/button";

const { email, phones } = BRAND.contact;
const MIN_PHONE_DIGITS = 10;

function getText(data: FormData, field: string) {
  return String(data.get(field) ?? "").trim();
}

function findErrors(data: FormData): EnquiryErrors {
  const phone = getText(data, "phone");
  const digits = phone.replace(/\D/g, "");
  const isPhoneValid =
    /^[+\d\s-]+$/.test(phone) && digits.length >= MIN_PHONE_DIGITS;

  return {
    ...(!getText(data, "name") && { name: "Enter your name." }),
    ...(!isPhoneValid && {
      phone: `Enter a phone number with at least ${MIN_PHONE_DIGITS} digits.`,
    }),
    ...(!getText(data, "message") && { message: "Tell us what you need." }),
  };
}

function createMailLink(data: FormData) {
  const name = getText(data, "name");
  const company = getText(data, "company");
  const subject = `Website enquiry from ${company || name}`;
  const body = [
    `Name: ${name}`,
    `Company: ${company || "Not given"}`,
    `Phone: ${getText(data, "phone")}`,
    `Service: ${getText(data, "service")}`,
    "",
    getText(data, "message"),
  ].join("\n");
  // Email links need \r\n line breaks
  const emailBody = body.replace(/\r?\n/g, "\r\n");

  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
}

// There is no backend: submitting opens the visitor's own email app.
export function EnquiryForm() {
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [hasOpenedEmail, setHasOpenedEmail] = useState(false);

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const newErrors = findErrors(data);
    const [firstInvalid] = Object.keys(newErrors);
    setErrors(newErrors);
    setHasOpenedEmail(!firstInvalid);

    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    window.location.assign(createMailLink(data));
  }

  return (
    // The mailto action keeps details out of the page address if JavaScript has not loaded
    <form
      action={`mailto:${email}`}
      method="post"
      encType="text/plain"
      noValidate
      onSubmit={handleSubmit}
      className="rounded-lg rounded-tr-[3.5rem] border bg-card p-6 shadow-[0_24px_48px_-28px] shadow-brand-navy/40 sm:p-9"
    >
      <EnquiryFields errors={errors} />
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <Button type="submit" className="raised h-12 rounded-full px-7 text-base [--face:var(--brand-blue)]">
          Open email to send
        </Button>
        <p className="leading-relaxed text-muted-foreground">
          This opens your email app with these details filled in. Nothing is
          sent until you press send there.
        </p>
      </div>
      <div role="status">
        {hasOpenedEmail && (
          <p className="mt-6 rounded-lg border bg-muted p-4 leading-relaxed">
            Your email app should have opened with your enquiry ready to send. If
            it did not, email{" "}
            <a href={`mailto:${email}`} className="font-medium text-primary underline underline-offset-4">
              {email}
            </a>{" "}
            or call{" "}
            <a href={phones[0].href} className="font-medium whitespace-nowrap text-primary underline underline-offset-4">
              {phones[0].display}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
