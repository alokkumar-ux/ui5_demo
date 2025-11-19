sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/resource/ResourceModel",
  ],
  (Controller, MessageToast, JSONModel, ResourceModel) => {
    "use strict";

    return Controller.extend("ui5.quickstart.controller.ChildView", {
      onPress() {
        // 		const oModel = this.getView().getModel();
        // const name = oModel.getProperty("/recipient/name");
        // 		MessageToast.show("Hello "+ name);
        var oBundle = this.getView().getModel("i18n").getResourceBundle();
        var sRecipient = this.getView()
          .getModel()
          .getProperty("/recipient/name");
        var sMsg = oBundle.getText("helloMsg", [sRecipient]);
        // show message
        MessageToast.show(sMsg);
      },
      // async onPressDialog() {
      //   // load fragment asynchronously
      //   if (!this.oDialog) {
      //     const fragmentFactory = await sap.ui.core.Fragment.load({
      //       name: "ui5.quickstart.hellodialog",
      //       controller: this,
      //       type: "JS",
      //     });
      //     this.oDialog = fragmentFactory(this); // call the factory with controller
      //     this.getView().addDependent(this.oDialog); // optional: for lifecycle management
      //   }
      //   this.oDialog.open();
      // },
      async onPressDialog() {
        // load fragment asynchronously
        this.oDialog ??= await sap.ui.core.Fragment.load({
          name: "ui5.quickstart.hellodialog",
          controller: this,
      type: "JS"
        });
        this.oDialog.open();
      },

      onCloseDialog: function () {
        this.byId("helloDialog").close();
      },
    });
  }
);
