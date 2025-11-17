// sap.ui.define([
//     "sap/m/Dialog",
//     "sap/m/Button",
//     "sap/m/Text",
//     "sap/m/Content"
// ], function (Dialog, Button, Text, Icon) {
//     "use strict";

//     return {
//         createContent: function (oController) {
//             return new Dialog({
//                 title: "Hello Dialog",
//                 content: [
//                     new Text({
//                         text: "Hello Dialog!"
//                     }),
//                     new Content({
//                         src: "sap-icon://message-success",
//                         size: "2rem",
//                         color: "#28a745"
//                     })
//                 ],
//                 beginButton: new Button({
//                     text: "OK",
//                 //    press: [oController.onPressDialog, oController]
//                     press: function () {
//                         this.getParent().close();
//                     }
//                 })
//             });
//         }
//     };
// });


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