sap.ui.define([], function () {
	"use strict";
	return {
		statusText: function (sStatus) {
			// Formatter functions don't have 'this' context in JS views
			// Use static text or access the model differently
			var oView = this && this.getView ? this.getView() : null;
			if (oView) {
				var resourceBundle = oView.getModel("i18n").getResourceBundle();
				switch (sStatus) {
					case "A":
						return resourceBundle.getText("invoiceStatusA");
					case "B":
						return resourceBundle.getText("invoiceStatusB");
					case "C":
						return resourceBundle.getText("invoiceStatusC");
					default:
						return sStatus;
				}
			}
			// Fallback to static values if context is not available
			switch (sStatus) {
				case "A":
					return "New";
				case "B":
					return "In Progress";
				case "C":
					return "Done";
				default:
					return sStatus;
			}
		}
	};
});