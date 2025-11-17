// sap.ui.define([
//    "sap/ui/core/UIComponent",
//    "sap/ui/model/json/JSONModel",
//    "sap/ui/model/resource/ResourceModel"
// ], function (UIComponent, JSONModel, ResourceModel) {
//    "use strict";
//    return UIComponent.extend("ui5.quickstart.Component", {
//       metadata : {
//          "interfaces": ["sap.ui.core.IAsyncContentCreation"],
//          "rootView": {
//             "viewName": "ui5.quickstart.App",
//             "type": "js",
//             /*"async": true, // implicitly set via the sap.ui.core.IAsyncContentCreation interface*/
//             "id": "app"
//          }
//       },
//       init : function () {
//          // call the init function of the parent
//          UIComponent.prototype.init.apply(this, arguments);
//          // set data model
//          var oData = {
//             recipient : {
//                name : "ComponentWorld"
//             }
//          };
//          var oModel = new JSONModel(oData);
//          this.setModel(oModel);

//          // set i18n model
//          var i18nModel = new ResourceModel({
//             bundleName: "ui5.quickstart.i18n"
//          });
//          this.setModel(i18nModel, "i18n");
//       }
//    });
// });

sap.ui.define([
   "sap/ui/core/UIComponent",
   "sap/ui/model/json/JSONModel"
], function (UIComponent, JSONModel) {
   "use strict";

   return UIComponent.extend("ui5.quickstart.Component", {
      metadata: {
         interfaces: ["sap.ui.core.IAsyncContentCreation"],
         manifest: "json" // optional, if you have manifest.json
      },
      

      // createContent: function() {
      //    // manually create JS view
      //    return sap.ui.jsview("ui5.quickstart.App");
      // },
// 2️⃣ "rootView" is not the best place for a JS View when using async interface
// Since you’re using:
// "interfaces": ["sap.ui.core.IAsyncContentCreation"],
// the rootView section will try to load the view asynchronously, but sap.ui.jsview is synchronous (unlike XML views).
      init: function () {
         // call parent init
         UIComponent.prototype.init.apply(this, arguments);
           console.log("Component initialized: ui5.quickstart.Component");

         // set data model
         var oData = {
            recipient: { name: "ComponentWorld" },
            items: [
               { id: 1, name: "Alpha" },
               { id: 2, name: "Beta" },
               { id: 3, name: "Gamma" }
            ]
         };
         var oModel = new JSONModel(oData);
         this.setModel(oModel);

         // set i18n model
         // var i18nModel = new ResourceModel({
         //    bundleName: "ui5.quickstart.i18n"
         // });
         // this.setModel(i18nModel, "i18n"); //commenting out this code as it can be done 
         // it is done automatically by SAPUI5 with the help of the configuration entries in the descriptor. We can also remove the dependency to sap/ui/model/resource/ResourceModel and the corresponding formal parameter ResourceModel because we will not use this inside our anonymous callback function.
      }
   });
});

