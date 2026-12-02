// Generated 2026-12-02 from official state fee schedules (cross-checked against two fee tables).
// State fees change: re-check the `source` link before changing a number.
export type UsState = {
  slug: string; name: string; abbr: string;
  filing: string; filingUsd: number; yearlyUsd: number | null; // state fees only, for ranking and totals
  form: string; office: string;
  report: string; due: string | null; cadence: string;
  publication: string | null; facts: string[]; verify: string | null; source: string;
};

export const FEES_CHECKED = 'December 2026';
export const FEES_CHECKED_ISO = '2026-12-02';

export const STATES: UsState[] = [
  {
    "slug": "alabama",
    "name": "Alabama",
    "abbr": "AL",
    "filing": "$200 to the Secretary of State, plus a county probate fee",
    "filingUsd": 200,
    "yearlyUsd": 0,
    "form": "Certificate of Formation",
    "office": "Alabama Secretary of State",
    "report": "No annual report",
    "due": null,
    "cadence": "None",
    "publication": null,
    "facts": [
      "Alabama requires a name reservation before you file the Certificate of Formation.",
      "Instead of an annual report, Alabama LLCs deal with the Business Privilege Tax at the Department of Revenue. Since 2024, an LLC whose calculated tax is $100 or less files no return and pays nothing.",
      "Alabama allows series LLCs: one LLC with separate series that can each hold their own assets. The liability walls depend on keeping the records the statute requires, and other states may not honor them."
    ],
    "verify": null,
    "source": "https://www.sos.alabama.gov/business-entities/llcs"
  },
  {
    "slug": "alaska",
    "name": "Alaska",
    "abbr": "AK",
    "filing": "$250",
    "filingUsd": 250,
    "yearlyUsd": 50,
    "form": "Articles of Organization",
    "office": "Alaska Division of Corporations, Business and Professional Licensing",
    "report": "$100 biennial report",
    "due": "January 2 of each reporting year",
    "cadence": "Every 2 years",
    "publication": null,
    "facts": [
      "Most businesses in Alaska also need a state business license, renewed separately from the biennial report.",
      "Alaska has no state personal income tax."
    ],
    "verify": null,
    "source": "https://www.commerce.alaska.gov/web/cbpl/Corporations/BiennialReportsFAQs.aspx"
  },
  {
    "slug": "arizona",
    "name": "Arizona",
    "abbr": "AZ",
    "filing": "$50",
    "filingUsd": 50,
    "yearlyUsd": 0,
    "form": "Articles of Organization",
    "office": "Arizona Corporation Commission",
    "report": "No annual report",
    "due": null,
    "cadence": "None",
    "publication": "ACC publishes online for statutory-agent street addresses in Maricopa or Pima County; otherwise newspaper publication is required within 60 days after the ACC files the Articles.",
    "facts": [
      "Arizona LLCs file with the Arizona Corporation Commission, not the Secretary of State, and must include a Statutory Agent Acceptance.",
      "Arizona has no annual report for LLCs, so ongoing state costs are close to zero."
    ],
    "verify": null,
    "source": "https://azcc.gov/docs/default-source/corps-files/fee-schedules/fee-schedule-llcs.pdf"
  },
  {
    "slug": "arkansas",
    "name": "Arkansas",
    "abbr": "AR",
    "filing": "$45",
    "filingUsd": 45,
    "yearlyUsd": 150,
    "form": "Certificate of Organization",
    "office": "Arkansas Secretary of State",
    "report": "$150 Annual Franchise Tax Report",
    "due": "May 1 each year, starting the year after formation",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "The Arkansas filing fee is one of the lowest in the country, but the $150 yearly franchise tax report makes it a mid-cost state to keep.",
      "Filing the Certificate of Organization online costs $45; paper filings cost $50."
    ],
    "verify": null,
    "source": "https://www.sos.arkansas.gov/uploads/bcs/LLC1_FT_2026.pdf"
  },
  {
    "slug": "california",
    "name": "California",
    "abbr": "CA",
    "filing": "$70",
    "filingUsd": 70,
    "yearlyUsd": 810,
    "form": "Articles of Organization (Form LLC-1)",
    "office": "California Secretary of State (bizfile Online)",
    "report": "$20 Statement of Information",
    "due": "within 90 days of formation, then every 2 years",
    "cadence": "Every 2 years",
    "publication": null,
    "facts": [
      "Every California LLC owes an $800 annual tax to the Franchise Tax Board, even with no income. The first payment is due by the 15th day of the 4th month after formation.",
      "An extra LLC fee applies once California gross receipts reach $250,000.",
      "California is one of the most expensive states to keep an LLC in, so only form here if you actually do business in California."
    ],
    "verify": null,
    "source": "https://bizfileonline.sos.ca.gov"
  },
  {
    "slug": "colorado",
    "name": "Colorado",
    "abbr": "CO",
    "filing": "$50",
    "filingUsd": 50,
    "yearlyUsd": 25,
    "form": "Articles of Organization",
    "office": "Colorado Secretary of State",
    "report": "$25 Periodic Report",
    "due": "around your anniversary month each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Colorado runs filings fully online, and the $25 Periodic Report keeps it one of the cheapest states to maintain."
    ],
    "verify": null,
    "source": "https://www.coloradosos.gov/pubs/info_center/fees/business.html"
  },
  {
    "slug": "connecticut",
    "name": "Connecticut",
    "abbr": "CT",
    "filing": "$120",
    "filingUsd": 120,
    "yearlyUsd": 80,
    "form": "Certificate of Organization",
    "office": "Connecticut Secretary of the State (business.ct.gov)",
    "report": "$80 annual report",
    "due": "between January 1 and March 31 each year, starting the year after formation",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Connecticut annual reports are filed online through business.ct.gov.",
      "Connecticut repealed its $250 business entity tax for tax years starting in 2020, so the $80 annual report is now the main yearly state cost."
    ],
    "verify": null,
    "source": "https://business.ct.gov/file-annual-report"
  },
  {
    "slug": "delaware",
    "name": "Delaware",
    "abbr": "DE",
    "filing": "$110",
    "filingUsd": 110,
    "yearlyUsd": 400,
    "form": "Certificate of Formation",
    "office": "Delaware Division of Corporations",
    "report": "$400 annual LLC tax (there is no annual report)",
    "due": "June 1 each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Delaware LLCs file no annual report but pay a flat $400 tax by June 1. Missing it adds a $200 penalty plus 1.5% interest a month.",
      "Delaware is chosen mostly for its business courts and investor familiarity. Venture-backed startups usually form a Delaware C-Corp rather than an LLC.",
      "If you operate in another state, you must also register your Delaware LLC there as a foreign LLC.",
      "Delaware allows series LLCs: one LLC with separate series that can each hold their own assets. The liability walls depend on keeping the records the statute requires, and other states may not honor them."
    ],
    "verify": null,
    "source": "https://corp.delaware.gov/alt-entitytaxinstructions/"
  },
  {
    "slug": "district-of-columbia",
    "name": "District of Columbia",
    "abbr": "DC",
    "filing": "$99",
    "filingUsd": 99,
    "yearlyUsd": 150,
    "form": "Articles of Organization",
    "office": "DC Department of Licensing and Consumer Protection",
    "report": "$300 biennial report",
    "due": "April 1, every 2 years",
    "cadence": "Every 2 years",
    "publication": null,
    "facts": [
      "Most businesses in DC also need a Basic Business License, separate from the LLC filing.",
      "DC taxes unincorporated businesses, including many LLCs, under its unincorporated business franchise tax once gross income passes the threshold.",
      "District of Columbia allows series LLCs: one LLC with separate series that can each hold their own assets. The liability walls depend on keeping the records the statute requires, and other states may not honor them."
    ],
    "verify": null,
    "source": "https://dlcp.dc.gov/node/1621921"
  },
  {
    "slug": "florida",
    "name": "Florida",
    "abbr": "FL",
    "filing": "$125",
    "filingUsd": 125,
    "yearlyUsd": 138.75,
    "form": "Articles of Organization",
    "office": "Florida Division of Corporations (Sunbiz)",
    "report": "$138.75 annual report",
    "due": "between January 1 and May 1 each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Florida charges a $400 late fee on annual reports filed after May 1, and it cannot be waived.",
      "Florida has no state personal income tax."
    ],
    "verify": null,
    "source": "https://dos.fl.gov/sunbiz/manage-business/efile/annual-report/"
  },
  {
    "slug": "georgia",
    "name": "Georgia",
    "abbr": "GA",
    "filing": "$110",
    "filingUsd": 110,
    "yearlyUsd": 60,
    "form": "Articles of Organization",
    "office": "Georgia Secretary of State, Corporations Division",
    "report": "$60 annual registration",
    "due": "between January 1 and April 1 each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Georgia adds a $25 penalty for annual registrations filed after April 1.",
      "Georgia moved to a flat personal income tax in 2024, which applies to LLC profits passed through to Georgia-resident owners."
    ],
    "verify": null,
    "source": "https://sos.ga.gov/how-to-guide/filing-fees-and-expedited-processing-document-filings"
  },
  {
    "slug": "hawaii",
    "name": "Hawaii",
    "abbr": "HI",
    "filing": "$51",
    "filingUsd": 51,
    "yearlyUsd": 12.5,
    "form": "Articles of Organization",
    "office": "Hawaii DCCA Business Registration Division",
    "report": "$12.50 online annual report",
    "due": "by the end of the calendar quarter in which the LLC was formed, starting the year after formation",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Hawaii annual reports are among the cheapest in the US, at $12.50 online.",
      "Most Hawaii businesses also need a General Excise Tax license from the Department of Taxation, because Hawaii taxes gross receipts."
    ],
    "verify": null,
    "source": "https://files.hawaii.gov/dcca/breg/registration/forms/llc-1-instr.pdf"
  },
  {
    "slug": "idaho",
    "name": "Idaho",
    "abbr": "ID",
    "filing": "$100",
    "filingUsd": 100,
    "yearlyUsd": 0,
    "form": "Certificate of Organization",
    "office": "Idaho Secretary of State",
    "report": "free annual report",
    "due": "by the end of your anniversary month each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "The Idaho annual report has no fee, but missing it still leads to administrative dissolution."
    ],
    "verify": null,
    "source": "https://sos.idaho.gov/CORP/forms/LLC/LLC%20Cert%20org.pdf"
  },
  {
    "slug": "illinois",
    "name": "Illinois",
    "abbr": "IL",
    "filing": "$150",
    "filingUsd": 150,
    "yearlyUsd": 75,
    "form": "Articles of Organization (Form LLC-5.5)",
    "office": "Illinois Secretary of State",
    "report": "$75 annual report",
    "due": "before the first day of your anniversary month each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "LLCs taxed as partnerships in Illinois pay the 1.5% Personal Property Replacement Income Tax on Illinois income, filed with the Department of Revenue.",
      "Illinois allows series LLCs: one LLC with separate series that can each hold their own assets. The liability walls depend on keeping the records the statute requires, and other states may not honor them."
    ],
    "verify": null,
    "source": "https://www.ilsos.gov/departments/business_services/limited_liability_companies.html"
  },
  {
    "slug": "indiana",
    "name": "Indiana",
    "abbr": "IN",
    "filing": "$95",
    "filingUsd": 95,
    "yearlyUsd": 16,
    "form": "Articles of Organization",
    "office": "Indiana Secretary of State (INBiz)",
    "report": "$32 Business Entity Report",
    "due": "every 2 years, by the end of your anniversary month",
    "cadence": "Every 2 years",
    "publication": null,
    "facts": [
      "Indiana filings are made online through INBiz, and the report is only due every other year.",
      "Indiana allows series LLCs: one LLC with separate series that can each hold their own assets. The liability walls depend on keeping the records the statute requires, and other states may not honor them."
    ],
    "verify": null,
    "source": "https://inbiz.in.gov/"
  },
  {
    "slug": "iowa",
    "name": "Iowa",
    "abbr": "IA",
    "filing": "$50",
    "filingUsd": 50,
    "yearlyUsd": 15,
    "form": "Certificate of Organization",
    "office": "Iowa Secretary of State",
    "report": "$30 biennial report",
    "due": "between January 1 and April 1 of each odd-numbered year",
    "cadence": "Every 2 years",
    "publication": null,
    "facts": [
      "Iowa reports are due only in odd-numbered years, so one filing covers two years.",
      "Iowa allows series LLCs: one LLC with separate series that can each hold their own assets. The liability walls depend on keeping the records the statute requires, and other states may not honor them."
    ],
    "verify": null,
    "source": "https://sos.iowa.gov/business/formentity.html"
  },
  {
    "slug": "kansas",
    "name": "Kansas",
    "abbr": "KS",
    "filing": "$160 online ($165 paper)",
    "filingUsd": 160,
    "yearlyUsd": null,
    "form": "Articles of Organization",
    "office": "Kansas Secretary of State",
    "report": "biennial information report",
    "due": "April 15 every other year",
    "cadence": "Every 2 years",
    "publication": null,
    "facts": [
      "Kansas moved LLC reports to every 2 years. Check the current fee on the Kansas Secretary of State fee schedule before filing.",
      "Kansas allows series LLCs: one LLC with separate series that can each hold their own assets. The liability walls depend on keeping the records the statute requires, and other states may not honor them."
    ],
    "verify": "We could not confirm the current Kansas fees: the official form we checked lists $160 online, and a 2026 cut has been reported. Check the Kansas Secretary of State fee schedule before filing.",
    "source": "https://sos.ks.gov/business/business.html"
  },
  {
    "slug": "kentucky",
    "name": "Kentucky",
    "abbr": "KY",
    "filing": "$40",
    "filingUsd": 40,
    "yearlyUsd": 15,
    "form": "Articles of Organization",
    "office": "Kentucky Secretary of State",
    "report": "$15 annual report",
    "due": "between January 1 and June 30 each year, starting the year after formation",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Many Kentucky LLCs also owe the Limited Liability Entity Tax (minimum $175) to the Department of Revenue, separate from the $15 report."
    ],
    "verify": null,
    "source": "https://www.sos.ky.gov/bus/business-filings/Pages/Fees.aspx"
  },
  {
    "slug": "louisiana",
    "name": "Louisiana",
    "abbr": "LA",
    "filing": "$125",
    "filingUsd": 125,
    "yearlyUsd": 35,
    "form": "Articles of Organization and Initial Report",
    "office": "Louisiana Secretary of State",
    "report": "$35 annual report",
    "due": "on or before the anniversary of formation each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Under Act 921, Louisiana raised its LLC fees on October 1, 2026: formation went from $100 to $125 and the annual report from $30 to $35.",
      "Louisiana law is based on civil law rather than the common law used in other states, which affects how contracts and company agreements are read."
    ],
    "verify": null,
    "source": "https://www.sos.la.gov/business-services/forms-fee-schedule"
  },
  {
    "slug": "maine",
    "name": "Maine",
    "abbr": "ME",
    "filing": "$175",
    "filingUsd": 175,
    "yearlyUsd": 85,
    "form": "Certificate of Formation",
    "office": "Maine Secretary of State, Bureau of Corporations",
    "report": "$85 annual report",
    "due": "June 1 each year, starting the year after formation",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Maine is one of the pricier New England states to form in, at $175."
    ],
    "verify": null,
    "source": "https://www.maine.gov/sos/corporations-commissions/i-need-a-business-form/limited-liability-company-forms"
  },
  {
    "slug": "maryland",
    "name": "Maryland",
    "abbr": "MD",
    "filing": "$100",
    "filingUsd": 100,
    "yearlyUsd": 300,
    "form": "Articles of Organization",
    "office": "Maryland State Department of Assessments and Taxation",
    "report": "$300 annual report",
    "due": "April 15 each year, starting the year after formation",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Maryland requires the $300 annual report even if the LLC owns no business property, which makes it one of the costlier states to keep.",
      "The Maryland annual report is combined with the personal property tax return, which is why it is due even for LLCs with no property."
    ],
    "verify": null,
    "source": "https://egov.maryland.gov/BusinessExpress/Payment/FeesSchedule"
  },
  {
    "slug": "massachusetts",
    "name": "Massachusetts",
    "abbr": "MA",
    "filing": "$520",
    "filingUsd": 500,
    "yearlyUsd": 500,
    "form": "Certificate of Organization",
    "office": "Massachusetts Secretary of the Commonwealth",
    "report": "$500 annual report",
    "due": "on or before your formation anniversary each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Massachusetts has some of the highest LLC fees in the country: $500 to form and $500 for each annual report, plus $20 if filed online."
    ],
    "verify": null,
    "source": "https://www.sec.state.ma.us/divisions/corporations/download/Fee_Schedule.pdf"
  },
  {
    "slug": "michigan",
    "name": "Michigan",
    "abbr": "MI",
    "filing": "$50",
    "filingUsd": 50,
    "yearlyUsd": 25,
    "form": "Articles of Organization",
    "office": "Michigan LARA Corporations Division",
    "report": "$25 Annual Statement",
    "due": "February 15 each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "LLCs formed after September 30 do not file an Annual Statement for the next February."
    ],
    "verify": null,
    "source": "https://www.michigan.gov/lara/bureau-list/cscl/corp"
  },
  {
    "slug": "minnesota",
    "name": "Minnesota",
    "abbr": "MN",
    "filing": "$155",
    "filingUsd": 155,
    "yearlyUsd": 0,
    "form": "Articles of Organization",
    "office": "Minnesota Secretary of State",
    "report": "free annual renewal",
    "due": "December 31 each year, starting the year after formation",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "The Minnesota annual renewal is free, but the state will administratively terminate an LLC that misses it."
    ],
    "verify": null,
    "source": "https://www.sos.mn.gov/media/1687/businessentityfees.pdf"
  },
  {
    "slug": "mississippi",
    "name": "Mississippi",
    "abbr": "MS",
    "filing": "$50",
    "filingUsd": 50,
    "yearlyUsd": 0,
    "form": "Certificate of Formation",
    "office": "Mississippi Secretary of State",
    "report": "free annual report",
    "due": "April 15 each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Mississippi charges nothing for the annual report, which keeps ongoing state costs at zero."
    ],
    "verify": null,
    "source": "https://www.sos.ms.gov/content/documents/Business/FeeSchedule.pdf"
  },
  {
    "slug": "missouri",
    "name": "Missouri",
    "abbr": "MO",
    "filing": "$50",
    "filingUsd": 50,
    "yearlyUsd": 0,
    "form": "Articles of Organization",
    "office": "Missouri Secretary of State",
    "report": "No annual report",
    "due": null,
    "cadence": "None",
    "publication": null,
    "facts": [
      "Missouri has no annual report for LLCs, so the $50 filing is the only state fee for a standard LLC.",
      "Missouri allows series LLCs: one LLC with separate series that can each hold their own assets. The liability walls depend on keeping the records the statute requires, and other states may not honor them."
    ],
    "verify": null,
    "source": "https://www.sos.mo.gov/CMSImages/Business/fees.pdf"
  },
  {
    "slug": "montana",
    "name": "Montana",
    "abbr": "MT",
    "filing": "$35",
    "filingUsd": 35,
    "yearlyUsd": 20,
    "form": "Articles of Organization",
    "office": "Montana Secretary of State",
    "report": "$20 annual report (the state waived the fee for 2026 and has announced a waiver for 2027)",
    "due": "April 15 each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "At $35, Montana has the lowest LLC filing fee in the US.",
      "Montana has no general state sales tax.",
      "Montana allows series LLCs: one LLC with separate series that can each hold their own assets. The liability walls depend on keeping the records the statute requires, and other states may not honor them."
    ],
    "verify": null,
    "source": "https://sosmt.gov/wp-content/uploads/business_filing_fees.pdf"
  },
  {
    "slug": "nebraska",
    "name": "Nebraska",
    "abbr": "NE",
    "filing": "$100 plus processing charges",
    "filingUsd": 100,
    "yearlyUsd": 13,
    "form": "Certificate of Organization",
    "office": "Nebraska Secretary of State",
    "report": "$25 biennial report",
    "due": "April 1 of each odd-numbered year",
    "cadence": "Every 2 years",
    "publication": "Notice for 3 successive weeks in a legal newspaper; proof filing $25 online / $30 in-office statutory fee, plus applicable processing charge",
    "facts": [
      "Nebraska requires you to publish a notice of formation in a legal newspaper for 3 weeks in a row, then file proof with the state.",
      "Because of the publication requirement, the real first-year cost in Nebraska is higher than the $100 filing fee."
    ],
    "verify": null,
    "source": "https://sos.nebraska.gov/business-services/forms-and-fee-information"
  },
  {
    "slug": "nevada",
    "name": "Nevada",
    "abbr": "NV",
    "filing": "$425 ($75 Articles + $150 Initial List + $200 State Business License)",
    "filingUsd": 425,
    "yearlyUsd": 350,
    "form": "Articles of Organization, Initial List and State Business License",
    "office": "Nevada Secretary of State (SilverFlume)",
    "report": "$150 Annual List plus $200 State Business License renewal",
    "due": "by the last day of your anniversary month each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Nevada has no state personal or corporate income tax. Its Commerce Tax only applies above $4 million in Nevada gross revenue.",
      "The $425 formation cost bundles three filings: $75 Articles, $150 Initial List and the $200 State Business License.",
      "Nevada allows series LLCs: one LLC with separate series that can each hold their own assets. The liability walls depend on keeping the records the statute requires, and other states may not honor them."
    ],
    "verify": null,
    "source": "https://www.nvsos.gov/sos/licensing/state-business-license"
  },
  {
    "slug": "new-hampshire",
    "name": "New Hampshire",
    "abbr": "NH",
    "filing": "$102",
    "filingUsd": 100,
    "yearlyUsd": 100,
    "form": "Certificate of Formation",
    "office": "New Hampshire Secretary of State",
    "report": "$100 annual report",
    "due": "April 1 each year, starting the year after formation",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "New Hampshire has no general sales tax and no tax on wages.",
      "New Hampshire taxes business profits and enterprise value (Business Profits Tax and Business Enterprise Tax) once filing thresholds are met."
    ],
    "verify": null,
    "source": "https://www.sos.nh.gov/corporation-ucc-securities/corporation/forms-and-fees"
  },
  {
    "slug": "new-jersey",
    "name": "New Jersey",
    "abbr": "NJ",
    "filing": "$100",
    "filingUsd": 100,
    "yearlyUsd": 75,
    "form": "Certificate of Formation",
    "office": "New Jersey Division of Revenue and Enterprise Services",
    "report": "$75 annual report",
    "due": "by the last day of your anniversary month each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "New Jersey LLCs with two or more members file a partnership return and may owe a per-partner filing fee to the Division of Taxation.",
      "New Jersey annual reports are filed online through the Division of Revenue and Enterprise Services."
    ],
    "verify": null,
    "source": "https://www.nj.gov/treasury/revenue/gettingregistered.shtml"
  },
  {
    "slug": "new-mexico",
    "name": "New Mexico",
    "abbr": "NM",
    "filing": "$50",
    "filingUsd": 50,
    "yearlyUsd": 0,
    "form": "Articles of Organization",
    "office": "New Mexico Secretary of State",
    "report": "No annual report",
    "due": null,
    "cadence": "None",
    "publication": null,
    "facts": [
      "New Mexico has no annual report for LLCs, which makes it one of the cheapest states to keep an LLC in.",
      "New Mexico Articles do not ask for member names, a reason some owners choose it for privacy."
    ],
    "verify": null,
    "source": "https://www.sos.nm.gov/business-services/"
  },
  {
    "slug": "new-york",
    "name": "New York",
    "abbr": "NY",
    "filing": "$200",
    "filingUsd": 200,
    "yearlyUsd": 4.5,
    "form": "Articles of Organization",
    "office": "New York Department of State",
    "report": "$9 Biennial Statement",
    "due": "in your anniversary month every 2 years",
    "cadence": "Every 2 years",
    "publication": "Within 120 days, publish a notice in two newspapers for 6 weeks and file a Certificate of Publication ($50).",
    "facts": [
      "Within 120 days, New York LLCs must publish a notice in two newspapers for 6 weeks and file a Certificate of Publication ($50). Newspaper costs vary by county and are often far higher in New York City.",
      "New York law requires an LLC operating agreement, adopted within 90 days of formation.",
      "LLCs with New York income also pay an annual filing fee to the Department of Taxation, starting at $25."
    ],
    "verify": null,
    "source": "https://dos.ny.gov/forming-limited-liability-company-new-york"
  },
  {
    "slug": "north-carolina",
    "name": "North Carolina",
    "abbr": "NC",
    "filing": "$125",
    "filingUsd": 125,
    "yearlyUsd": 200,
    "form": "Articles of Organization",
    "office": "North Carolina Secretary of State",
    "report": "$200 annual report",
    "due": "April 15 each year, starting the year after formation",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "North Carolina has one of the higher annual report fees, at $200 on paper and slightly more online.",
      "North Carolina has a flat personal income tax that applies to LLC profits passed through to owners."
    ],
    "verify": null,
    "source": "https://www.sosnc.gov/fees/by_title/_Business_Registration_limited_liability_companies"
  },
  {
    "slug": "north-dakota",
    "name": "North Dakota",
    "abbr": "ND",
    "filing": "$135",
    "filingUsd": 135,
    "yearlyUsd": 50,
    "form": "Articles of Organization",
    "office": "North Dakota Secretary of State",
    "report": "$50 annual report",
    "due": "November 15 each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "North Dakota annual reports fall due in November, not spring like most states.",
      "North Dakota allows series LLCs: one LLC with separate series that can each hold their own assets. The liability walls depend on keeping the records the statute requires, and other states may not honor them."
    ],
    "verify": null,
    "source": "https://sos.nd.gov/business/business-services/business-structures/limited-liability-companies/limited-liability-company-llc/llc-fees.html"
  },
  {
    "slug": "ohio",
    "name": "Ohio",
    "abbr": "OH",
    "filing": "$99",
    "filingUsd": 99,
    "yearlyUsd": 0,
    "form": "Articles of Organization",
    "office": "Ohio Secretary of State",
    "report": "No annual report",
    "due": null,
    "cadence": "None",
    "publication": null,
    "facts": [
      "Ohio has no annual report for LLCs.",
      "The Ohio Commercial Activity Tax only applies to businesses with more than $6 million in Ohio gross receipts."
    ],
    "verify": null,
    "source": "https://www.ohiosos.gov/business/business-filing-forms"
  },
  {
    "slug": "oklahoma",
    "name": "Oklahoma",
    "abbr": "OK",
    "filing": "$100",
    "filingUsd": 100,
    "yearlyUsd": 25,
    "form": "Articles of Organization",
    "office": "Oklahoma Secretary of State",
    "report": "$25 Annual Certificate",
    "due": "on your formation anniversary each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Oklahoma keeps ongoing costs low with a $25 Annual Certificate.",
      "Oklahoma allows series LLCs: one LLC with separate series that can each hold their own assets. The liability walls depend on keeping the records the statute requires, and other states may not honor them."
    ],
    "verify": null,
    "source": "https://www.sos.ok.gov/forms/Fm0074.PDF"
  },
  {
    "slug": "oregon",
    "name": "Oregon",
    "abbr": "OR",
    "filing": "$100",
    "filingUsd": 100,
    "yearlyUsd": 100,
    "form": "Articles of Organization",
    "office": "Oregon Secretary of State, Corporation Division",
    "report": "$100 annual report",
    "due": "on your formation anniversary each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Oregon LLCs file their annual report by the anniversary of registration each year.",
      "Oregon has no sales tax, but its Corporate Activity Tax applies once Oregon commercial activity passes $1 million."
    ],
    "verify": null,
    "source": "https://sos.oregon.gov/business/Documents/business-registry-forms/br-fee-schedule.pdf"
  },
  {
    "slug": "pennsylvania",
    "name": "Pennsylvania",
    "abbr": "PA",
    "filing": "$125",
    "filingUsd": 125,
    "yearlyUsd": 7,
    "form": "Certificate of Organization",
    "office": "Pennsylvania Department of State",
    "report": "$7 annual report",
    "due": "September 30 each year, starting the year after formation",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Pennsylvania only started requiring LLC annual reports in 2025. LLCs that miss a report due in 2027 or later can be administratively dissolved six months after the due date.",
      "The $7 Pennsylvania annual report is one of the lowest recurring LLC fees in the US."
    ],
    "verify": null,
    "source": "https://www.pa.gov/agencies/dos/programs/business/types-of-filings-and-registrations/certificates-of-annual-registration"
  },
  {
    "slug": "rhode-island",
    "name": "Rhode Island",
    "abbr": "RI",
    "filing": "$150",
    "filingUsd": 150,
    "yearlyUsd": 450,
    "form": "Articles of Organization",
    "office": "Rhode Island Department of State",
    "report": "$50 annual report",
    "due": "between February 1 and May 1 each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Most Rhode Island LLCs also pay a $400 minimum annual charge to the Division of Taxation, which makes the real yearly cost about $450."
    ],
    "verify": null,
    "source": "https://docs.sos.ri.gov/documents/BusinessServices/400-articles-of-organization.pdf"
  },
  {
    "slug": "south-carolina",
    "name": "South Carolina",
    "abbr": "SC",
    "filing": "$125",
    "filingUsd": 110,
    "yearlyUsd": 0,
    "form": "Articles of Organization",
    "office": "South Carolina Secretary of State",
    "report": "No annual report",
    "due": null,
    "cadence": "None",
    "publication": null,
    "facts": [
      "South Carolina has no annual report for a standard LLC. An annual report is only needed if the LLC elects to be taxed as an S corporation."
    ],
    "verify": null,
    "source": "https://businessfilings.sc.gov/BusinessFiling/Home/DownloadForms?pdfCategoryId=1&category=Starting+a+Business+in+South+Carolina"
  },
  {
    "slug": "south-dakota",
    "name": "South Dakota",
    "abbr": "SD",
    "filing": "$150",
    "filingUsd": 150,
    "yearlyUsd": 55,
    "form": "Articles of Organization",
    "office": "South Dakota Secretary of State",
    "report": "$55 online annual report",
    "due": "by the end of your anniversary month each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "South Dakota has no state personal or corporate income tax.",
      "The South Dakota annual report costs $55 online and $70 on paper."
    ],
    "verify": null,
    "source": "https://sdsos.gov/general-information/filing-fees.aspx"
  },
  {
    "slug": "tennessee",
    "name": "Tennessee",
    "abbr": "TN",
    "filing": "$50 per member (minimum $300, maximum $3,000)",
    "filingUsd": 300,
    "yearlyUsd": 300,
    "form": "Articles of Organization",
    "office": "Tennessee Secretary of State",
    "report": "annual report at $50 per member (minimum $300, maximum $3,000)",
    "due": "April 1 each year for calendar-year LLCs",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Tennessee fees scale with members: $50 per member, with a $300 minimum, for both formation and the annual report.",
      "Tennessee LLCs may also owe franchise and excise tax to the Department of Revenue.",
      "Tennessee allows series LLCs: one LLC with separate series that can each hold their own assets. The liability walls depend on keeping the records the statute requires, and other states may not honor them."
    ],
    "verify": null,
    "source": "https://sos-prod.tnsosgovfiles.com/s3fs-public/document/SS-4270%20LLC.pdf"
  },
  {
    "slug": "texas",
    "name": "Texas",
    "abbr": "TX",
    "filing": "$300",
    "filingUsd": 300,
    "yearlyUsd": 0,
    "form": "Certificate of Formation (Form 205)",
    "office": "Texas Secretary of State (SOSDirect)",
    "report": "Public Information Report (no fee)",
    "due": "May 15 each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Texas has no annual report fee, but every LLC files a Public Information Report with the Comptroller by May 15.",
      "Texas franchise tax is $0 for LLCs with revenue under $2.65 million in the 2026 and 2027 report years.",
      "Texas has no state personal income tax.",
      "Texas allows series LLCs: one LLC with separate series that can each hold their own assets. The liability walls depend on keeping the records the statute requires, and other states may not honor them."
    ],
    "verify": null,
    "source": "https://www.sos.state.tx.us/corp/instructions/205.shtml"
  },
  {
    "slug": "utah",
    "name": "Utah",
    "abbr": "UT",
    "filing": "$59",
    "filingUsd": 59,
    "yearlyUsd": 18,
    "form": "Certificate of Organization",
    "office": "Utah Division of Corporations and Commercial Code",
    "report": "$18 annual renewal",
    "due": "by the end of your anniversary month each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Utah keeps both formation ($59) and the annual renewal ($18) low.",
      "Utah allows series LLCs: one LLC with separate series that can each hold their own assets. The liability walls depend on keeping the records the statute requires, and other states may not honor them."
    ],
    "verify": null,
    "source": "https://corporations.utah.gov/wp-content/uploads/2023/04/currentfees.pdf"
  },
  {
    "slug": "vermont",
    "name": "Vermont",
    "abbr": "VT",
    "filing": "$155",
    "filingUsd": 155,
    "yearlyUsd": 45,
    "form": "Articles of Organization",
    "office": "Vermont Secretary of State",
    "report": "$45 annual report",
    "due": "within 3 months after your fiscal year ends",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Vermont LLCs taxed as partnerships may also owe a $250 minimum business entity tax to the Department of Taxes.",
      "Because the report is tied to the fiscal year, a calendar-year Vermont LLC files by March 31."
    ],
    "verify": null,
    "source": "https://sos.vermont.gov/business-services/fees-statutes/"
  },
  {
    "slug": "virginia",
    "name": "Virginia",
    "abbr": "VA",
    "filing": "$100",
    "filingUsd": 100,
    "yearlyUsd": 50,
    "form": "Articles of Organization",
    "office": "Virginia State Corporation Commission",
    "report": "$50 annual registration fee",
    "due": "by the last day of your anniversary month each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Virginia LLCs file with the State Corporation Commission, not the Secretary of State.",
      "The Virginia fee is due by the end of your anniversary month, not on one fixed date for every LLC."
    ],
    "verify": null,
    "source": "https://www.scc.virginia.gov/businesses/business-faqs/annual-registration-fees/"
  },
  {
    "slug": "washington",
    "name": "Washington",
    "abbr": "WA",
    "filing": "$200",
    "filingUsd": 200,
    "yearlyUsd": 70,
    "form": "Certificate of Formation",
    "office": "Washington Secretary of State, Corporations Division",
    "report": "$70 annual report",
    "due": "by the last day of your formation month each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Washington has no state income tax, but most businesses pay Business and Occupation (B&O) tax on gross receipts to the Department of Revenue."
    ],
    "verify": null,
    "source": "https://www.sos.wa.gov/corporations-charities/business-entities/limited-liability-company-llc-professional-llc-pllc-filing-resource-page"
  },
  {
    "slug": "west-virginia",
    "name": "West Virginia",
    "abbr": "WV",
    "filing": "$101",
    "filingUsd": 100,
    "yearlyUsd": 25,
    "form": "Articles of Organization",
    "office": "West Virginia Secretary of State",
    "report": "$25 annual report",
    "due": "July 1 each year, starting the year after formation",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "West Virginia keeps ongoing costs low with a $25 annual report.",
      "West Virginia uses one fixed deadline, July 1, for every LLC annual report."
    ],
    "verify": null,
    "source": "https://sos.wv.gov/media/335/download?inline="
  },
  {
    "slug": "wisconsin",
    "name": "Wisconsin",
    "abbr": "WI",
    "filing": "$130",
    "filingUsd": 130,
    "yearlyUsd": 25,
    "form": "Articles of Organization (Form 502)",
    "office": "Wisconsin Department of Financial Institutions",
    "report": "$25 online annual report",
    "due": "by the end of the calendar quarter of your formation anniversary",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Wisconsin LLCs file with the Department of Financial Institutions, not the Secretary of State.",
      "The Wisconsin annual report costs $25 online and $40 on paper."
    ],
    "verify": null,
    "source": "https://dfi.wi.gov/Pages/BusinessServices/BusinessEntities/Fees.aspx"
  },
  {
    "slug": "wyoming",
    "name": "Wyoming",
    "abbr": "WY",
    "filing": "$100",
    "filingUsd": 100,
    "yearlyUsd": 60,
    "form": "Articles of Organization",
    "office": "Wyoming Secretary of State",
    "report": "annual report license tax ($60 minimum)",
    "due": "on the first day of your anniversary month each year",
    "cadence": "Every year",
    "publication": null,
    "facts": [
      "Wyoming has no state personal or corporate income tax, a main reason non-US founders choose it.",
      "The annual license tax is $60, or $0.0002 per dollar of assets located in Wyoming if that is more.",
      "Wyoming Articles do not list members, so owners are not on the public record.",
      "Wyoming allows series LLCs: one LLC with separate series that can each hold their own assets. The liability walls depend on keeping the records the statute requires, and other states may not honor them."
    ],
    "verify": null,
    "source": "https://sos.wyo.gov/business/docs/businessfees.pdf"
  }
];

