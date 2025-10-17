frappe.query_reports["Item Sales Report"] = {
  filters: [
    {
      fieldname: "from_date",
      label: "From Date",
      fieldtype: "Date",
      default: frappe.datetime.add_days(frappe.datetime.get_today(), -30)
    },
    {
      fieldname: "to_date",
      label: "To Date",
      fieldtype: "Date",
      default: frappe.datetime.get_today()
    },
    {
      fieldname: "item",
      label: "Item",
      fieldtype: "Link",
      options: "Item",
      reqd: 0
    }
  ],
  // ensure 'item' exists in the filters payload even when blank
  onload: function(report) {
    const orig_get_values = report.get_values;
    report.get_values = function() {
      const v = orig_get_values.call(this) || {};
      if (!("item" in v)) v.item = null;   // <-- guarantees the key exists
      return v;
    };
  }
};
