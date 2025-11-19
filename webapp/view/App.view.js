sap.ui.jsview("ui5.quickstart.view.App", {
  getControllerName: function () {
    return "ui5.quickstart.controller.App";
  },

  createContent: function (oController) {
    // Create Button
  // var oButton = new sap.m.Button({
  //   //   text: "Steady...",
  //     text: "{i18n>showHelloButtonText}",
  //     press: [oController.onPress, oController],
      
  //     type: "Emphasized",
  //     value:"{/recipient/name}"
  // }).addStyleClass("sapUiSmallMarginEnd");

  //   // Create Input
  //   var oInput = new sap.m.Input({
  //     value: "{/recipient/name}",
  //     description: "Hello ji {/recipient/name}",
  //     valueLiveUpdate: true,
  //     width: "60%",
  //   });

  //   // Create Panel wrapping the interaction controls
  //   var oDescription = new sap.m.Text({
  //     text: "{i18n>panelDescription}"
  //   }).addStyleClass("sapUiSmallMarginBottom");

  //   var oList = new sap.m.List({
  //     items: {
  //       path: "/items",
  //       template: new sap.m.StandardListItem({
  //         title: "{name}",
  //         info: "ID: {id}"
  //       })
  //     }
  //   });

  //   // Additional hello text with margin
  //   var oHelloText = new sap.m.Text({
  //     text: "Hello {/recipient/name}"
  //   }).addStyleClass("sapUiSmallMargin");

  //   var oPanel = new sap.m.Panel({
  //     headerText: "{i18n>panelHeader}",
  //     expandable: true,
  //     expanded: true,
  //     width: "auto",
  //     content: [oDescription, oButton, oInput, oHelloText, oList]
  //   }).addStyleClass("sapUiResponsiveMargin");

   
    const oChildView = sap.ui.view({
        id: this.createId("childView"), // ensures unique ID
        viewName: "ui5.quickstart.view.ChildView",    // the child view name
        type: sap.ui.core.mvc.ViewType.JS
      });
    const invoiceView = sap.ui.view({
        id: this.createId("invoiceView"), // ensures unique ID
        viewName: "ui5.quickstart.view.InvoiceView",    // the child view name
        type: sap.ui.core.mvc.ViewType.JS
      });
 // Create Page
    var oPage = new sap.m.Page({
      title: "My App",
      content: [oChildView, invoiceView],
    });
    // Create App
    var oApp = new sap.m.App({
      pages: [oPage]
    });

    // Wrap App in Shell
    var oShell = new sap.m.Shell({
      app: oApp,
      appWidthLimited: false,
      showLogout: false,
      title: "{i18n>shellTitle}"
    });

    return oShell;
  },
});
