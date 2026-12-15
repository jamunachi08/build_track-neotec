# Copyright (c) 2026, Neotec. See license.txt and THIRD_PARTY_NOTICES.txt
# For license information, please see license.txt

import frappe
from frappe import _
from frappe.model.document import Document
from frappe.utils import flt


class LabourTrade(Document):
	def validate(self):
		self.trade_name = (self.trade_name or "").strip()
		if flt(self.hourly_rate) < 0:
			frappe.throw(_("The hourly rate cannot be negative."))
