// Copyright (c) 2026, Neotec. See license.txt and THIRD_PARTY_NOTICES.txt
// For license information, please see license.txt

frappe.query_reports["Construction S-Curve"] = {
	filters: [
		{ fieldname: "construction_project", label: __("Construction Project"), fieldtype: "Link", options: "Construction Project", reqd: 1 },
		{ fieldname: "periodicity", label: __("Periodicity"), fieldtype: "Select", options: ["Monthly", "Weekly"], default: "Monthly" },
	],
};
