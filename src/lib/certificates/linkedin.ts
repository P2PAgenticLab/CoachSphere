export function linkedInAddCertificationUrl(input: {
  name: string;
  organizationName: string;
  issuedOn: string;
  certUrl: string;
  certId: string;
}): string {
  const [year = "", month = ""] = input.issuedOn.split("-");
  const params = new URLSearchParams({
    startTask: "CERTIFICATION_NAME",
    name: input.name,
    organizationName: input.organizationName,
    issueYear: year,
    issueMonth: String(Number(month) || ""),
    certUrl: input.certUrl,
    certId: input.certId,
  });
  return `https://www.linkedin.com/profile/add?${params.toString()}`;
}
