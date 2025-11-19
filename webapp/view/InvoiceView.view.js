sap.ui.jsview("ui5.quickstart.view.InvoiceView", {
  getControllerName: function () {
    //  var oBundle = this.getView().getModel("i18n").getResourceBundle();
    return "ui5.quickstart.controller.Invoice";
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
  id: oView.createId("invoiceList"),
  headerText: "Invoice List",

  // Group Header (REQUIRED for grouping to show)
  groupHeaderFactory: function (oGroup) {
    return new sap.m.GroupHeaderListItem({
      title: oGroup.key,
      upperCase: false
    });
  },

  headerToolbar: new sap.m.Toolbar({
    content: [
      new sap.m.Title({
        text: "{i18n>invoiceListTitle}"
      }),
      new sap.m.ToolbarSpacer(),
      new sap.m.SearchField({
        width: "50%",
        search: oController.onFilterInvoices.bind(oController)
      })
    ]
  }),

  items: {
    path: "invoice>/Invoices",
    sorter: new sap.ui.model.Sorter(
      "ShipperName",          // field to sort by
      false,                  // ascending
      function (oContext) {   // grouping function
        return oContext.getProperty("ShipperName");
      }
    ),
    template: oTemplate
  }
});


    return new sap.m.Panel({
      headerText: "Invoices",
      content: [oList],
    });
  },
});
