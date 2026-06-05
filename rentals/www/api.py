import frappe

@frappe.whitelist()

def get_emoji(allow_guest=True):
    return "money bag emoji:💰"


def throw_emoji(doc, event):
    frappe.throw("😢")

def send_payment_reminders():
    pass

def get_query_conditions_for_vehicle(user):
    return "name = 1"
     