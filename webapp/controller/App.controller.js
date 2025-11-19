sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/m/MessageToast",
	"sap/ui/model/json/JSONModel",
	"sap/ui/model/resource/ResourceModel"
], (Controller, MessageToast,JSONModel,ResourceModel) => {
	"use strict";

	return Controller.extend("ui5.quickstart.controller.App", {
		//moved these code to component.js
	// 	onInit:function (){ //onInit is one of SAPUI5’s lifecycle methods 	
	// 		var oData = {
	// 			recipient:{
	// 				name:"world"
	// 			}
	// 		};
		
	// 	var oModel = new JSONModel(oData)
	// 	this.getView().setModel(oModel);
	// 	var i18nModel = new ResourceModel({
    //         bundleName: "ui5.quickstart.i18n"
    //      });
    //      this.getView().setModel(i18nModel, "i18n");

	// },

	
	});

});