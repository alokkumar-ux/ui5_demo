sap.ui.jsview("ui5.quickstart.view.ChildView", {
  getControllerName: function () {
    return "ui5.quickstart.controller.ChildView";
  },

  createContent: function (oController) {
    var sayhelloBtn = new sap.m.Button({
      text: "Click Me!",
      text: "{i18n>dialogHelloButtonText}",
      id: this.createId("helloDialog"),
      icon: "sap-icon://message-popup",
      press: [oController.onPressDialog, oController],
    });
    var oButton = new sap.m.Button({
      //   text: "Steady...",
      text: "{i18n>showHelloButtonText}",
      press: [oController.onPress, oController],

      type: "Emphasized",
      value: "{/recipient/name}",
    }).addStyleClass("sapUiSmallMarginEnd");

    // Create Input
    var oInput = new sap.m.Input({
      value: "{/recipient/name}",
      description: "Hello ji {/recipient/name}",
      valueLiveUpdate: true,
      width: "60%",
    });

    // Create Panel wrapping the interaction controls
    var oDescription = new sap.m.Text({
      text: "{i18n>panelDescription}",
    }).addStyleClass("sapUiSmallMarginBottom");

    var oList = new sap.m.List({
      items: {
        path: "/items",
        template: new sap.m.StandardListItem({
          title: "{name}",
          info: "ID: {id}",
        }),
      },
    });

    // Additional hello text with margin
    var oHelloText = new sap.m.Text({
      text: "Hello {/recipient/name}",
    }).addStyleClass("sapUiSmallMargin");

    var oPanel = new sap.m.Panel({
      headerText: "{i18n>panelHeader}",
      expandable: true,
      expanded: true,
      width: "auto",
      content: [oDescription, sayhelloBtn, oButton, oInput, oHelloText, oList],
    }).addStyleClass("sapUiResponsiveMargin");
    return oPanel;
  },
});
