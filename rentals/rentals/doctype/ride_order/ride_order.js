// Copyright (c) 2026, BWH and contributors
// For license information, please see license.txt

frappe.ui.form.on("Ride Order", {
    
	refresh(frm) {
  frm.add_custom_button("Accept", () => {
    //status => Accepted
    frm.set_value("status", "Accepted");

    // save the form
    frm.save();
  })

	},
}); 
