sap.ui.jsview("ui5.quickstart.InvoiceView", {
  getControllerName: function () {
    //  var oBundle = this.getView().getModel("i18n").getResourceBundle();
    return "ui5.quickstart.Invoice";
  },
  createContent: function () {
     var oView = this;
  // var oBundle = oView.getView().getModel("i18n").getResourceBundle();
    // Create a List to display invoices
   var oController = this.getController();
    var firstStatus = new sap.m.ObjectStatus({
      // text: "{path: 'invoice>Status',		formatter: '.formatter.statusText'}",

      text: {
        path: "status",
        formatter:oController.formatter.statusText,
          }
        });
    var oTemplate = new sap.m.ObjectListItem({
      title: {
        parts: [{ path: "invoice>Quantity" }, { path: "invoice>ProductName" }],
        formatter: function (qty, name) {
          return qty + " x " + name;
        },
      },
      number: {
        parts: [{ path: "invoice>ExtendedPrice" }, { path: "view>/currency" }],
        type: new sap.ui.model.type.Currency({
          showMeasure: false,
        }),
      },
      numberUnit: "{view>/currency}",
      numberState: "{= ${invoice>ExtendedPrice} > 50 ? 'Error' : 'Success' }",
      attributes: [
    new sap.m.ObjectAttribute({
      text: {
        path: "invoice>Status",
        formatter: oController.formatter.statusText
      }
    })
  ]
    
    });

    var oList = new sap.m.List({
      headerText: "Invoice List",
      items: {
        path: "invoice>/Invoices",
        // template: new sap.m.StandardListItem({
        //   title: "{invoice>Quantity} x {invoice>ProductName}",
        //   description:
        //     "Quantity: {invoice>Quantity}, Price: {invoice>ExtendedPrice}",
        //   info: "{invoice>Status}",

        // }),
        template: oTemplate,
      },
    });

    return new sap.m.Panel({
      headerText: "Invoices",
      content: [oList],
    });
  },
});