export const getState = (slug: string) => STATES.find((s) => s.slug === slug);

// Facts computed from the checked fee data, so they are true by construction.
export function computedFacts(s: UsState): string[] {
  const out: string[] = [];
  const zero = STATES.filter((x) => x.yearlyUsd === 0).length;
  if (s.yearlyUsd === 0) out.push(`${s.name} is one of ${zero} states (counting DC) with no recurring state filing fee for a standard LLC (state taxes aside).`);
  const byFiling = [...STATES].sort((a, b) => a.filingUsd - b.filingUsd);
  const pos = byFiling.findIndex((x) => x.filingUsd >= s.filingUsd);
  if (pos < 10) out.push(`The ${s.name} filing fee is one of the 10 lowest in the US.`);
  else if (byFiling.filter((x) => x.filingUsd > s.filingUsd).length < 10) out.push(`The ${s.name} filing fee is one of the 10 highest in the US.`);
  if (s.yearlyUsd != null && s.yearlyUsd > 0) {
    const higher = STATES.filter((x) => x.yearlyUsd != null && x.yearlyUsd > s.yearlyUsd!).length;
    if (higher < 10) out.push(`Ongoing state costs in ${s.name} are among the 10 highest in the US.`);
  }
  return out;
}

export const allFacts = (s: UsState) => [...s.facts, ...computedFacts(s)];

// Index a state only when it has enough state-specific content (2+ facts after enrichment).
export const isIndexed = (s: UsState) => allFacts(s).length >= 2;

const usd = (n: number) => (Number.isInteger(n) ? `$${n.toLocaleString('en-US')}` : `$${n.toFixed(2)}`);
export { usd };

// 1 = cheapest. Ties share a rank.
export function rankOf(s: UsState, key: 'filingUsd' | 'yearlyUsd') {
  const v = s[key];
  if (v == null) return null;
  const vals = STATES.map((x) => x[key]).filter((x): x is number => x != null);
  return { rank: vals.filter((x) => x < v).length + 1, of: vals.length };
}

// States with the closest yearly state cost, for "compare similar states" links.
export function similarStates(s: UsState, n = 6) {
  const y = s.yearlyUsd ?? 0;
  return STATES.filter((x) => x !== s)
    .sort((a, b) => Math.abs((a.yearlyUsd ?? 0) - y) - Math.abs((b.yearlyUsd ?? 0) - y) || a.filingUsd - b.filingUsd)
    .slice(0, n);
}
