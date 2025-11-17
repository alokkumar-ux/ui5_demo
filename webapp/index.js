// sap.ui.define([

// ], function () {
// 	"use strict";

// 	alert("UI5 is ready"); //this was the example of bootstrapping
// });


// sap.ui.define([
// 	"sap/m/Text"

// ], function (Text) {
// 	"use strict";

// 	new Text({
// 		text: "Hello World via control"
// 	}).placeAt("content"); //here context is id of body(can be verified in index.html)

// });


// sap.ui.define([
// 	"sap/m/Button",
// 	"sap/m/MessageToast"
// ], (Button, MessageToast) => {
// 	"use strict";

// 	new Button({
// 		text: "Ready...",
// 		press() {
// 			MessageToast.show("Hello World!");
// 		}
// 	}).placeAt("content");

// });

// sap.ui.define([
// 	"sap/ui/core/mvc/XMLView"
// ], (XMLView) => {
// 	"use strict";

// 	XMLView.create({
// 		viewName: "ui5.quickstart.App2"
// 	}).then((oView) => oView.placeAt("content"));
// });


// sap.ui.define([
//     "sap/ui/core/mvc/JSView"
// ], (JSView) => {
//     "use strict";

//     JSView.create({
//         viewName: "ui5.quickstart.App2"
//     }).then((oView) => {
//         oView.placeAt("content");
//     });
// });

// sap.ui.define([
//     "sap/ui/core/mvc/JSView"
// ], (JSView) => {
//     "use strict";

//     JSView.create({
//         viewName: "ui5.quickstart.App"
//     }).then((oView) => {
//         oView.placeAt("content");
//     });
// });

sap.ui.define([
   "sap/ui/core/mvc/JSView",
   "ui5/quickstart/Component"
], (JSView, Component) => {
   "use strict";

   const oComponent = new Component();

   JSView.create({
      viewName: "ui5.quickstart.App"
   }).then((oView) => {
      // Pass component’s models to the view manually
      oView.setModel(oComponent.getModel());
      oView.setModel(oComponent.getModel("i18n"), "i18n");
      oView.placeAt("content");
   });
});
