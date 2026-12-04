export interface GasDesign {
  hero: "brief" | "installation" | "project" | "records";
  highlights: [number,number,number];
  services: "schedule" | "paired" | "scope";
  preparation: "site" | "appliance" | "records";
  options: "columns" | "dossier";
  process: "sequence" | "stages" | "handover";
  faq: "aside" | "wide";
  enquiry: "frame" | "open";
  heroImage?: string;
}

// Source copy and technical claims are never authored by presentation plans.
export const gasDesigns:Record<string,GasDesign>={
  gasfitting:{hero:"brief",highlights:[0,3,5],services:"schedule",preparation:"site",options:"dossier",process:"sequence",faq:"aside",enquiry:"frame"},
  "gas-appliance-installation":{hero:"installation",highlights:[0,3,5],services:"paired",preparation:"appliance",options:"columns",process:"stages",faq:"wide",enquiry:"open"},
  "lpg-gas-bottle-installation":{hero:"brief",highlights:[0,2,5],services:"scope",preparation:"site",options:"dossier",process:"stages",faq:"aside",enquiry:"frame"},
  "gas-safety-certification":{hero:"records",highlights:[2,4,5],services:"schedule",preparation:"records",options:"dossier",process:"handover",faq:"wide",enquiry:"frame"},
  "gas-fireplaces":{hero:"project",highlights:[2,3,4],services:"scope",preparation:"appliance",options:"columns",process:"stages",faq:"aside",enquiry:"open"},
  "gas-space-heaters":{hero:"installation",highlights:[2,3,5],services:"paired",preparation:"site",options:"columns",process:"sequence",faq:"wide",enquiry:"frame"},
  "gas-cooking-appliances":{hero:"project",highlights:[2,3,4],services:"paired",preparation:"appliance",options:"columns",process:"handover",faq:"aside",enquiry:"open",heroImage:"gas-cooktop-installation-planning"},
};
