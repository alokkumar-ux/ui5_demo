sap.ui.define([
	"sap/m/Dialog",
	"sap/m/Button",
	"sap/m/Text",
	"sap/ui/core/Icon"
], function (Dialog, Button, Text, Icon) {
	"use strict";

	return {
		createContent: function (oController) {
			return new Dialog({
				title: "Hello Dialog",
				content: [
					new Text({
						text: "Hello Dialog!"
					}),
					new Icon({
						src: "sap-icon://message-success"
					}).addStyleClass("mySuccessIcon")
				],
				beginButton: new Button({
					text: "OK",
					press: function () {
						this.getParent().close();
					}
				})
			});
		}
	};
});