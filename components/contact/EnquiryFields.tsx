import { FormField } from "@/components/contact/FormField";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { SERVICES } from "@/constants/services";

export type EnquiryErrors = {
  name?: string;
  phone?: string;
  message?: string;
};

// 48px tall, with 16px text so iOS does not zoom in on focus
const inputStyle = "h-12 px-3.5 text-base md:text-base";

export function EnquiryFields({ errors }: { errors: EnquiryErrors }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <FormField id="name" label="Name" error={errors.name}>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name && "name-error"}
          className={inputStyle}
        />
      </FormField>
      <FormField id="company" label="Company" isOptional>
        <Input
          id="company"
          name="company"
          autoComplete="organization"
          className={inputStyle}
        />
      </FormField>
      <FormField id="phone" label="Phone" error={errors.phone}>
        <Input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone && "phone-error"}
          className={inputStyle}
        />
      </FormField>
      <FormField id="service" label="Service">
        {/* className goes to the wrapper, so [&_select] styles the select itself */}
        <NativeSelect
          id="service"
          name="service"
          className="w-full [&_select]:h-12 [&_select]:pl-3.5 [&_select]:text-base"
        >
          <NativeSelectOption>Not sure yet</NativeSelectOption>
          {SERVICES.map((service) => (
            <NativeSelectOption key={service.slug}>{service.name}</NativeSelectOption>
          ))}
        </NativeSelect>
      </FormField>
      <div className="sm:col-span-2">
        <FormField id="message" label="Message" error={errors.message}>
          <Textarea
            id="message"
            name="message"
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message && "message-error"}
            className="min-h-40 px-3.5 py-3 text-base md:text-base"
          />
        </FormField>
      </div>
    </div>
  );
}
