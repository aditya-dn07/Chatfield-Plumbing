import assert from "node:assert/strict";
import test from "node:test";
import { validateEnquiry } from "../src/lib/forms/enquiry.ts";

function enquiry(values: Record<string, string> = {}) {
  const data = new FormData();
  for (const [key, value] of Object.entries({ name: "Local Review", email: "review@example.test", message: "A local-only form validation test.", ...values })) data.set(key, value);
  return data;
}

test("valid enquiry needs no optional address, service or phone", () => assert.deepEqual(validateEnquiry(enquiry()), {}));
test("name, email and a useful message are required", () => assert.deepEqual(Object.keys(validateEnquiry(enquiry({ name: " ", email: "", message: "short" }))).sort(), ["email", "message", "name"]));
test("Unicode names and international phone formatting are accepted", () => assert.deepEqual(validateEnquiry(enquiry({ name: "Māia O’Connor", phone: "+64 (4) 979-6576", service: "Drainage" })), {}));
test("malformed and header-injected email addresses are rejected", () => {
  for (const email of ["not-an-email", "a@b", "a@example.test\r\nBcc: other@example.test"]) assert.ok(validateEnquiry(enquiry({ email })).email);
});
test("optional phone cannot consist only of punctuation", () => assert.ok(validateEnquiry(enquiry({ phone: "-------" })).phone));
test("unknown service is rejected", () => assert.ok(validateEnquiry(enquiry({ service: "Unverified service" })).service));
test("multiple known services are accepted", () => {
  const data = enquiry({ service: "Plumbing" });
  data.append("service", "Drainage");
  data.append("service", "Gasfitting");
  assert.deepEqual(validateEnquiry(data), {});
});
test("an unknown additional service is rejected", () => {
  const data = enquiry({ service: "Plumbing" });
  data.append("service", "Unverified service");
  assert.ok(validateEnquiry(data).service);
});
test("upper bounds protect every free-text input", () => {
  for (const [field, length] of [["name", 101], ["email", 255], ["phone", 26], ["address", 201], ["message", 4001]] as const) assert.ok(validateEnquiry(enquiry({ [field]: "a".repeat(length) }))[field], field);
});
test("error feedback never repeats submitted contact details", () => {
  const errors = validateEnquiry(enquiry({ email: "private-value" }));
  assert.ok(errors.email); assert.ok(!errors.email.includes("private-value"));
});
