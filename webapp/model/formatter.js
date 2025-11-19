sap.ui.define([], function () {
	"use strict";
	return {
		statusText: function (sStatus) {
			// Formatter functions don't have 'this' context in JS views
			// Use static text or access the model differently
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