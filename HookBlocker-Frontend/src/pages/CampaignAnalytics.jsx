import React from "react";
import { DesignScreen } from "../components/DesignScreen.jsx";

// Original Figma geometry, text and styling for this screen.
export const design = {
 "id": "73:1455",
 "name": "Campaigns - analystics",
 "style": {
  "width": 1521.0,
  "height": 1370.6,
  "background": "linear-gradient(rgba(9,9,9,1.0), rgba(9,9,9,1.0)), rgba(255,255,255,1.0)"
 },
 "children": [
  {
   "id": "73:1456",
   "name": "Gradient",
   "style": {
    "width": 1520.8,
    "height": 685.6,
    "left": 0,
    "top": 0,
    "background": "radial-gradient(ellipse 21.153% 13.127% at 58.0% -2.625%, rgba(244,208,223,0.5) 0%, rgba(120,25,57,0.19) 40.0%, rgba(120,25,57,0.0) 78.0%), radial-gradient(ellipse 50.238% 48.133% at 58.0% -6.564%, rgba(120,25,57,0.376) 0%, rgba(120,25,57,0.0) 72.0%)"
   },
   "children": []
  },
  {
   "id": "73:1457",
   "name": "Container",
   "style": {
    "width": 1237.0,
    "height": 1370.6,
    "left": 284.0,
    "top": 0
   },
   "children": [
    {
     "id": "73:1458",
     "name": "Header",
     "style": {
      "width": 1199.8,
      "height": 67.0,
      "left": 12.0,
      "top": 18.0,
      "background": "rgba(22,16,22,0.66)",
      "borderRadius": "29.0px 29.0px 29.0px 29.0px",
      "border": "1.0px solid rgba(255,255,255,0.094)",
      "backdropFilter": "blur(22.0px)"
     },
     "kind": "header",
     "children": [
      {
       "id": "73:1459",
       "name": "Paragraph",
       "style": {
        "width": 153.47,
        "height": 20.0,
        "left": 23.8,
        "top": 23.5
       },
       "children": [
        {
         "id": "73:1460",
         "name": "Text",
         "style": {
          "width": 65.2,
          "height": 20.0,
          "left": 0,
          "top": 0,
          "fontFamily": "DM Sans, Arial, sans-serif",
          "fontSize": 12.0,
          "fontWeight": 400,
          "lineHeight": "19.2px",
          "letterSpacing": 0,
          "color": "rgba(179,149,170,1.0)"
         },
         "kind": "text",
         "text": "Workspace "
        },
        {
         "id": "73:1461",
         "name": "Text",
         "style": {
          "width": 4.71,
          "height": 20.0,
          "left": 74.2,
          "top": 0,
          "fontFamily": "DM Sans, Arial, sans-serif",
          "fontSize": 12.0,
          "fontWeight": 400,
          "lineHeight": "19.2px",
          "letterSpacing": 0,
          "color": "rgba(114,82,100,1.0)"
         },
         "kind": "text",
         "text": "/"
        },
        {
         "id": "73:1462",
         "name": "Text",
         "style": {
          "width": 65.56,
          "height": 20.0,
          "left": 87.91,
          "top": 0,
          "fontFamily": "DM Sans, Arial, sans-serif",
          "fontSize": 12.0,
          "fontWeight": 400,
          "lineHeight": "19.2px",
          "letterSpacing": 0,
          "color": "rgba(179,149,170,1.0)"
         },
         "kind": "text",
         "text": "Campaigns"
        }
       ]
      },
      {
       "id": "73:1463",
       "name": "Container",
       "style": {
        "width": 90.0,
        "height": 36.0,
        "left": 1086.0,
        "top": 15.5
       },
       "children": [
        {
         "id": "73:1464",
         "name": "Link - Notifications",
         "style": {
          "width": 35.0,
          "height": 35.0,
          "left": 0,
          "top": 0.5,
          "borderRadius": "17.5px 17.5px 17.5px 17.5px"
         },
         "kind": "action",
         "label": "Notifications",
         "context": "RA",
         "href": "http://localhost:3000/security/notifications/",
         "children": [
          {
           "id": "73:1465",
           "name": "SVG",
           "style": {
            "width": 21.0,
            "height": 21.0,
            "left": 7.0,
            "top": 7.0,
            "overflow": "hidden"
           },
           "children": [
            {
             "id": "73:1466",
             "name": "Vector",
             "style": {
              "width": 15.75,
              "height": 16.625,
              "left": 2.625,
              "top": 1.75
             },
             "kind": "vector",
             "paths": [
              {
               "d": "M2.625 5.25 L1.925 5.25 L2.625 5.25 Z M0.0 13.125 L-0.7 13.125 L-0.7 13.825 L0.0 13.825 L0.0 13.125 Z M15.75 13.125 L15.75 13.825 L16.45 13.825 L16.45 13.125 L15.75 13.125 Z M13.125 5.25 L13.825 5.25 C13.825 1.966 11.159 -0.7 7.875 -0.7 L7.875 0.0 L7.875 0.7 C10.386 0.7 12.425 2.739 12.425 5.25 L13.125 5.25 Z M7.875 0.0 L7.875 -0.7 C4.591 -0.7 1.925 1.966 1.925 5.25 L2.625 5.25 L3.325 5.25 C3.325 2.739 5.364 0.7 7.875 0.7 L7.875 0.0 Z M2.625 5.25 L1.925 5.25 C1.925 8.198 1.297 9.589 0.73 10.44 C0.582 10.661 0.433 10.855 0.283 11.043 C0.14 11.223 -0.022 11.419 -0.158 11.609 C-0.446 12.009 -0.7 12.481 -0.7 13.125 L0.0 13.125 L0.7 13.125 C0.7 12.894 0.775 12.71 0.978 12.427 C1.088 12.274 1.214 12.122 1.378 11.915 C1.536 11.717 1.714 11.487 1.895 11.216 C2.64 10.098 3.325 8.427 3.325 5.25 L2.625 5.25 Z M0.0 13.125 L0.0 13.825 L15.75 13.825 L15.75 13.125 L15.75 12.425 L0.0 12.425 L0.0 13.125 Z M15.75 13.125 L16.45 13.125 C16.45 12.481 16.196 12.009 15.908 11.609 C15.772 11.419 15.61 11.223 15.467 11.043 C15.317 10.855 15.168 10.661 15.02 10.44 C14.453 9.589 13.825 8.198 13.825 5.25 L13.125 5.25 L12.425 5.25 C12.425 8.427 13.11 10.098 13.855 11.216 C14.036 11.487 14.214 11.717 14.372 11.915 C14.536 12.122 14.662 12.274 14.772 12.427 C14.975 12.71 15.05 12.894 15.05 13.125 L15.75 13.125 Z M6.125 16.625 L6.125 17.325 L9.625 17.325 L9.625 16.625 L9.625 15.925 L6.125 15.925 L6.125 16.625 Z",
               "rule": "nonzero",
               "color": "rgba(227,198,215,1.0)"
              }
             ]
            }
           ]
          }
         ]
        },
        {
         "id": "73:1467",
         "name": "Link - My Profile",
         "style": {
          "width": 36.0,
          "height": 36.0,
          "left": 54.0,
          "top": 0,
          "background": "rgba(120,25,57,1.0)",
          "borderRadius": "18.0px 18.0px 18.0px 18.0px",
          "border": "1.0px solid rgba(215,160,186,0.19)"
         },
         "kind": "action",
         "label": "My Profile",
         "context": "RA",
         "children": [
          {
           "id": "73:1468",
           "name": "Text",
           "style": {
            "width": 15.1,
            "height": 20.0,
            "left": 10.45,
            "top": 8.0,
            "fontFamily": "DM Sans, Arial, sans-serif",
            "fontSize": 12.0,
            "fontWeight": 400,
            "lineHeight": "19.2px",
            "letterSpacing": 0,
            "textAlign": "center",
            "color": "rgba(255,255,255,1.0)"
           },
           "kind": "text",
           "text": "RA"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "id": "73:1469",
     "name": "Main",
     "style": {
      "width": 1236.8,
      "height": 1236.3,
      "left": 0,
      "top": 84.45
     },
     "kind": "main",
     "children": [
      {
       "id": "73:1470",
       "name": "Container",
       "style": {
        "width": 1196.8,
        "height": 1168.3,
        "left": 14.0,
        "top": 30.0
       },
       "children": [
        {
         "id": "73:1471",
         "name": "Container",
         "style": {
          "width": 1196.8,
          "height": 106.6,
          "left": 0,
          "top": 0
         },
         "children": [
          {
           "id": "73:1472",
           "name": "Container",
           "style": {
            "width": 387.76,
            "height": 106.6,
            "left": 0,
            "top": 0
           },
           "children": [
            {
             "id": "73:1473",
             "name": "Container",
             "style": {
              "width": 387.76,
              "height": 19.7,
              "left": 0,
              "top": -0.7
             },
             "children": [
              {
               "id": "73:1474",
               "name": "Text",
               "style": {
                "width": 172.58,
                "height": 19.0,
                "left": 0,
                "top": 0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 10.0,
                "fontWeight": 400,
                "lineHeight": "19.0px",
                "letterSpacing": 1.7,
                "color": "rgba(181,128,154,1.0)"
               },
               "kind": "text",
               "text": "HOOK BLOCKER WORKSPACE"
              }
             ]
            },
            {
             "id": "73:1475",
             "name": "Heading 1",
             "style": {
              "width": 387.76,
              "height": 48.0,
              "left": 0,
              "top": 25.0
             },
             "kind": "heading",
             "level": 1,
             "children": [
              {
               "id": "73:1476",
               "name": "Text",
               "style": {
                "width": 160.51,
                "height": 48.0,
                "left": 0,
                "top": 0,
                "fontFamily": "Manrope, Arial, sans-serif",
                "fontSize": 32.0,
                "fontWeight": 500,
                "lineHeight": "48.0px",
                "letterSpacing": -1.0,
                "color": "rgba(243,234,240,1.0)"
               },
               "kind": "text",
               "text": "Campaigns"
              }
             ]
            },
            {
             "id": "73:1477",
             "name": "Container",
             "style": {
              "width": 387.76,
              "height": 27.0,
              "left": 0,
              "top": 79.3
             },
             "children": [
              {
               "id": "73:1478",
               "name": "Text",
               "style": {
                "width": 387.76,
                "height": 27.0,
                "left": 0,
                "top": 0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 14.0,
                "fontWeight": 400,
                "lineHeight": "26.6px",
                "letterSpacing": 0,
                "color": "rgba(186,163,178,1.0)"
               },
               "kind": "text",
               "text": "Plan simulations, follow responses, and support safer habits."
              }
             ]
            }
           ]
          },
          {
           "id": "73:1479",
           "name": "Button",
           "style": {
            "width": 136.66,
            "height": 41.6,
            "left": 1060.14,
            "top": 32.5,
            "background": "linear-gradient(112.669deg, rgba(150,51,81,1.0) 0%, rgba(94,20,46,1.0) 100.0%)",
            "borderRadius": "22.0px 22.0px 22.0px 22.0px",
            "border": "1.0px solid rgba(207,123,155,0.4)",
            "boxShadow": "inset 0px 1.0px 0px 1.0px rgba(237,187,212,0.13)"
           },
           "kind": "action",
           "label": "Create campaign",
           "context": "HOOK BLOCKER WORKSPACE Campaigns Plan simulations, follow responses, and support safer habits. Create campaign",
           "children": [
            {
             "id": "73:1480",
             "name": "Text",
             "style": {
              "width": 103.06,
              "height": 20.0,
              "left": 16.8,
              "top": 10.8,
              "fontFamily": "DM Sans, Arial, sans-serif",
              "fontSize": 13.0,
              "fontWeight": 400,
              "lineHeight": "19.5px",
              "letterSpacing": 0,
              "textAlign": "center",
              "color": "rgba(255,255,255,1.0)"
             },
             "kind": "text",
             "text": "Create campaign"
            }
           ]
          }
         ]
        },
        {
         "id": "73:1481",
         "name": "Group - Campaign view:margin",
         "style": {
          "width": 265.6,
          "height": 102.6,
          "left": 0,
          "top": 106.6
         },
         "children": [
          {
           "id": "73:1482",
           "name": "Group - Campaign view",
           "style": {
            "width": 265.6,
            "height": 49.6,
            "left": 0,
            "top": 27.0,
            "background": "rgba(255,255,255,0.016)",
            "borderRadius": "24.0px 24.0px 24.0px 24.0px",
            "border": "1.0px solid rgba(255,255,255,0.098)"
           },
           "children": [
            {
             "id": "73:1483",
             "name": "Gradient+Border",
             "style": {
              "width": 128.0,
              "height": 40.0,
              "left": 132.8,
              "top": 4.801,
              "background": "linear-gradient(113.454deg, rgba(120,25,57,1.0) 0%, rgba(69,18,37,1.0) 100.0%)",
              "borderRadius": "19.0px 19.0px 19.0px 19.0px",
              "border": "1.0px solid rgba(187,114,154,0.267)"
             },
             "children": []
            },
            {
             "id": "73:1484",
             "name": "Button",
             "style": {
              "width": 128.0,
              "height": 40.0,
              "left": 4.8,
              "top": 4.8,
              "borderRadius": "19.0px 19.0px 19.0px 19.0px"
             },
             "kind": "action",
             "label": "Board",
             "context": "Board Analytics",
             "children": [
              {
               "id": "73:1485",
               "name": "Text",
               "style": {
                "width": 38.06,
                "height": 23.0,
                "left": 44.97,
                "top": 8.5,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 14.0,
                "fontWeight": 400,
                "lineHeight": "22.4px",
                "letterSpacing": 0,
                "textAlign": "center",
                "color": "rgba(171,134,162,1.0)"
               },
               "kind": "text",
               "text": "Board"
              }
             ]
            },
            {
             "id": "73:1486",
             "name": "Button",
             "style": {
              "width": 128.0,
              "height": 40.0,
              "left": 132.8,
              "top": 4.8,
              "borderRadius": "19.0px 19.0px 19.0px 19.0px"
             },
             "kind": "action",
             "label": "Analytics",
             "context": "Board Analytics",
             "children": [
              {
               "id": "73:1487",
               "name": "Text",
               "style": {
                "width": 59.75,
                "height": 23.0,
                "left": 34.125,
                "top": 8.5,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 14.0,
                "fontWeight": 400,
                "lineHeight": "22.4px",
                "letterSpacing": 0,
                "textAlign": "center",
                "color": "rgba(255,227,245,1.0)"
               },
               "kind": "text",
               "text": "Analytics"
              }
             ]
            }
           ]
          }
         ]
        },
        {
         "id": "73:1488",
         "name": "Container",
         "style": {
          "width": 1196.8,
          "height": 139.0,
          "left": 0,
          "top": 209.2
         },
         "children": [
          {
           "id": "73:1489",
           "name": "Section",
           "style": {
            "width": 289.45,
            "height": 139.0,
            "left": 0,
            "top": 0,
            "background": "linear-gradient(124.234deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:1490",
             "name": "Container",
             "style": {
              "width": 249.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "73:1491",
               "name": "Campaigns",
               "style": {
                "width": 249.85,
                "height": 20.0,
                "left": 0,
                "top": 0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 12.0,
                "fontWeight": 400,
                "lineHeight": "19.2px",
                "letterSpacing": 0,
                "color": "rgba(183,153,173,1.0)"
               },
               "kind": "text",
               "text": "Campaigns"
              }
             ]
            },
            {
             "id": "73:1492",
             "name": "Strong",
             "style": {
              "width": 249.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "73:1493",
               "name": "4",
               "style": {
                "width": 249.85,
                "height": 44.0,
                "left": 0,
                "top": 6.6,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 31.0,
                "fontWeight": 500,
                "lineHeight": "43.4px",
                "letterSpacing": -1.0,
                "color": "rgba(243,234,240,1.0)"
               },
               "kind": "text",
               "text": "4"
              }
             ]
            },
            {
             "id": "73:1494",
             "name": "Small",
             "style": {
              "width": 249.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "73:1495",
               "name": "Visible campaigns",
               "style": {
                "width": 249.85,
                "height": 22.0,
                "left": 0,
                "top": 0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 12.0,
                "fontWeight": 400,
                "lineHeight": "21.6px",
                "letterSpacing": 0,
                "color": "rgba(164,131,152,1.0)"
               },
               "kind": "text",
               "text": "Visible campaigns"
              }
             ]
            }
           ]
          },
          {
           "id": "73:1496",
           "name": "Section",
           "style": {
            "width": 289.45,
            "height": 139.0,
            "left": 302.45,
            "top": 0,
            "background": "linear-gradient(124.234deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:1497",
             "name": "Container",
             "style": {
              "width": 249.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "73:1498",
               "name": "Active",
               "style": {
                "width": 249.85,
                "height": 20.0,
                "left": 0,
                "top": 0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 12.0,
                "fontWeight": 400,
                "lineHeight": "19.2px",
                "letterSpacing": 0,
                "color": "rgba(183,153,173,1.0)"
               },
               "kind": "text",
               "text": "Active"
              }
             ]
            },
            {
             "id": "73:1499",
             "name": "Strong",
             "style": {
              "width": 249.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "73:1500",
               "name": "1",
               "style": {
                "width": 249.85,
                "height": 44.0,
                "left": 0,
                "top": 6.6,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 31.0,
                "fontWeight": 500,
                "lineHeight": "43.4px",
                "letterSpacing": -1.0,
                "color": "rgba(243,234,240,1.0)"
               },
               "kind": "text",
               "text": "1"
              }
             ]
            },
            {
             "id": "73:1501",
             "name": "Small",
             "style": {
              "width": 249.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "73:1502",
               "name": "Running simulations",
               "style": {
                "width": 249.85,
                "height": 22.0,
                "left": 0,
                "top": 0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 12.0,
                "fontWeight": 400,
                "lineHeight": "21.6px",
                "letterSpacing": 0,
                "color": "rgba(164,131,152,1.0)"
               },
               "kind": "text",
               "text": "Running simulations"
              }
             ]
            }
           ]
          },
          {
           "id": "73:1503",
           "name": "Section",
           "style": {
            "width": 289.45,
            "height": 139.0,
            "left": 604.9,
            "top": 0,
            "background": "linear-gradient(124.234deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:1504",
             "name": "Container",
             "style": {
              "width": 249.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "73:1505",
               "name": "Scheduled",
               "style": {
                "width": 249.85,
                "height": 20.0,
                "left": 0,
                "top": 0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 12.0,
                "fontWeight": 400,
                "lineHeight": "19.2px",
                "letterSpacing": 0,
                "color": "rgba(183,153,173,1.0)"
               },
               "kind": "text",
               "text": "Scheduled"
              }
             ]
            },
            {
             "id": "73:1506",
             "name": "Strong",
             "style": {
              "width": 249.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "73:1507",
               "name": "1",
               "style": {
                "width": 249.85,
                "height": 44.0,
                "left": 0,
                "top": 6.6,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 31.0,
                "fontWeight": 500,
                "lineHeight": "43.4px",
                "letterSpacing": -1.0,
                "color": "rgba(243,234,240,1.0)"
               },
               "kind": "text",
               "text": "1"
              }
             ]
            },
            {
             "id": "73:1508",
             "name": "Small",
             "style": {
              "width": 249.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "73:1509",
               "name": "Upcoming",
               "style": {
                "width": 249.85,
                "height": 22.0,
                "left": 0,
                "top": 0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 12.0,
                "fontWeight": 400,
                "lineHeight": "21.6px",
                "letterSpacing": 0,
                "color": "rgba(164,131,152,1.0)"
               },
               "kind": "text",
               "text": "Upcoming"
              }
             ]
            }
           ]
          },
          {
           "id": "73:1510",
           "name": "Section",
           "style": {
            "width": 289.45,
            "height": 139.0,
            "left": 907.35,
            "top": 0,
            "background": "linear-gradient(124.234deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:1511",
             "name": "Container",
             "style": {
              "width": 249.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "73:1512",
               "name": "Completed",
               "style": {
                "width": 249.85,
                "height": 20.0,
                "left": 0,
                "top": 0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 12.0,
                "fontWeight": 400,
                "lineHeight": "19.2px",
                "letterSpacing": 0,
                "color": "rgba(183,153,173,1.0)"
               },
               "kind": "text",
               "text": "Completed"
              }
             ]
            },
            {
             "id": "73:1513",
             "name": "Strong",
             "style": {
              "width": 249.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "73:1514",
               "name": "1",
               "style": {
                "width": 249.85,
                "height": 44.0,
                "left": 0,
                "top": 6.6,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 31.0,
                "fontWeight": 500,
                "lineHeight": "43.4px",
                "letterSpacing": -1.0,
                "color": "rgba(243,234,240,1.0)"
               },
               "kind": "text",
               "text": "1"
              }
             ]
            },
            {
             "id": "73:1515",
             "name": "Small",
             "style": {
              "width": 249.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "73:1516",
               "name": "Finished",
               "style": {
                "width": 249.85,
                "height": 22.0,
                "left": 0,
                "top": 0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 12.0,
                "fontWeight": 400,
                "lineHeight": "21.6px",
                "letterSpacing": 0,
                "color": "rgba(164,131,152,1.0)"
               },
               "kind": "text",
               "text": "Finished"
              }
             ]
            }
           ]
          }
         ]
        },
        {
         "id": "73:1517",
         "name": "Section",
         "style": {
          "width": 1196.8,
          "height": 338.1,
          "left": 0,
          "top": 348.2,
          "background": "linear-gradient(110.723deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
          "borderRadius": "18.0px 18.0px 18.0px 18.0px",
          "border": "1.0px solid rgba(255,255,255,0.094)",
          "backdropFilter": "blur(18.0px)",
          "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
         },
         "kind": "section",
         "children": [
          {
           "id": "73:1518",
           "name": "Container",
           "style": {
            "width": 1147.2,
            "height": 25.5,
            "left": 24.8,
            "top": 46.8
           },
           "children": [
            {
             "id": "73:1519",
             "name": "Heading 2",
             "style": {
              "width": 1147.2,
              "height": 26.0,
              "left": 0,
              "top": -0.55
             },
             "kind": "heading",
             "level": 2,
             "children": [
              {
               "id": "73:1520",
               "name": "Awareness & reporting",
               "style": {
                "width": 1147.2,
                "height": 26.0,
                "left": 0,
                "top": 0,
                "fontFamily": "Manrope, Arial, sans-serif",
                "fontSize": 17.0,
                "fontWeight": 500,
                "lineHeight": "25.5px",
                "letterSpacing": -0.3,
                "color": "rgba(243,234,240,1.0)"
               },
               "kind": "text",
               "text": "Awareness & reporting"
              }
             ]
            }
           ]
          },
          {
           "id": "73:1521",
           "name": "Img - Illustrative awareness from 62 to 86 percent",
           "style": {
            "width": 1147.2,
            "height": 220.0,
            "left": 24.8,
            "top": 93.3
           },
           "children": [
            {
             "id": "73:1522",
             "name": "Vector",
             "style": {
              "width": 537.364,
              "height": 0,
              "left": 304.918,
              "top": 56.17
             },
             "kind": "vector",
             "paths": [
              {
               "d": "M0.0 0.0 L533.617 0.0 L0.0 0.0 Z",
               "rule": "nonzero",
               "color": "rgba(0,0,0,1.0)"
              },
              {
               "d": "M0.0 0.0 L0.0 0.468 L0.941 0.468 L0.941 0.0 L0.941 -0.468 L0.0 -0.468 L0.0 0.0 Z M7.529 0.0 L7.529 0.468 L9.411 0.468 L9.411 0.0 L9.411 -0.468 L7.529 -0.468 L7.529 0.0 Z M15.999 0.0 L15.999 0.468 L17.881 0.468 L17.881 0.0 L17.881 -0.468 L15.999 -0.468 L15.999 0.0 Z M24.469 0.0 L24.469 0.468 L26.351 0.468 L26.351 0.0 L26.351 -0.468 L24.469 -0.468 L24.469 0.0 Z M32.939 0.0 L32.939 0.468 L34.822 0.468 L34.822 0.0 L34.822 -0.468 L32.939 -0.468 L32.939 0.0 Z M41.409 0.0 L41.409 0.468 L43.292 0.468 L43.292 0.0 L43.292 -0.468 L41.409 -0.468 L41.409 0.0 Z M49.88 0.0 L49.88 0.468 L51.762 0.468 L51.762 0.0 L51.762 -0.468 L49.88 -0.468 L49.88 0.0 Z M58.35 0.0 L58.35 0.468 L60.232 0.468 L60.232 0.0 L60.232 -0.468 L58.35 -0.468 L58.35 0.0 Z M66.82 0.0 L66.82 0.468 L68.702 0.468 L68.702 0.0 L68.702 -0.468 L66.82 -0.468 L66.82 0.0 Z M75.29 0.0 L75.29 0.468 L77.172 0.468 L77.172 0.0 L77.172 -0.468 L75.29 -0.468 L75.29 0.0 Z M83.76 0.0 L83.76 0.468 L85.642 0.468 L85.642 0.0 L85.642 -0.468 L83.76 -0.468 L83.76 0.0 Z M92.23 0.0 L92.23 0.468 L94.112 0.468 L94.112 0.0 L94.112 -0.468 L92.23 -0.468 L92.23 0.0 Z M100.7 0.0 L100.7 0.468 L102.582 0.468 L102.582 0.0 L102.582 -0.468 L100.7 -0.468 L100.7 0.0 Z M109.17 0.0 L109.17 0.468 L111.053 0.468 L111.053 0.0 L111.053 -0.468 L109.17 -0.468 L109.17 0.0 Z M117.64 0.0 L117.64 0.468 L119.523 0.468 L119.523 0.0 L119.523 -0.468 L117.64 -0.468 L117.64 0.0 Z M126.111 0.0 L126.111 0.468 L127.993 0.468 L127.993 0.0 L127.993 -0.468 L126.111 -0.468 L126.111 0.0 Z M134.581 0.0 L134.581 0.468 L136.463 0.468 L136.463 0.0 L136.463 -0.468 L134.581 -0.468 L134.581 0.0 Z M143.051 0.0 L143.051 0.468 L144.933 0.468 L144.933 0.0 L144.933 -0.468 L143.051 -0.468 L143.051 0.0 Z M151.521 0.0 L151.521 0.468 L153.403 0.468 L153.403 0.0 L153.403 -0.468 L151.521 -0.468 L151.521 0.0 Z M159.991 0.0 L159.991 0.468 L161.873 0.468 L161.873 0.0 L161.873 -0.468 L159.991 -0.468 L159.991 0.0 Z M168.461 0.0 L168.461 0.468 L170.343 0.468 L170.343 0.0 L170.343 -0.468 L168.461 -0.468 L168.461 0.0 Z M176.931 0.0 L176.931 0.468 L178.813 0.468 L178.813 0.0 L178.813 -0.468 L176.931 -0.468 L176.931 0.0 Z M185.401 0.0 L185.401 0.468 L187.284 0.468 L187.284 0.0 L187.284 -0.468 L185.401 -0.468 L185.401 0.0 Z M193.871 0.0 L193.871 0.468 L195.754 0.468 L195.754 0.0 L195.754 -0.468 L193.871 -0.468 L193.871 0.0 Z M202.341 0.0 L202.341 0.468 L204.224 0.468 L204.224 0.0 L204.224 -0.468 L202.341 -0.468 L202.341 0.0 Z M210.812 0.0 L210.812 0.468 L212.694 0.468 L212.694 0.0 L212.694 -0.468 L210.812 -0.468 L210.812 0.0 Z M219.282 0.0 L219.282 0.468 L221.164 0.468 L221.164 0.0 L221.164 -0.468 L219.282 -0.468 L219.282 0.0 Z M227.752 0.0 L227.752 0.468 L229.634 0.468 L229.634 0.0 L229.634 -0.468 L227.752 -0.468 L227.752 0.0 Z M236.222 0.0 L236.222 0.468 L238.104 0.468 L238.104 0.0 L238.104 -0.468 L236.222 -0.468 L236.222 0.0 Z M244.692 0.0 L244.692 0.468 L246.574 0.468 L246.574 0.0 L246.574 -0.468 L244.692 -0.468 L244.692 0.0 Z M253.162 0.0 L253.162 0.468 L255.044 0.468 L255.044 0.0 L255.044 -0.468 L253.162 -0.468 L253.162 0.0 Z M261.632 0.0 L261.632 0.468 L263.514 0.468 L263.514 0.0 L263.514 -0.468 L261.632 -0.468 L261.632 0.0 Z M270.102 0.0 L270.102 0.468 L271.985 0.468 L271.985 0.0 L271.985 -0.468 L270.102 -0.468 L270.102 0.0 Z M278.572 0.0 L278.572 0.468 L280.455 0.468 L280.455 0.0 L280.455 -0.468 L278.572 -0.468 L278.572 0.0 Z M287.043 0.0 L287.043 0.468 L288.925 0.468 L288.925 0.0 L288.925 -0.468 L287.043 -0.468 L287.043 0.0 Z M295.513 0.0 L295.513 0.468 L297.395 0.468 L297.395 0.0 L297.395 -0.468 L295.513 -0.468 L295.513 0.0 Z M303.983 0.0 L303.983 0.468 L305.865 0.468 L305.865 0.0 L305.865 -0.468 L303.983 -0.468 L303.983 0.0 Z M312.453 0.0 L312.453 0.468 L314.335 0.468 L314.335 0.0 L314.335 -0.468 L312.453 -0.468 L312.453 0.0 Z M320.923 0.0 L320.923 0.468 L322.805 0.468 L322.805 0.0 L322.805 -0.468 L320.923 -0.468 L320.923 0.0 Z M329.393 0.0 L329.393 0.468 L331.275 0.468 L331.275 0.0 L331.275 -0.468 L329.393 -0.468 L329.393 0.0 Z M337.863 0.0 L337.863 0.468 L339.745 0.468 L339.745 0.0 L339.745 -0.468 L337.863 -0.468 L337.863 0.0 Z M346.333 0.0 L346.333 0.468 L348.215 0.468 L348.215 0.0 L348.215 -0.468 L346.333 -0.468 L346.333 0.0 Z M354.803 0.0 L354.803 0.468 L356.686 0.468 L356.686 0.0 L356.686 -0.468 L354.803 -0.468 L354.803 0.0 Z M363.273 0.0 L363.273 0.468 L365.156 0.468 L365.156 0.0 L365.156 -0.468 L363.273 -0.468 L363.273 0.0 Z M371.743 0.0 L371.743 0.468 L373.626 0.468 L373.626 0.0 L373.626 -0.468 L371.743 -0.468 L371.743 0.0 Z M380.214 0.0 L380.214 0.468 L382.096 0.468 L382.096 0.0 L382.096 -0.468 L380.214 -0.468 L380.214 0.0 Z M388.684 0.0 L388.684 0.468 L390.566 0.468 L390.566 0.0 L390.566 -0.468 L388.684 -0.468 L388.684 0.0 Z M397.154 0.0 L397.154 0.468 L399.036 0.468 L399.036 0.0 L399.036 -0.468 L397.154 -0.468 L397.154 0.0 Z M405.624 0.0 L405.624 0.468 L407.506 0.468 L407.506 0.0 L407.506 -0.468 L405.624 -0.468 L405.624 0.0 Z M414.094 0.0 L414.094 0.468 L415.976 0.468 L415.976 0.0 L415.976 -0.468 L414.094 -0.468 L414.094 0.0 Z M422.564 0.0 L422.564 0.468 L424.446 0.468 L424.446 0.0 L424.446 -0.468 L422.564 -0.468 L422.564 0.0 Z M431.034 0.0 L431.034 0.468 L432.916 0.468 L432.916 0.0 L432.916 -0.468 L431.034 -0.468 L431.034 0.0 Z M439.504 0.0 L439.504 0.468 L441.386 0.468 L441.386 0.0 L441.386 -0.468 L439.504 -0.468 L439.504 0.0 Z M447.974 0.0 L447.974 0.468 L449.857 0.468 L449.857 0.0 L449.857 -0.468 L447.974 -0.468 L447.974 0.0 Z M456.444 0.0 L456.444 0.468 L458.327 0.468 L458.327 0.0 L458.327 -0.468 L456.444 -0.468 L456.444 0.0 Z M464.914 0.0 L464.914 0.468 L466.797 0.468 L466.797 0.0 L466.797 -0.468 L464.914 -0.468 L464.914 0.0 Z M473.385 0.0 L473.385 0.468 L475.267 0.468 L475.267 0.0 L475.267 -0.468 L473.385 -0.468 L473.385 0.0 Z M481.855 0.0 L481.855 0.468 L483.737 0.468 L483.737 0.0 L483.737 -0.468 L481.855 -0.468 L481.855 0.0 Z M490.325 0.0 L490.325 0.468 L492.207 0.468 L492.207 0.0 L492.207 -0.468 L490.325 -0.468 L490.325 0.0 Z M498.795 0.0 L498.795 0.468 L500.677 0.468 L500.677 0.0 L500.677 -0.468 L498.795 -0.468 L498.795 0.0 Z M507.265 0.0 L507.265 0.468 L509.147 0.468 L509.147 0.0 L509.147 -0.468 L507.265 -0.468 L507.265 0.0 Z M515.735 0.0 L515.735 0.468 L517.617 0.468 L517.617 0.0 L517.617 -0.468 L515.735 -0.468 L515.735 0.0 Z M524.205 0.0 L524.205 0.468 L526.087 0.468 L526.087 0.0 L526.087 -0.468 L524.205 -0.468 L524.205 0.0 Z M532.675 0.0 L532.675 0.468 L533.617 0.468 L533.617 0.0 L533.617 -0.468 L532.675 -0.468 L532.675 0.0 Z M533.617 0.0 L533.617 -0.468 L532.676 -0.468 L532.676 0.0 L532.676 0.468 L533.617 0.468 L533.617 0.0 Z M526.088 0.0 L526.088 -0.468 L524.206 -0.468 L524.206 0.0 L524.206 0.468 L526.088 0.468 L526.088 0.0 Z M517.618 0.0 L517.618 -0.468 L515.736 -0.468 L515.736 0.0 L515.736 0.468 L517.618 0.468 L517.618 0.0 Z M509.148 0.0 L509.148 -0.468 L507.266 -0.468 L507.266 0.0 L507.266 0.468 L509.148 0.468 L509.148 0.0 Z M500.678 0.0 L500.678 -0.468 L498.795 -0.468 L498.795 0.0 L498.795 0.468 L500.678 0.468 L500.678 0.0 Z M492.208 0.0 L492.208 -0.468 L490.325 -0.468 L490.325 0.0 L490.325 0.468 L492.208 0.468 L492.208 0.0 Z M483.737 0.0 L483.737 -0.468 L481.855 -0.468 L481.855 0.0 L481.855 0.468 L483.737 0.468 L483.737 0.0 Z M475.267 0.0 L475.267 -0.468 L473.385 -0.468 L473.385 0.0 L473.385 0.468 L475.267 0.468 L475.267 0.0 Z M466.797 0.0 L466.797 -0.468 L464.915 -0.468 L464.915 0.0 L464.915 0.468 L466.797 0.468 L466.797 0.0 Z M458.327 0.0 L458.327 -0.468 L456.445 -0.468 L456.445 0.0 L456.445 0.468 L458.327 0.468 L458.327 0.0 Z M449.857 0.0 L449.857 -0.468 L447.975 -0.468 L447.975 0.0 L447.975 0.468 L449.857 0.468 L449.857 0.0 Z M441.387 0.0 L441.387 -0.468 L439.505 -0.468 L439.505 0.0 L439.505 0.468 L441.387 0.468 L441.387 0.0 Z M432.917 0.0 L432.917 -0.468 L431.035 -0.468 L431.035 0.0 L431.035 0.468 L432.917 0.468 L432.917 0.0 Z M424.447 0.0 L424.447 -0.468 L422.564 -0.468 L422.564 0.0 L422.564 0.468 L424.447 0.468 L424.447 0.0 Z M415.977 0.0 L415.977 -0.468 L414.094 -0.468 L414.094 0.0 L414.094 0.468 L415.977 0.468 L415.977 0.0 Z M407.507 0.0 L407.507 -0.468 L405.624 -0.468 L405.624 0.0 L405.624 0.468 L407.507 0.468 L407.507 0.0 Z M399.036 0.0 L399.036 -0.468 L397.154 -0.468 L397.154 0.0 L397.154 0.468 L399.036 0.468 L399.036 0.0 Z M390.566 0.0 L390.566 -0.468 L388.684 -0.468 L388.684 0.0 L388.684 0.468 L390.566 0.468 L390.566 0.0 Z M382.096 0.0 L382.096 -0.468 L380.214 -0.468 L380.214 0.0 L380.214 0.468 L382.096 0.468 L382.096 0.0 Z M373.626 0.0 L373.626 -0.468 L371.744 -0.468 L371.744 0.0 L371.744 0.468 L373.626 0.468 L373.626 0.0 Z M365.156 0.0 L365.156 -0.468 L363.274 -0.468 L363.274 0.0 L363.274 0.468 L365.156 0.468 L365.156 0.0 Z M356.686 0.0 L356.686 -0.468 L354.804 -0.468 L354.804 0.0 L354.804 0.468 L356.686 0.468 L356.686 0.0 Z M348.216 0.0 L348.216 -0.468 L346.333 -0.468 L346.333 0.0 L346.333 0.468 L348.216 0.468 L348.216 0.0 Z M339.746 0.0 L339.746 -0.468 L337.863 -0.468 L337.863 0.0 L337.863 0.468 L339.746 0.468 L339.746 0.0 Z M331.276 0.0 L331.276 -0.468 L329.393 -0.468 L329.393 0.0 L329.393 0.468 L331.276 0.468 L331.276 0.0 Z M322.805 0.0 L322.805 -0.468 L320.923 -0.468 L320.923 0.0 L320.923 0.468 L322.805 0.468 L322.805 0.0 Z M314.335 0.0 L314.335 -0.468 L312.453 -0.468 L312.453 0.0 L312.453 0.468 L314.335 0.468 L314.335 0.0 Z M305.865 0.0 L305.865 -0.468 L303.983 -0.468 L303.983 0.0 L303.983 0.468 L305.865 0.468 L305.865 0.0 Z M297.395 0.0 L297.395 -0.468 L295.513 -0.468 L295.513 0.0 L295.513 0.468 L297.395 0.468 L297.395 0.0 Z M288.925 0.0 L288.925 -0.468 L287.043 -0.468 L287.043 0.0 L287.043 0.468 L288.925 0.468 L288.925 0.0 Z M280.455 0.0 L280.455 -0.468 L278.573 -0.468 L278.573 0.0 L278.573 0.468 L280.455 0.468 L280.455 0.0 Z M271.985 0.0 L271.985 -0.468 L270.103 -0.468 L270.103 0.0 L270.103 0.468 L271.985 0.468 L271.985 0.0 Z M263.515 0.0 L263.515 -0.468 L261.632 -0.468 L261.632 0.0 L261.632 0.468 L263.515 0.468 L263.515 0.0 Z M255.045 0.0 L255.045 -0.468 L253.162 -0.468 L253.162 0.0 L253.162 0.468 L255.045 0.468 L255.045 0.0 Z M246.574 0.0 L246.574 -0.468 L244.692 -0.468 L244.692 0.0 L244.692 0.468 L246.574 0.468 L246.574 0.0 Z M238.104 0.0 L238.104 -0.468 L236.222 -0.468 L236.222 0.0 L236.222 0.468 L238.104 0.468 L238.104 0.0 Z M229.634 0.0 L229.634 -0.468 L227.752 -0.468 L227.752 0.0 L227.752 0.468 L229.634 0.468 L229.634 0.0 Z M221.164 0.0 L221.164 -0.468 L219.282 -0.468 L219.282 0.0 L219.282 0.468 L221.164 0.468 L221.164 0.0 Z M212.694 0.0 L212.694 -0.468 L210.812 -0.468 L210.812 0.0 L210.812 0.468 L212.694 0.468 L212.694 0.0 Z M204.224 0.0 L204.224 -0.468 L202.342 -0.468 L202.342 0.0 L202.342 0.468 L204.224 0.468 L204.224 0.0 Z M195.754 0.0 L195.754 -0.468 L193.872 -0.468 L193.872 0.0 L193.872 0.468 L195.754 0.468 L195.754 0.0 Z M187.284 0.0 L187.284 -0.468 L185.402 -0.468 L185.402 0.0 L185.402 0.468 L187.284 0.468 L187.284 0.0 Z M178.814 0.0 L178.814 -0.468 L176.932 -0.468 L176.932 0.0 L176.932 0.468 L178.814 0.468 L178.814 0.0 Z M170.344 0.0 L170.344 -0.468 L168.461 -0.468 L168.461 0.0 L168.461 0.468 L170.344 0.468 L170.344 0.0 Z M161.874 0.0 L161.874 -0.468 L159.991 -0.468 L159.991 0.0 L159.991 0.468 L161.874 0.468 L161.874 0.0 Z M153.403 0.0 L153.403 -0.468 L151.521 -0.468 L151.521 0.0 L151.521 0.468 L153.403 0.468 L153.403 0.0 Z M144.933 0.0 L144.933 -0.468 L143.051 -0.468 L143.051 0.0 L143.051 0.468 L144.933 0.468 L144.933 0.0 Z M136.463 0.0 L136.463 -0.468 L134.581 -0.468 L134.581 0.0 L134.581 0.468 L136.463 0.468 L136.463 0.0 Z M127.993 0.0 L127.993 -0.468 L126.111 -0.468 L126.111 0.0 L126.111 0.468 L127.993 0.468 L127.993 0.0 Z M119.523 0.0 L119.523 -0.468 L117.641 -0.468 L117.641 0.0 L117.641 0.468 L119.523 0.468 L119.523 0.0 Z M111.053 0.0 L111.053 -0.468 L109.171 -0.468 L109.171 0.0 L109.171 0.468 L111.053 0.468 L111.053 0.0 Z M102.583 0.0 L102.583 -0.468 L100.701 -0.468 L100.701 0.0 L100.701 0.468 L102.583 0.468 L102.583 0.0 Z M94.113 0.0 L94.113 -0.468 L92.231 -0.468 L92.231 0.0 L92.231 0.468 L94.113 0.468 L94.113 0.0 Z M85.643 0.0 L85.643 -0.468 L83.76 -0.468 L83.76 0.0 L83.76 0.468 L85.643 0.468 L85.643 0.0 Z M77.173 0.0 L77.173 -0.468 L75.29 -0.468 L75.29 0.0 L75.29 0.468 L77.173 0.468 L77.173 0.0 Z M68.703 0.0 L68.703 -0.468 L66.82 -0.468 L66.82 0.0 L66.82 0.468 L68.703 0.468 L68.703 0.0 Z M60.232 0.0 L60.232 -0.468 L58.35 -0.468 L58.35 0.0 L58.35 0.468 L60.232 0.468 L60.232 0.0 Z M51.762 0.0 L51.762 -0.468 L49.88 -0.468 L49.88 0.0 L49.88 0.468 L51.762 0.468 L51.762 0.0 Z M43.292 0.0 L43.292 -0.468 L41.41 -0.468 L41.41 0.0 L41.41 0.468 L43.292 0.468 L43.292 0.0 Z M34.822 0.0 L34.822 -0.468 L32.94 -0.468 L32.94 0.0 L32.94 0.468 L34.822 0.468 L34.822 0.0 Z M26.352 0.0 L26.352 -0.468 L24.47 -0.468 L24.47 0.0 L24.47 0.468 L26.352 0.468 L26.352 0.0 Z M17.882 0.0 L17.882 -0.468 L16.0 -0.468 L16.0 0.0 L16.0 0.468 L17.882 0.468 L17.882 0.0 Z M9.412 0.0 L9.412 -0.468 L7.53 -0.468 L7.53 0.0 L7.53 0.468 L9.412 0.468 L9.412 0.0 Z M0.942 0.0 L0.942 -0.468 L0.0 -0.468 L0.0 0.0 L0.0 0.468 L0.942 0.468 L0.942 0.0 Z",
               "rule": "nonzero",
               "color": "rgba(67,43,57,1.0)"
              }
             ]
            },
            {
             "id": "73:1523",
             "name": "Vector",
             "style": {
              "width": 537.364,
              "height": 0,
              "left": 304.918,
              "top": 112.34
             },
             "kind": "vector",
             "paths": [
              {
               "d": "M0.0 0.0 L533.617 0.0 L0.0 0.0 Z",
               "rule": "nonzero",
               "color": "rgba(0,0,0,1.0)"
              },
              {
               "d": "M0.0 0.0 L0.0 0.468 L0.941 0.468 L0.941 0.0 L0.941 -0.468 L0.0 -0.468 L0.0 0.0 Z M7.529 0.0 L7.529 0.468 L9.411 0.468 L9.411 0.0 L9.411 -0.468 L7.529 -0.468 L7.529 0.0 Z M15.999 0.0 L15.999 0.468 L17.881 0.468 L17.881 0.0 L17.881 -0.468 L15.999 -0.468 L15.999 0.0 Z M24.469 0.0 L24.469 0.468 L26.351 0.468 L26.351 0.0 L26.351 -0.468 L24.469 -0.468 L24.469 0.0 Z M32.939 0.0 L32.939 0.468 L34.822 0.468 L34.822 0.0 L34.822 -0.468 L32.939 -0.468 L32.939 0.0 Z M41.409 0.0 L41.409 0.468 L43.292 0.468 L43.292 0.0 L43.292 -0.468 L41.409 -0.468 L41.409 0.0 Z M49.88 0.0 L49.88 0.468 L51.762 0.468 L51.762 0.0 L51.762 -0.468 L49.88 -0.468 L49.88 0.0 Z M58.35 0.0 L58.35 0.468 L60.232 0.468 L60.232 0.0 L60.232 -0.468 L58.35 -0.468 L58.35 0.0 Z M66.82 0.0 L66.82 0.468 L68.702 0.468 L68.702 0.0 L68.702 -0.468 L66.82 -0.468 L66.82 0.0 Z M75.29 0.0 L75.29 0.468 L77.172 0.468 L77.172 0.0 L77.172 -0.468 L75.29 -0.468 L75.29 0.0 Z M83.76 0.0 L83.76 0.468 L85.642 0.468 L85.642 0.0 L85.642 -0.468 L83.76 -0.468 L83.76 0.0 Z M92.23 0.0 L92.23 0.468 L94.112 0.468 L94.112 0.0 L94.112 -0.468 L92.23 -0.468 L92.23 0.0 Z M100.7 0.0 L100.7 0.468 L102.582 0.468 L102.582 0.0 L102.582 -0.468 L100.7 -0.468 L100.7 0.0 Z M109.17 0.0 L109.17 0.468 L111.053 0.468 L111.053 0.0 L111.053 -0.468 L109.17 -0.468 L109.17 0.0 Z M117.64 0.0 L117.64 0.468 L119.523 0.468 L119.523 0.0 L119.523 -0.468 L117.64 -0.468 L117.64 0.0 Z M126.111 0.0 L126.111 0.468 L127.993 0.468 L127.993 0.0 L127.993 -0.468 L126.111 -0.468 L126.111 0.0 Z M134.581 0.0 L134.581 0.468 L136.463 0.468 L136.463 0.0 L136.463 -0.468 L134.581 -0.468 L134.581 0.0 Z M143.051 0.0 L143.051 0.468 L144.933 0.468 L144.933 0.0 L144.933 -0.468 L143.051 -0.468 L143.051 0.0 Z M151.521 0.0 L151.521 0.468 L153.403 0.468 L153.403 0.0 L153.403 -0.468 L151.521 -0.468 L151.521 0.0 Z M159.991 0.0 L159.991 0.468 L161.873 0.468 L161.873 0.0 L161.873 -0.468 L159.991 -0.468 L159.991 0.0 Z M168.461 0.0 L168.461 0.468 L170.343 0.468 L170.343 0.0 L170.343 -0.468 L168.461 -0.468 L168.461 0.0 Z M176.931 0.0 L176.931 0.468 L178.813 0.468 L178.813 0.0 L178.813 -0.468 L176.931 -0.468 L176.931 0.0 Z M185.401 0.0 L185.401 0.468 L187.284 0.468 L187.284 0.0 L187.284 -0.468 L185.401 -0.468 L185.401 0.0 Z M193.871 0.0 L193.871 0.468 L195.754 0.468 L195.754 0.0 L195.754 -0.468 L193.871 -0.468 L193.871 0.0 Z M202.341 0.0 L202.341 0.468 L204.224 0.468 L204.224 0.0 L204.224 -0.468 L202.341 -0.468 L202.341 0.0 Z M210.812 0.0 L210.812 0.468 L212.694 0.468 L212.694 0.0 L212.694 -0.468 L210.812 -0.468 L210.812 0.0 Z M219.282 0.0 L219.282 0.468 L221.164 0.468 L221.164 0.0 L221.164 -0.468 L219.282 -0.468 L219.282 0.0 Z M227.752 0.0 L227.752 0.468 L229.634 0.468 L229.634 0.0 L229.634 -0.468 L227.752 -0.468 L227.752 0.0 Z M236.222 0.0 L236.222 0.468 L238.104 0.468 L238.104 0.0 L238.104 -0.468 L236.222 -0.468 L236.222 0.0 Z M244.692 0.0 L244.692 0.468 L246.574 0.468 L246.574 0.0 L246.574 -0.468 L244.692 -0.468 L244.692 0.0 Z M253.162 0.0 L253.162 0.468 L255.044 0.468 L255.044 0.0 L255.044 -0.468 L253.162 -0.468 L253.162 0.0 Z M261.632 0.0 L261.632 0.468 L263.514 0.468 L263.514 0.0 L263.514 -0.468 L261.632 -0.468 L261.632 0.0 Z M270.102 0.0 L270.102 0.468 L271.985 0.468 L271.985 0.0 L271.985 -0.468 L270.102 -0.468 L270.102 0.0 Z M278.572 0.0 L278.572 0.468 L280.455 0.468 L280.455 0.0 L280.455 -0.468 L278.572 -0.468 L278.572 0.0 Z M287.043 0.0 L287.043 0.468 L288.925 0.468 L288.925 0.0 L288.925 -0.468 L287.043 -0.468 L287.043 0.0 Z M295.513 0.0 L295.513 0.468 L297.395 0.468 L297.395 0.0 L297.395 -0.468 L295.513 -0.468 L295.513 0.0 Z M303.983 0.0 L303.983 0.468 L305.865 0.468 L305.865 0.0 L305.865 -0.468 L303.983 -0.468 L303.983 0.0 Z M312.453 0.0 L312.453 0.468 L314.335 0.468 L314.335 0.0 L314.335 -0.468 L312.453 -0.468 L312.453 0.0 Z M320.923 0.0 L320.923 0.468 L322.805 0.468 L322.805 0.0 L322.805 -0.468 L320.923 -0.468 L320.923 0.0 Z M329.393 0.0 L329.393 0.468 L331.275 0.468 L331.275 0.0 L331.275 -0.468 L329.393 -0.468 L329.393 0.0 Z M337.863 0.0 L337.863 0.468 L339.745 0.468 L339.745 0.0 L339.745 -0.468 L337.863 -0.468 L337.863 0.0 Z M346.333 0.0 L346.333 0.468 L348.215 0.468 L348.215 0.0 L348.215 -0.468 L346.333 -0.468 L346.333 0.0 Z M354.803 0.0 L354.803 0.468 L356.686 0.468 L356.686 0.0 L356.686 -0.468 L354.803 -0.468 L354.803 0.0 Z M363.273 0.0 L363.273 0.468 L365.156 0.468 L365.156 0.0 L365.156 -0.468 L363.273 -0.468 L363.273 0.0 Z M371.743 0.0 L371.743 0.468 L373.626 0.468 L373.626 0.0 L373.626 -0.468 L371.743 -0.468 L371.743 0.0 Z M380.214 0.0 L380.214 0.468 L382.096 0.468 L382.096 0.0 L382.096 -0.468 L380.214 -0.468 L380.214 0.0 Z M388.684 0.0 L388.684 0.468 L390.566 0.468 L390.566 0.0 L390.566 -0.468 L388.684 -0.468 L388.684 0.0 Z M397.154 0.0 L397.154 0.468 L399.036 0.468 L399.036 0.0 L399.036 -0.468 L397.154 -0.468 L397.154 0.0 Z M405.624 0.0 L405.624 0.468 L407.506 0.468 L407.506 0.0 L407.506 -0.468 L405.624 -0.468 L405.624 0.0 Z M414.094 0.0 L414.094 0.468 L415.976 0.468 L415.976 0.0 L415.976 -0.468 L414.094 -0.468 L414.094 0.0 Z M422.564 0.0 L422.564 0.468 L424.446 0.468 L424.446 0.0 L424.446 -0.468 L422.564 -0.468 L422.564 0.0 Z M431.034 0.0 L431.034 0.468 L432.916 0.468 L432.916 0.0 L432.916 -0.468 L431.034 -0.468 L431.034 0.0 Z M439.504 0.0 L439.504 0.468 L441.386 0.468 L441.386 0.0 L441.386 -0.468 L439.504 -0.468 L439.504 0.0 Z M447.974 0.0 L447.974 0.468 L449.857 0.468 L449.857 0.0 L449.857 -0.468 L447.974 -0.468 L447.974 0.0 Z M456.444 0.0 L456.444 0.468 L458.327 0.468 L458.327 0.0 L458.327 -0.468 L456.444 -0.468 L456.444 0.0 Z M464.914 0.0 L464.914 0.468 L466.797 0.468 L466.797 0.0 L466.797 -0.468 L464.914 -0.468 L464.914 0.0 Z M473.385 0.0 L473.385 0.468 L475.267 0.468 L475.267 0.0 L475.267 -0.468 L473.385 -0.468 L473.385 0.0 Z M481.855 0.0 L481.855 0.468 L483.737 0.468 L483.737 0.0 L483.737 -0.468 L481.855 -0.468 L481.855 0.0 Z M490.325 0.0 L490.325 0.468 L492.207 0.468 L492.207 0.0 L492.207 -0.468 L490.325 -0.468 L490.325 0.0 Z M498.795 0.0 L498.795 0.468 L500.677 0.468 L500.677 0.0 L500.677 -0.468 L498.795 -0.468 L498.795 0.0 Z M507.265 0.0 L507.265 0.468 L509.147 0.468 L509.147 0.0 L509.147 -0.468 L507.265 -0.468 L507.265 0.0 Z M515.735 0.0 L515.735 0.468 L517.617 0.468 L517.617 0.0 L517.617 -0.468 L515.735 -0.468 L515.735 0.0 Z M524.205 0.0 L524.205 0.468 L526.087 0.468 L526.087 0.0 L526.087 -0.468 L524.205 -0.468 L524.205 0.0 Z M532.675 0.0 L532.675 0.468 L533.617 0.468 L533.617 0.0 L533.617 -0.468 L532.675 -0.468 L532.675 0.0 Z M533.617 0.0 L533.617 -0.468 L532.676 -0.468 L532.676 0.0 L532.676 0.468 L533.617 0.468 L533.617 0.0 Z M526.088 0.0 L526.088 -0.468 L524.206 -0.468 L524.206 0.0 L524.206 0.468 L526.088 0.468 L526.088 0.0 Z M517.618 0.0 L517.618 -0.468 L515.736 -0.468 L515.736 0.0 L515.736 0.468 L517.618 0.468 L517.618 0.0 Z M509.148 0.0 L509.148 -0.468 L507.266 -0.468 L507.266 0.0 L507.266 0.468 L509.148 0.468 L509.148 0.0 Z M500.678 0.0 L500.678 -0.468 L498.795 -0.468 L498.795 0.0 L498.795 0.468 L500.678 0.468 L500.678 0.0 Z M492.208 0.0 L492.208 -0.468 L490.325 -0.468 L490.325 0.0 L490.325 0.468 L492.208 0.468 L492.208 0.0 Z M483.737 0.0 L483.737 -0.468 L481.855 -0.468 L481.855 0.0 L481.855 0.468 L483.737 0.468 L483.737 0.0 Z M475.267 0.0 L475.267 -0.468 L473.385 -0.468 L473.385 0.0 L473.385 0.468 L475.267 0.468 L475.267 0.0 Z M466.797 0.0 L466.797 -0.468 L464.915 -0.468 L464.915 0.0 L464.915 0.468 L466.797 0.468 L466.797 0.0 Z M458.327 0.0 L458.327 -0.468 L456.445 -0.468 L456.445 0.0 L456.445 0.468 L458.327 0.468 L458.327 0.0 Z M449.857 0.0 L449.857 -0.468 L447.975 -0.468 L447.975 0.0 L447.975 0.468 L449.857 0.468 L449.857 0.0 Z M441.387 0.0 L441.387 -0.468 L439.505 -0.468 L439.505 0.0 L439.505 0.468 L441.387 0.468 L441.387 0.0 Z M432.917 0.0 L432.917 -0.468 L431.035 -0.468 L431.035 0.0 L431.035 0.468 L432.917 0.468 L432.917 0.0 Z M424.447 0.0 L424.447 -0.468 L422.564 -0.468 L422.564 0.0 L422.564 0.468 L424.447 0.468 L424.447 0.0 Z M415.977 0.0 L415.977 -0.468 L414.094 -0.468 L414.094 0.0 L414.094 0.468 L415.977 0.468 L415.977 0.0 Z M407.507 0.0 L407.507 -0.468 L405.624 -0.468 L405.624 0.0 L405.624 0.468 L407.507 0.468 L407.507 0.0 Z M399.036 0.0 L399.036 -0.468 L397.154 -0.468 L397.154 0.0 L397.154 0.468 L399.036 0.468 L399.036 0.0 Z M390.566 0.0 L390.566 -0.468 L388.684 -0.468 L388.684 0.0 L388.684 0.468 L390.566 0.468 L390.566 0.0 Z M382.096 0.0 L382.096 -0.468 L380.214 -0.468 L380.214 0.0 L380.214 0.468 L382.096 0.468 L382.096 0.0 Z M373.626 0.0 L373.626 -0.468 L371.744 -0.468 L371.744 0.0 L371.744 0.468 L373.626 0.468 L373.626 0.0 Z M365.156 0.0 L365.156 -0.468 L363.274 -0.468 L363.274 0.0 L363.274 0.468 L365.156 0.468 L365.156 0.0 Z M356.686 0.0 L356.686 -0.468 L354.804 -0.468 L354.804 0.0 L354.804 0.468 L356.686 0.468 L356.686 0.0 Z M348.216 0.0 L348.216 -0.468 L346.333 -0.468 L346.333 0.0 L346.333 0.468 L348.216 0.468 L348.216 0.0 Z M339.746 0.0 L339.746 -0.468 L337.863 -0.468 L337.863 0.0 L337.863 0.468 L339.746 0.468 L339.746 0.0 Z M331.276 0.0 L331.276 -0.468 L329.393 -0.468 L329.393 0.0 L329.393 0.468 L331.276 0.468 L331.276 0.0 Z M322.805 0.0 L322.805 -0.468 L320.923 -0.468 L320.923 0.0 L320.923 0.468 L322.805 0.468 L322.805 0.0 Z M314.335 0.0 L314.335 -0.468 L312.453 -0.468 L312.453 0.0 L312.453 0.468 L314.335 0.468 L314.335 0.0 Z M305.865 0.0 L305.865 -0.468 L303.983 -0.468 L303.983 0.0 L303.983 0.468 L305.865 0.468 L305.865 0.0 Z M297.395 0.0 L297.395 -0.468 L295.513 -0.468 L295.513 0.0 L295.513 0.468 L297.395 0.468 L297.395 0.0 Z M288.925 0.0 L288.925 -0.468 L287.043 -0.468 L287.043 0.0 L287.043 0.468 L288.925 0.468 L288.925 0.0 Z M280.455 0.0 L280.455 -0.468 L278.573 -0.468 L278.573 0.0 L278.573 0.468 L280.455 0.468 L280.455 0.0 Z M271.985 0.0 L271.985 -0.468 L270.103 -0.468 L270.103 0.0 L270.103 0.468 L271.985 0.468 L271.985 0.0 Z M263.515 0.0 L263.515 -0.468 L261.632 -0.468 L261.632 0.0 L261.632 0.468 L263.515 0.468 L263.515 0.0 Z M255.045 0.0 L255.045 -0.468 L253.162 -0.468 L253.162 0.0 L253.162 0.468 L255.045 0.468 L255.045 0.0 Z M246.574 0.0 L246.574 -0.468 L244.692 -0.468 L244.692 0.0 L244.692 0.468 L246.574 0.468 L246.574 0.0 Z M238.104 0.0 L238.104 -0.468 L236.222 -0.468 L236.222 0.0 L236.222 0.468 L238.104 0.468 L238.104 0.0 Z M229.634 0.0 L229.634 -0.468 L227.752 -0.468 L227.752 0.0 L227.752 0.468 L229.634 0.468 L229.634 0.0 Z M221.164 0.0 L221.164 -0.468 L219.282 -0.468 L219.282 0.0 L219.282 0.468 L221.164 0.468 L221.164 0.0 Z M212.694 0.0 L212.694 -0.468 L210.812 -0.468 L210.812 0.0 L210.812 0.468 L212.694 0.468 L212.694 0.0 Z M204.224 0.0 L204.224 -0.468 L202.342 -0.468 L202.342 0.0 L202.342 0.468 L204.224 0.468 L204.224 0.0 Z M195.754 0.0 L195.754 -0.468 L193.872 -0.468 L193.872 0.0 L193.872 0.468 L195.754 0.468 L195.754 0.0 Z M187.284 0.0 L187.284 -0.468 L185.402 -0.468 L185.402 0.0 L185.402 0.468 L187.284 0.468 L187.284 0.0 Z M178.814 0.0 L178.814 -0.468 L176.932 -0.468 L176.932 0.0 L176.932 0.468 L178.814 0.468 L178.814 0.0 Z M170.344 0.0 L170.344 -0.468 L168.461 -0.468 L168.461 0.0 L168.461 0.468 L170.344 0.468 L170.344 0.0 Z M161.874 0.0 L161.874 -0.468 L159.991 -0.468 L159.991 0.0 L159.991 0.468 L161.874 0.468 L161.874 0.0 Z M153.403 0.0 L153.403 -0.468 L151.521 -0.468 L151.521 0.0 L151.521 0.468 L153.403 0.468 L153.403 0.0 Z M144.933 0.0 L144.933 -0.468 L143.051 -0.468 L143.051 0.0 L143.051 0.468 L144.933 0.468 L144.933 0.0 Z M136.463 0.0 L136.463 -0.468 L134.581 -0.468 L134.581 0.0 L134.581 0.468 L136.463 0.468 L136.463 0.0 Z M127.993 0.0 L127.993 -0.468 L126.111 -0.468 L126.111 0.0 L126.111 0.468 L127.993 0.468 L127.993 0.0 Z M119.523 0.0 L119.523 -0.468 L117.641 -0.468 L117.641 0.0 L117.641 0.468 L119.523 0.468 L119.523 0.0 Z M111.053 0.0 L111.053 -0.468 L109.171 -0.468 L109.171 0.0 L109.171 0.468 L111.053 0.468 L111.053 0.0 Z M102.583 0.0 L102.583 -0.468 L100.701 -0.468 L100.701 0.0 L100.701 0.468 L102.583 0.468 L102.583 0.0 Z M94.113 0.0 L94.113 -0.468 L92.231 -0.468 L92.231 0.0 L92.231 0.468 L94.113 0.468 L94.113 0.0 Z M85.643 0.0 L85.643 -0.468 L83.76 -0.468 L83.76 0.0 L83.76 0.468 L85.643 0.468 L85.643 0.0 Z M77.173 0.0 L77.173 -0.468 L75.29 -0.468 L75.29 0.0 L75.29 0.468 L77.173 0.468 L77.173 0.0 Z M68.703 0.0 L68.703 -0.468 L66.82 -0.468 L66.82 0.0 L66.82 0.468 L68.703 0.468 L68.703 0.0 Z M60.232 0.0 L60.232 -0.468 L58.35 -0.468 L58.35 0.0 L58.35 0.468 L60.232 0.468 L60.232 0.0 Z M51.762 0.0 L51.762 -0.468 L49.88 -0.468 L49.88 0.0 L49.88 0.468 L51.762 0.468 L51.762 0.0 Z M43.292 0.0 L43.292 -0.468 L41.41 -0.468 L41.41 0.0 L41.41 0.468 L43.292 0.468 L43.292 0.0 Z M34.822 0.0 L34.822 -0.468 L32.94 -0.468 L32.94 0.0 L32.94 0.468 L34.822 0.468 L34.822 0.0 Z M26.352 0.0 L26.352 -0.468 L24.47 -0.468 L24.47 0.0 L24.47 0.468 L26.352 0.468 L26.352 0.0 Z M17.882 0.0 L17.882 -0.468 L16.0 -0.468 L16.0 0.0 L16.0 0.468 L17.882 0.468 L17.882 0.0 Z M9.412 0.0 L9.412 -0.468 L7.53 -0.468 L7.53 0.0 L7.53 0.468 L9.412 0.468 L9.412 0.0 Z M0.942 0.0 L0.942 -0.468 L0.0 -0.468 L0.0 0.0 L0.0 0.468 L0.942 0.468 L0.942 0.0 Z",
               "rule": "nonzero",
               "color": "rgba(67,43,57,1.0)"
              }
             ]
            },
            {
             "id": "73:1524",
             "name": "Vector",
             "style": {
              "width": 537.364,
              "height": 0,
              "left": 304.918,
              "top": 168.511
             },
             "kind": "vector",
             "paths": [
              {
               "d": "M0.0 0.0 L533.617 0.0 L0.0 0.0 Z",
               "rule": "nonzero",
               "color": "rgba(0,0,0,1.0)"
              },
              {
               "d": "M0.0 0.0 L0.0 0.468 L0.941 0.468 L0.941 0.0 L0.941 -0.468 L0.0 -0.468 L0.0 0.0 Z M7.529 0.0 L7.529 0.468 L9.411 0.468 L9.411 0.0 L9.411 -0.468 L7.529 -0.468 L7.529 0.0 Z M15.999 0.0 L15.999 0.468 L17.881 0.468 L17.881 0.0 L17.881 -0.468 L15.999 -0.468 L15.999 0.0 Z M24.469 0.0 L24.469 0.468 L26.351 0.468 L26.351 0.0 L26.351 -0.468 L24.469 -0.468 L24.469 0.0 Z M32.939 0.0 L32.939 0.468 L34.822 0.468 L34.822 0.0 L34.822 -0.468 L32.939 -0.468 L32.939 0.0 Z M41.409 0.0 L41.409 0.468 L43.292 0.468 L43.292 0.0 L43.292 -0.468 L41.409 -0.468 L41.409 0.0 Z M49.88 0.0 L49.88 0.468 L51.762 0.468 L51.762 0.0 L51.762 -0.468 L49.88 -0.468 L49.88 0.0 Z M58.35 0.0 L58.35 0.468 L60.232 0.468 L60.232 0.0 L60.232 -0.468 L58.35 -0.468 L58.35 0.0 Z M66.82 0.0 L66.82 0.468 L68.702 0.468 L68.702 0.0 L68.702 -0.468 L66.82 -0.468 L66.82 0.0 Z M75.29 0.0 L75.29 0.468 L77.172 0.468 L77.172 0.0 L77.172 -0.468 L75.29 -0.468 L75.29 0.0 Z M83.76 0.0 L83.76 0.468 L85.642 0.468 L85.642 0.0 L85.642 -0.468 L83.76 -0.468 L83.76 0.0 Z M92.23 0.0 L92.23 0.468 L94.112 0.468 L94.112 0.0 L94.112 -0.468 L92.23 -0.468 L92.23 0.0 Z M100.7 0.0 L100.7 0.468 L102.582 0.468 L102.582 0.0 L102.582 -0.468 L100.7 -0.468 L100.7 0.0 Z M109.17 0.0 L109.17 0.468 L111.053 0.468 L111.053 0.0 L111.053 -0.468 L109.17 -0.468 L109.17 0.0 Z M117.64 0.0 L117.64 0.468 L119.523 0.468 L119.523 0.0 L119.523 -0.468 L117.64 -0.468 L117.64 0.0 Z M126.111 0.0 L126.111 0.468 L127.993 0.468 L127.993 0.0 L127.993 -0.468 L126.111 -0.468 L126.111 0.0 Z M134.581 0.0 L134.581 0.468 L136.463 0.468 L136.463 0.0 L136.463 -0.468 L134.581 -0.468 L134.581 0.0 Z M143.051 0.0 L143.051 0.468 L144.933 0.468 L144.933 0.0 L144.933 -0.468 L143.051 -0.468 L143.051 0.0 Z M151.521 0.0 L151.521 0.468 L153.403 0.468 L153.403 0.0 L153.403 -0.468 L151.521 -0.468 L151.521 0.0 Z M159.991 0.0 L159.991 0.468 L161.873 0.468 L161.873 0.0 L161.873 -0.468 L159.991 -0.468 L159.991 0.0 Z M168.461 0.0 L168.461 0.468 L170.343 0.468 L170.343 0.0 L170.343 -0.468 L168.461 -0.468 L168.461 0.0 Z M176.931 0.0 L176.931 0.468 L178.813 0.468 L178.813 0.0 L178.813 -0.468 L176.931 -0.468 L176.931 0.0 Z M185.401 0.0 L185.401 0.468 L187.284 0.468 L187.284 0.0 L187.284 -0.468 L185.401 -0.468 L185.401 0.0 Z M193.871 0.0 L193.871 0.468 L195.754 0.468 L195.754 0.0 L195.754 -0.468 L193.871 -0.468 L193.871 0.0 Z M202.341 0.0 L202.341 0.468 L204.224 0.468 L204.224 0.0 L204.224 -0.468 L202.341 -0.468 L202.341 0.0 Z M210.812 0.0 L210.812 0.468 L212.694 0.468 L212.694 0.0 L212.694 -0.468 L210.812 -0.468 L210.812 0.0 Z M219.282 0.0 L219.282 0.468 L221.164 0.468 L221.164 0.0 L221.164 -0.468 L219.282 -0.468 L219.282 0.0 Z M227.752 0.0 L227.752 0.468 L229.634 0.468 L229.634 0.0 L229.634 -0.468 L227.752 -0.468 L227.752 0.0 Z M236.222 0.0 L236.222 0.468 L238.104 0.468 L238.104 0.0 L238.104 -0.468 L236.222 -0.468 L236.222 0.0 Z M244.692 0.0 L244.692 0.468 L246.574 0.468 L246.574 0.0 L246.574 -0.468 L244.692 -0.468 L244.692 0.0 Z M253.162 0.0 L253.162 0.468 L255.044 0.468 L255.044 0.0 L255.044 -0.468 L253.162 -0.468 L253.162 0.0 Z M261.632 0.0 L261.632 0.468 L263.514 0.468 L263.514 0.0 L263.514 -0.468 L261.632 -0.468 L261.632 0.0 Z M270.102 0.0 L270.102 0.468 L271.985 0.468 L271.985 0.0 L271.985 -0.468 L270.102 -0.468 L270.102 0.0 Z M278.572 0.0 L278.572 0.468 L280.455 0.468 L280.455 0.0 L280.455 -0.468 L278.572 -0.468 L278.572 0.0 Z M287.043 0.0 L287.043 0.468 L288.925 0.468 L288.925 0.0 L288.925 -0.468 L287.043 -0.468 L287.043 0.0 Z M295.513 0.0 L295.513 0.468 L297.395 0.468 L297.395 0.0 L297.395 -0.468 L295.513 -0.468 L295.513 0.0 Z M303.983 0.0 L303.983 0.468 L305.865 0.468 L305.865 0.0 L305.865 -0.468 L303.983 -0.468 L303.983 0.0 Z M312.453 0.0 L312.453 0.468 L314.335 0.468 L314.335 0.0 L314.335 -0.468 L312.453 -0.468 L312.453 0.0 Z M320.923 0.0 L320.923 0.468 L322.805 0.468 L322.805 0.0 L322.805 -0.468 L320.923 -0.468 L320.923 0.0 Z M329.393 0.0 L329.393 0.468 L331.275 0.468 L331.275 0.0 L331.275 -0.468 L329.393 -0.468 L329.393 0.0 Z M337.863 0.0 L337.863 0.468 L339.745 0.468 L339.745 0.0 L339.745 -0.468 L337.863 -0.468 L337.863 0.0 Z M346.333 0.0 L346.333 0.468 L348.215 0.468 L348.215 0.0 L348.215 -0.468 L346.333 -0.468 L346.333 0.0 Z M354.803 0.0 L354.803 0.468 L356.686 0.468 L356.686 0.0 L356.686 -0.468 L354.803 -0.468 L354.803 0.0 Z M363.273 0.0 L363.273 0.468 L365.156 0.468 L365.156 0.0 L365.156 -0.468 L363.273 -0.468 L363.273 0.0 Z M371.743 0.0 L371.743 0.468 L373.626 0.468 L373.626 0.0 L373.626 -0.468 L371.743 -0.468 L371.743 0.0 Z M380.214 0.0 L380.214 0.468 L382.096 0.468 L382.096 0.0 L382.096 -0.468 L380.214 -0.468 L380.214 0.0 Z M388.684 0.0 L388.684 0.468 L390.566 0.468 L390.566 0.0 L390.566 -0.468 L388.684 -0.468 L388.684 0.0 Z M397.154 0.0 L397.154 0.468 L399.036 0.468 L399.036 0.0 L399.036 -0.468 L397.154 -0.468 L397.154 0.0 Z M405.624 0.0 L405.624 0.468 L407.506 0.468 L407.506 0.0 L407.506 -0.468 L405.624 -0.468 L405.624 0.0 Z M414.094 0.0 L414.094 0.468 L415.976 0.468 L415.976 0.0 L415.976 -0.468 L414.094 -0.468 L414.094 0.0 Z M422.564 0.0 L422.564 0.468 L424.446 0.468 L424.446 0.0 L424.446 -0.468 L422.564 -0.468 L422.564 0.0 Z M431.034 0.0 L431.034 0.468 L432.916 0.468 L432.916 0.0 L432.916 -0.468 L431.034 -0.468 L431.034 0.0 Z M439.504 0.0 L439.504 0.468 L441.386 0.468 L441.386 0.0 L441.386 -0.468 L439.504 -0.468 L439.504 0.0 Z M447.974 0.0 L447.974 0.468 L449.857 0.468 L449.857 0.0 L449.857 -0.468 L447.974 -0.468 L447.974 0.0 Z M456.444 0.0 L456.444 0.468 L458.327 0.468 L458.327 0.0 L458.327 -0.468 L456.444 -0.468 L456.444 0.0 Z M464.914 0.0 L464.914 0.468 L466.797 0.468 L466.797 0.0 L466.797 -0.468 L464.914 -0.468 L464.914 0.0 Z M473.385 0.0 L473.385 0.468 L475.267 0.468 L475.267 0.0 L475.267 -0.468 L473.385 -0.468 L473.385 0.0 Z M481.855 0.0 L481.855 0.468 L483.737 0.468 L483.737 0.0 L483.737 -0.468 L481.855 -0.468 L481.855 0.0 Z M490.325 0.0 L490.325 0.468 L492.207 0.468 L492.207 0.0 L492.207 -0.468 L490.325 -0.468 L490.325 0.0 Z M498.795 0.0 L498.795 0.468 L500.677 0.468 L500.677 0.0 L500.677 -0.468 L498.795 -0.468 L498.795 0.0 Z M507.265 0.0 L507.265 0.468 L509.147 0.468 L509.147 0.0 L509.147 -0.468 L507.265 -0.468 L507.265 0.0 Z M515.735 0.0 L515.735 0.468 L517.617 0.468 L517.617 0.0 L517.617 -0.468 L515.735 -0.468 L515.735 0.0 Z M524.205 0.0 L524.205 0.468 L526.087 0.468 L526.087 0.0 L526.087 -0.468 L524.205 -0.468 L524.205 0.0 Z M532.675 0.0 L532.675 0.468 L533.617 0.468 L533.617 0.0 L533.617 -0.468 L532.675 -0.468 L532.675 0.0 Z M533.617 0.0 L533.617 -0.468 L532.676 -0.468 L532.676 0.0 L532.676 0.468 L533.617 0.468 L533.617 0.0 Z M526.088 0.0 L526.088 -0.468 L524.206 -0.468 L524.206 0.0 L524.206 0.468 L526.088 0.468 L526.088 0.0 Z M517.618 0.0 L517.618 -0.468 L515.736 -0.468 L515.736 0.0 L515.736 0.468 L517.618 0.468 L517.618 0.0 Z M509.148 0.0 L509.148 -0.468 L507.266 -0.468 L507.266 0.0 L507.266 0.468 L509.148 0.468 L509.148 0.0 Z M500.678 0.0 L500.678 -0.468 L498.795 -0.468 L498.795 0.0 L498.795 0.468 L500.678 0.468 L500.678 0.0 Z M492.208 0.0 L492.208 -0.468 L490.325 -0.468 L490.325 0.0 L490.325 0.468 L492.208 0.468 L492.208 0.0 Z M483.737 0.0 L483.737 -0.468 L481.855 -0.468 L481.855 0.0 L481.855 0.468 L483.737 0.468 L483.737 0.0 Z M475.267 0.0 L475.267 -0.468 L473.385 -0.468 L473.385 0.0 L473.385 0.468 L475.267 0.468 L475.267 0.0 Z M466.797 0.0 L466.797 -0.468 L464.915 -0.468 L464.915 0.0 L464.915 0.468 L466.797 0.468 L466.797 0.0 Z M458.327 0.0 L458.327 -0.468 L456.445 -0.468 L456.445 0.0 L456.445 0.468 L458.327 0.468 L458.327 0.0 Z M449.857 0.0 L449.857 -0.468 L447.975 -0.468 L447.975 0.0 L447.975 0.468 L449.857 0.468 L449.857 0.0 Z M441.387 0.0 L441.387 -0.468 L439.505 -0.468 L439.505 0.0 L439.505 0.468 L441.387 0.468 L441.387 0.0 Z M432.917 0.0 L432.917 -0.468 L431.035 -0.468 L431.035 0.0 L431.035 0.468 L432.917 0.468 L432.917 0.0 Z M424.447 0.0 L424.447 -0.468 L422.564 -0.468 L422.564 0.0 L422.564 0.468 L424.447 0.468 L424.447 0.0 Z M415.977 0.0 L415.977 -0.468 L414.094 -0.468 L414.094 0.0 L414.094 0.468 L415.977 0.468 L415.977 0.0 Z M407.507 0.0 L407.507 -0.468 L405.624 -0.468 L405.624 0.0 L405.624 0.468 L407.507 0.468 L407.507 0.0 Z M399.036 0.0 L399.036 -0.468 L397.154 -0.468 L397.154 0.0 L397.154 0.468 L399.036 0.468 L399.036 0.0 Z M390.566 0.0 L390.566 -0.468 L388.684 -0.468 L388.684 0.0 L388.684 0.468 L390.566 0.468 L390.566 0.0 Z M382.096 0.0 L382.096 -0.468 L380.214 -0.468 L380.214 0.0 L380.214 0.468 L382.096 0.468 L382.096 0.0 Z M373.626 0.0 L373.626 -0.468 L371.744 -0.468 L371.744 0.0 L371.744 0.468 L373.626 0.468 L373.626 0.0 Z M365.156 0.0 L365.156 -0.468 L363.274 -0.468 L363.274 0.0 L363.274 0.468 L365.156 0.468 L365.156 0.0 Z M356.686 0.0 L356.686 -0.468 L354.804 -0.468 L354.804 0.0 L354.804 0.468 L356.686 0.468 L356.686 0.0 Z M348.216 0.0 L348.216 -0.468 L346.333 -0.468 L346.333 0.0 L346.333 0.468 L348.216 0.468 L348.216 0.0 Z M339.746 0.0 L339.746 -0.468 L337.863 -0.468 L337.863 0.0 L337.863 0.468 L339.746 0.468 L339.746 0.0 Z M331.276 0.0 L331.276 -0.468 L329.393 -0.468 L329.393 0.0 L329.393 0.468 L331.276 0.468 L331.276 0.0 Z M322.805 0.0 L322.805 -0.468 L320.923 -0.468 L320.923 0.0 L320.923 0.468 L322.805 0.468 L322.805 0.0 Z M314.335 0.0 L314.335 -0.468 L312.453 -0.468 L312.453 0.0 L312.453 0.468 L314.335 0.468 L314.335 0.0 Z M305.865 0.0 L305.865 -0.468 L303.983 -0.468 L303.983 0.0 L303.983 0.468 L305.865 0.468 L305.865 0.0 Z M297.395 0.0 L297.395 -0.468 L295.513 -0.468 L295.513 0.0 L295.513 0.468 L297.395 0.468 L297.395 0.0 Z M288.925 0.0 L288.925 -0.468 L287.043 -0.468 L287.043 0.0 L287.043 0.468 L288.925 0.468 L288.925 0.0 Z M280.455 0.0 L280.455 -0.468 L278.573 -0.468 L278.573 0.0 L278.573 0.468 L280.455 0.468 L280.455 0.0 Z M271.985 0.0 L271.985 -0.468 L270.103 -0.468 L270.103 0.0 L270.103 0.468 L271.985 0.468 L271.985 0.0 Z M263.515 0.0 L263.515 -0.468 L261.632 -0.468 L261.632 0.0 L261.632 0.468 L263.515 0.468 L263.515 0.0 Z M255.045 0.0 L255.045 -0.468 L253.162 -0.468 L253.162 0.0 L253.162 0.468 L255.045 0.468 L255.045 0.0 Z M246.574 0.0 L246.574 -0.468 L244.692 -0.468 L244.692 0.0 L244.692 0.468 L246.574 0.468 L246.574 0.0 Z M238.104 0.0 L238.104 -0.468 L236.222 -0.468 L236.222 0.0 L236.222 0.468 L238.104 0.468 L238.104 0.0 Z M229.634 0.0 L229.634 -0.468 L227.752 -0.468 L227.752 0.0 L227.752 0.468 L229.634 0.468 L229.634 0.0 Z M221.164 0.0 L221.164 -0.468 L219.282 -0.468 L219.282 0.0 L219.282 0.468 L221.164 0.468 L221.164 0.0 Z M212.694 0.0 L212.694 -0.468 L210.812 -0.468 L210.812 0.0 L210.812 0.468 L212.694 0.468 L212.694 0.0 Z M204.224 0.0 L204.224 -0.468 L202.342 -0.468 L202.342 0.0 L202.342 0.468 L204.224 0.468 L204.224 0.0 Z M195.754 0.0 L195.754 -0.468 L193.872 -0.468 L193.872 0.0 L193.872 0.468 L195.754 0.468 L195.754 0.0 Z M187.284 0.0 L187.284 -0.468 L185.402 -0.468 L185.402 0.0 L185.402 0.468 L187.284 0.468 L187.284 0.0 Z M178.814 0.0 L178.814 -0.468 L176.932 -0.468 L176.932 0.0 L176.932 0.468 L178.814 0.468 L178.814 0.0 Z M170.344 0.0 L170.344 -0.468 L168.461 -0.468 L168.461 0.0 L168.461 0.468 L170.344 0.468 L170.344 0.0 Z M161.874 0.0 L161.874 -0.468 L159.991 -0.468 L159.991 0.0 L159.991 0.468 L161.874 0.468 L161.874 0.0 Z M153.403 0.0 L153.403 -0.468 L151.521 -0.468 L151.521 0.0 L151.521 0.468 L153.403 0.468 L153.403 0.0 Z M144.933 0.0 L144.933 -0.468 L143.051 -0.468 L143.051 0.0 L143.051 0.468 L144.933 0.468 L144.933 0.0 Z M136.463 0.0 L136.463 -0.468 L134.581 -0.468 L134.581 0.0 L134.581 0.468 L136.463 0.468 L136.463 0.0 Z M127.993 0.0 L127.993 -0.468 L126.111 -0.468 L126.111 0.0 L126.111 0.468 L127.993 0.468 L127.993 0.0 Z M119.523 0.0 L119.523 -0.468 L117.641 -0.468 L117.641 0.0 L117.641 0.468 L119.523 0.468 L119.523 0.0 Z M111.053 0.0 L111.053 -0.468 L109.171 -0.468 L109.171 0.0 L109.171 0.468 L111.053 0.468 L111.053 0.0 Z M102.583 0.0 L102.583 -0.468 L100.701 -0.468 L100.701 0.0 L100.701 0.468 L102.583 0.468 L102.583 0.0 Z M94.113 0.0 L94.113 -0.468 L92.231 -0.468 L92.231 0.0 L92.231 0.468 L94.113 0.468 L94.113 0.0 Z M85.643 0.0 L85.643 -0.468 L83.76 -0.468 L83.76 0.0 L83.76 0.468 L85.643 0.468 L85.643 0.0 Z M77.173 0.0 L77.173 -0.468 L75.29 -0.468 L75.29 0.0 L75.29 0.468 L77.173 0.468 L77.173 0.0 Z M68.703 0.0 L68.703 -0.468 L66.82 -0.468 L66.82 0.0 L66.82 0.468 L68.703 0.468 L68.703 0.0 Z M60.232 0.0 L60.232 -0.468 L58.35 -0.468 L58.35 0.0 L58.35 0.468 L60.232 0.468 L60.232 0.0 Z M51.762 0.0 L51.762 -0.468 L49.88 -0.468 L49.88 0.0 L49.88 0.468 L51.762 0.468 L51.762 0.0 Z M43.292 0.0 L43.292 -0.468 L41.41 -0.468 L41.41 0.0 L41.41 0.468 L43.292 0.468 L43.292 0.0 Z M34.822 0.0 L34.822 -0.468 L32.94 -0.468 L32.94 0.0 L32.94 0.468 L34.822 0.468 L34.822 0.0 Z M26.352 0.0 L26.352 -0.468 L24.47 -0.468 L24.47 0.0 L24.47 0.468 L26.352 0.468 L26.352 0.0 Z M17.882 0.0 L17.882 -0.468 L16.0 -0.468 L16.0 0.0 L16.0 0.468 L17.882 0.468 L17.882 0.0 Z M9.412 0.0 L9.412 -0.468 L7.53 -0.468 L7.53 0.0 L7.53 0.468 L9.412 0.468 L9.412 0.0 Z M0.942 0.0 L0.942 -0.468 L0.0 -0.468 L0.0 0.0 L0.0 0.468 L0.942 0.468 L0.942 0.0 Z",
               "rule": "nonzero",
               "color": "rgba(67,43,57,1.0)"
              }
             ]
            },
            {
             "id": "73:1525",
             "name": "Group",
             "style": {
              "width": 53.736,
              "height": 148.311,
              "left": 317.173,
              "top": 63.52,
              "overflow": "hidden"
             },
             "children": [
              {
               "id": "73:1526",
               "name": "Vector",
               "style": {
                "width": 53.736,
                "height": 98.672,
                "left": 0.0,
                "top": 20.361
               },
               "kind": "vector",
               "paths": [
                {
                 "d": "M15.915 0.0 L37.447 0.0 C46.236 0.0 53.362 7.125 53.362 15.915 L53.362 82.757 C53.362 91.547 46.236 98.672 37.447 98.672 L15.915 98.672 C7.125 98.672 0.0 91.547 0.0 82.757 L0.0 15.915 C0.0 7.125 7.125 0.0 15.915 0.0 Z",
                 "rule": "nonzero",
                 "color": "currentColor"
                },
                {
                 "d": "M0.0 82.757 L-0.468 82.757 L0.0 82.757 Z M15.915 0.0 L15.915 0.468 L37.447 0.468 L37.447 0.0 L37.447 -0.468 L15.915 -0.468 L15.915 0.0 Z M37.447 0.0 L37.447 0.468 C45.978 0.468 52.894 7.384 52.894 15.915 L53.362 15.915 L53.83 15.915 C53.83 6.867 46.495 -0.468 37.447 -0.468 L37.447 0.0 Z M53.362 15.915 L52.894 15.915 L52.894 82.757 L53.362 82.757 L53.83 82.757 L53.83 15.915 L53.362 15.915 Z M53.362 82.757 L52.894 82.757 C52.894 91.288 45.978 98.204 37.447 98.204 L37.447 98.672 L37.447 99.14 C46.495 99.14 53.83 91.806 53.83 82.757 L53.362 82.757 Z M37.447 98.672 L37.447 98.204 L15.915 98.204 L15.915 98.672 L15.915 99.14 L37.447 99.14 L37.447 98.672 Z M15.915 98.672 L15.915 98.204 C7.384 98.204 0.468 91.288 0.468 82.757 L0.0 82.757 L-0.468 82.757 C-0.468 91.806 6.867 99.14 15.915 99.14 L15.915 98.672 Z M0.0 82.757 L0.468 82.757 L0.468 15.915 L0.0 15.915 L-0.468 15.915 L-0.468 82.757 L0.0 82.757 Z M0.0 15.915 L0.468 15.915 C0.468 7.384 7.384 0.468 15.915 0.468 L15.915 0.0 L15.915 -0.468 C6.867 -0.468 -0.468 6.867 -0.468 15.915 L0.0 15.915 Z",
                 "rule": "nonzero",
                 "color": "rgba(58,48,58,1.0)"
                }
               ]
              },
              {
               "id": "73:1527",
               "name": "Text",
               "style": {
                "width": 22.064,
                "height": 15.0,
                "left": 12.969,
                "top": -0.0
               },
               "children": [
                {
                 "id": "73:1528",
                 "name": "Text",
                 "style": {
                  "width": 22.064,
                  "height": 15.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 11.234,
                  "fontWeight": 400,
                  "lineHeight": 1.0,
                  "letterSpacing": 0,
                  "color": "rgba(179,145,169,1.0)"
                 },
                 "kind": "text",
                 "text": "62%"
                }
               ]
              },
              {
               "id": "73:1529",
               "name": "Text",
               "style": {
                "width": 18.514,
                "height": 15.0,
                "left": 14.744,
                "top": 133.31
               },
               "children": [
                {
                 "id": "73:1530",
                 "name": "Text",
                 "style": {
                  "width": 18.514,
                  "height": 15.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 11.234,
                  "fontWeight": 400,
                  "lineHeight": 1.0,
                  "letterSpacing": 0,
                  "color": "rgba(179,145,169,1.0)"
                 },
                 "kind": "text",
                 "text": "Jun"
                }
               ]
              }
             ]
            },
            {
             "id": "73:1531",
             "name": "Group",
             "style": {
              "width": 53.736,
              "height": 157.86,
              "left": 405.792,
              "top": 53.97,
              "overflow": "hidden"
             },
             "children": [
              {
               "id": "73:1532",
               "name": "Vector",
               "style": {
                "width": 53.736,
                "height": 108.221,
                "left": -0.0,
                "top": 20.362
               },
               "kind": "vector",
               "paths": [
                {
                 "d": "M15.915 0.0 L37.447 0.0 C46.236 0.0 53.362 7.125 53.362 15.915 L53.362 92.306 C53.362 101.096 46.236 108.221 37.447 108.221 L15.915 108.221 C7.125 108.221 0.0 101.096 0.0 92.306 L0.0 15.915 C0.0 7.125 7.125 0.0 15.915 0.0 Z",
                 "rule": "nonzero",
                 "color": "currentColor"
                },
                {
                 "d": "M0.0 92.306 L-0.468 92.306 L0.0 92.306 Z M15.915 0.0 L15.915 0.468 L37.447 0.468 L37.447 0.0 L37.447 -0.468 L15.915 -0.468 L15.915 0.0 Z M37.447 0.0 L37.447 0.468 C45.978 0.468 52.894 7.384 52.894 15.915 L53.362 15.915 L53.83 15.915 C53.83 6.867 46.495 -0.468 37.447 -0.468 L37.447 0.0 Z M53.362 15.915 L52.894 15.915 L52.894 92.306 L53.362 92.306 L53.83 92.306 L53.83 15.915 L53.362 15.915 Z M53.362 92.306 L52.894 92.306 C52.894 100.837 45.978 107.753 37.447 107.753 L37.447 108.221 L37.447 108.689 C46.495 108.689 53.83 101.354 53.83 92.306 L53.362 92.306 Z M37.447 108.221 L37.447 107.753 L15.915 107.753 L15.915 108.221 L15.915 108.689 L37.447 108.689 L37.447 108.221 Z M15.915 108.221 L15.915 107.753 C7.384 107.753 0.468 100.837 0.468 92.306 L0.0 92.306 L-0.468 92.306 C-0.468 101.354 6.867 108.689 15.915 108.689 L15.915 108.221 Z M0.0 92.306 L0.468 92.306 L0.468 15.915 L0.0 15.915 L-0.468 15.915 L-0.468 92.306 L0.0 92.306 Z M0.0 15.915 L0.468 15.915 C0.468 7.384 7.384 0.468 15.915 0.468 L15.915 0.0 L15.915 -0.468 C6.867 -0.468 -0.468 6.867 -0.468 15.915 L0.0 15.915 Z",
                 "rule": "nonzero",
                 "color": "rgba(58,48,58,1.0)"
                }
               ]
              },
              {
               "id": "73:1533",
               "name": "Text",
               "style": {
                "width": 22.715,
                "height": 15.0,
                "left": 12.025,
                "top": 0.0
               },
               "children": [
                {
                 "id": "73:1534",
                 "name": "Text",
                 "style": {
                  "width": 22.715,
                  "height": 15.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 11.234,
                  "fontWeight": 400,
                  "lineHeight": 1.0,
                  "letterSpacing": 0,
                  "color": "rgba(179,145,169,1.0)"
                 },
                 "kind": "text",
                 "text": "68%"
                }
               ]
              },
              {
               "id": "73:1535",
               "name": "Text",
               "style": {
                "width": 14.571,
                "height": 15.0,
                "left": 16.098,
                "top": 142.86
               },
               "children": [
                {
                 "id": "73:1536",
                 "name": "Text",
                 "style": {
                  "width": 14.571,
                  "height": 15.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 11.234,
                  "fontWeight": 400,
                  "lineHeight": 1.0,
                  "letterSpacing": 0,
                  "color": "rgba(179,145,169,1.0)"
                 },
                 "kind": "text",
                 "text": "Jul"
                }
               ]
              }
             ]
            },
            {
             "id": "73:1537",
             "name": "Group",
             "style": {
              "width": 53.736,
              "height": 164.226,
              "left": 494.41,
              "top": 47.604,
              "overflow": "hidden"
             },
             "children": [
              {
               "id": "73:1538",
               "name": "Vector",
               "style": {
                "width": 53.736,
                "height": 114.587,
                "left": 0.0,
                "top": 20.361
               },
               "kind": "vector",
               "paths": [
                {
                 "d": "M15.915 0.0 L37.447 0.0 C46.236 0.0 53.362 7.125 53.362 15.915 L53.362 98.672 C53.362 107.462 46.236 114.587 37.447 114.587 L15.915 114.587 C7.125 114.587 0.0 107.462 0.0 98.672 L0.0 15.915 C0.0 7.125 7.125 0.0 15.915 0.0 Z",
                 "rule": "nonzero",
                 "color": "currentColor"
                },
                {
                 "d": "M0.0 98.672 L-0.468 98.672 L0.0 98.672 Z M15.915 0.0 L15.915 0.468 L37.447 0.468 L37.447 0.0 L37.447 -0.468 L15.915 -0.468 L15.915 0.0 Z M37.447 0.0 L37.447 0.468 C45.978 0.468 52.894 7.384 52.894 15.915 L53.362 15.915 L53.83 15.915 C53.83 6.867 46.495 -0.468 37.447 -0.468 L37.447 0.0 Z M53.362 15.915 L52.894 15.915 L52.894 98.672 L53.362 98.672 L53.83 98.672 L53.83 15.915 L53.362 15.915 Z M53.362 98.672 L52.894 98.672 C52.894 107.203 45.978 114.119 37.447 114.119 L37.447 114.587 L37.447 115.055 C46.495 115.055 53.83 107.72 53.83 98.672 L53.362 98.672 Z M37.447 114.587 L37.447 114.119 L15.915 114.119 L15.915 114.587 L15.915 115.055 L37.447 115.055 L37.447 114.587 Z M15.915 114.587 L15.915 114.119 C7.384 114.119 0.468 107.203 0.468 98.672 L0.0 98.672 L-0.468 98.672 C-0.468 107.72 6.867 115.055 15.915 115.055 L15.915 114.587 Z M0.0 98.672 L0.468 98.672 L0.468 15.915 L0.0 15.915 L-0.468 15.915 L-0.468 98.672 L0.0 98.672 Z M0.0 15.915 L0.468 15.915 C0.468 7.384 7.384 0.468 15.915 0.468 L15.915 0.0 L15.915 -0.468 C6.867 -0.468 -0.468 6.867 -0.468 15.915 L0.0 15.915 Z",
                 "rule": "nonzero",
                 "color": "rgba(58,48,58,1.0)"
                }
               ]
              },
              {
               "id": "73:1539",
               "name": "Text",
               "style": {
                "width": 21.008,
                "height": 15.0,
                "left": 12.261,
                "top": -0.0
               },
               "children": [
                {
                 "id": "73:1540",
                 "name": "Text",
                 "style": {
                  "width": 21.008,
                  "height": 15.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 11.234,
                  "fontWeight": 400,
                  "lineHeight": 1.0,
                  "letterSpacing": 0,
                  "color": "rgba(179,145,169,1.0)"
                 },
                 "kind": "text",
                 "text": "72%"
                }
               ]
              },
              {
               "id": "73:1541",
               "name": "Text",
               "style": {
                "width": 20.042,
                "height": 15.0,
                "left": 12.744,
                "top": 149.225
               },
               "children": [
                {
                 "id": "73:1542",
                 "name": "Text",
                 "style": {
                  "width": 20.042,
                  "height": 15.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 11.234,
                  "fontWeight": 400,
                  "lineHeight": 1.0,
                  "letterSpacing": 0,
                  "color": "rgba(179,145,169,1.0)"
                 },
                 "kind": "text",
                 "text": "Aug"
                }
               ]
              }
             ]
            },
            {
             "id": "73:1543",
             "name": "Group",
             "style": {
              "width": 53.736,
              "height": 173.775,
              "left": 583.027,
              "top": 38.055,
              "overflow": "hidden"
             },
             "children": [
              {
               "id": "73:1544",
               "name": "Vector",
               "style": {
                "width": 53.736,
                "height": 124.136,
                "left": 0.0,
                "top": 20.362
               },
               "kind": "vector",
               "paths": [
                {
                 "d": "M15.915 0.0 L37.447 0.0 C46.236 0.0 53.362 7.125 53.362 15.915 L53.362 108.221 C53.362 117.011 46.236 124.136 37.447 124.136 L15.915 124.136 C7.125 124.136 0.0 117.011 0.0 108.221 L0.0 15.915 C0.0 7.125 7.125 0.0 15.915 0.0 Z",
                 "rule": "nonzero",
                 "color": "currentColor"
                },
                {
                 "d": "M0.0 108.221 L-0.468 108.221 L0.0 108.221 Z M15.915 0.0 L15.915 0.468 L37.447 0.468 L37.447 0.0 L37.447 -0.468 L15.915 -0.468 L15.915 0.0 Z M37.447 0.0 L37.447 0.468 C45.978 0.468 52.894 7.384 52.894 15.915 L53.362 15.915 L53.83 15.915 C53.83 6.867 46.495 -0.468 37.447 -0.468 L37.447 0.0 Z M53.362 15.915 L52.894 15.915 L52.894 108.221 L53.362 108.221 L53.83 108.221 L53.83 15.915 L53.362 15.915 Z M53.362 108.221 L52.894 108.221 C52.894 116.752 45.978 123.668 37.447 123.668 L37.447 124.136 L37.447 124.604 C46.495 124.604 53.83 117.269 53.83 108.221 L53.362 108.221 Z M37.447 124.136 L37.447 123.668 L15.915 123.668 L15.915 124.136 L15.915 124.604 L37.447 124.604 L37.447 124.136 Z M15.915 124.136 L15.915 123.668 C7.384 123.668 0.468 116.752 0.468 108.221 L0.0 108.221 L-0.468 108.221 C-0.468 117.269 6.867 124.604 15.915 124.604 L15.915 124.136 Z M0.0 108.221 L0.468 108.221 L0.468 15.915 L0.0 15.915 L-0.468 15.915 L-0.468 108.221 L0.0 108.221 Z M0.0 15.915 L0.468 15.915 C0.468 7.384 7.384 0.468 15.915 0.468 L15.915 0.0 L15.915 -0.468 C6.867 -0.468 -0.468 6.867 -0.468 15.915 L0.0 15.915 Z",
                 "rule": "nonzero",
                 "color": "rgba(58,48,58,1.0)"
                }
               ]
              },
              {
               "id": "73:1545",
               "name": "Text",
               "style": {
                "width": 21.468,
                "height": 15.0,
                "left": 11.413,
                "top": 0.0
               },
               "children": [
                {
                 "id": "73:1546",
                 "name": "Text",
                 "style": {
                  "width": 21.468,
                  "height": 15.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 11.234,
                  "fontWeight": 400,
                  "lineHeight": 1.0,
                  "letterSpacing": 0,
                  "color": "rgba(179,145,169,1.0)"
                 },
                 "kind": "text",
                 "text": "78%"
                }
               ]
              },
              {
               "id": "73:1547",
               "name": "Text",
               "style": {
                "width": 19.929,
                "height": 15.0,
                "left": 12.182,
                "top": 158.775
               },
               "children": [
                {
                 "id": "73:1548",
                 "name": "Text",
                 "style": {
                  "width": 19.929,
                  "height": 15.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 11.234,
                  "fontWeight": 400,
                  "lineHeight": 1.0,
                  "letterSpacing": 0,
                  "color": "rgba(179,145,169,1.0)"
                 },
                 "kind": "text",
                 "text": "Sep"
                }
               ]
              }
             ]
            },
            {
             "id": "73:1549",
             "name": "Group",
             "style": {
              "width": 53.736,
              "height": 180.141,
              "left": 671.645,
              "top": 31.689,
              "overflow": "hidden"
             },
             "children": [
              {
               "id": "73:1550",
               "name": "Vector",
               "style": {
                "width": 53.736,
                "height": 130.502,
                "left": 0.0,
                "top": 20.362
               },
               "kind": "vector",
               "paths": [
                {
                 "d": "M15.915 0.0 L37.447 0.0 C46.236 0.0 53.362 7.125 53.362 15.915 L53.362 114.587 C53.362 123.377 46.236 130.502 37.447 130.502 L15.915 130.502 C7.125 130.502 0.0 123.377 0.0 114.587 L0.0 15.915 C0.0 7.125 7.125 0.0 15.915 0.0 Z",
                 "rule": "nonzero",
                 "color": "currentColor"
                },
                {
                 "d": "M0.0 114.587 L-0.468 114.587 L0.0 114.587 Z M15.915 0.0 L15.915 0.468 L37.447 0.468 L37.447 0.0 L37.447 -0.468 L15.915 -0.468 L15.915 0.0 Z M37.447 0.0 L37.447 0.468 C45.978 0.468 52.894 7.384 52.894 15.915 L53.362 15.915 L53.83 15.915 C53.83 6.867 46.495 -0.468 37.447 -0.468 L37.447 0.0 Z M53.362 15.915 L52.894 15.915 L52.894 114.587 L53.362 114.587 L53.83 114.587 L53.83 15.915 L53.362 15.915 Z M53.362 114.587 L52.894 114.587 C52.894 123.118 45.978 130.034 37.447 130.034 L37.447 130.502 L37.447 130.97 C46.495 130.97 53.83 123.635 53.83 114.587 L53.362 114.587 Z M37.447 130.502 L37.447 130.034 L15.915 130.034 L15.915 130.502 L15.915 130.97 L37.447 130.97 L37.447 130.502 Z M15.915 130.502 L15.915 130.034 C7.384 130.034 0.468 123.118 0.468 114.587 L0.0 114.587 L-0.468 114.587 C-0.468 123.635 6.867 130.97 15.915 130.97 L15.915 130.502 Z M0.0 114.587 L0.468 114.587 L0.468 15.915 L0.0 15.915 L-0.468 15.915 L-0.468 114.587 L0.0 114.587 Z M0.0 15.915 L0.468 15.915 C0.468 7.384 7.384 0.468 15.915 0.468 L15.915 0.0 L15.915 -0.468 C6.867 -0.468 -0.468 6.867 -0.468 15.915 L0.0 15.915 Z",
                 "rule": "nonzero",
                 "color": "rgba(58,48,58,1.0)"
                }
               ]
              },
              {
               "id": "73:1551",
               "name": "Text",
               "style": {
                "width": 21.94,
                "height": 15.0,
                "left": 10.559,
                "top": -0.0
               },
               "children": [
                {
                 "id": "73:1552",
                 "name": "Text",
                 "style": {
                  "width": 21.94,
                  "height": 15.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 11.234,
                  "fontWeight": 400,
                  "lineHeight": 1.0,
                  "letterSpacing": 0,
                  "color": "rgba(179,145,169,1.0)"
                 },
                 "kind": "text",
                 "text": "82%"
                }
               ]
              },
              {
               "id": "73:1553",
               "name": "Text",
               "style": {
                "width": 19.367,
                "height": 15.0,
                "left": 11.845,
                "top": 165.14
               },
               "children": [
                {
                 "id": "73:1554",
                 "name": "Text",
                 "style": {
                  "width": 19.367,
                  "height": 15.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 11.234,
                  "fontWeight": 400,
                  "lineHeight": 1.0,
                  "letterSpacing": 0,
                  "color": "rgba(179,145,169,1.0)"
                 },
                 "kind": "text",
                 "text": "Oct"
                }
               ]
              }
             ]
            },
            {
             "id": "73:1555",
             "name": "Group",
             "style": {
              "width": 53.736,
              "height": 186.507,
              "left": 760.264,
              "top": 25.323,
              "overflow": "hidden"
             },
             "children": [
              {
               "id": "73:1556",
               "name": "Vector",
               "style": {
                "width": 53.736,
                "height": 136.868,
                "left": -0.0,
                "top": 20.362
               },
               "kind": "vector",
               "paths": [
                {
                 "d": "M15.915 0.0 L37.447 0.0 C46.236 0.0 53.362 7.125 53.362 15.915 L53.362 120.953 C53.362 129.743 46.236 136.868 37.447 136.868 L15.915 136.868 C7.125 136.868 0.0 129.743 0.0 120.953 L0.0 15.915 C0.0 7.125 7.125 0.0 15.915 0.0 Z",
                 "rule": "nonzero",
                 "color": "currentColor"
                },
                {
                 "d": "M15.915 0.0 L15.915 -0.468 L15.915 0.0 Z M0.0 120.953 L-0.468 120.953 L0.0 120.953 Z M15.915 0.0 L15.915 0.468 L37.447 0.468 L37.447 0.0 L37.447 -0.468 L15.915 -0.468 L15.915 0.0 Z M37.447 0.0 L37.447 0.468 C45.978 0.468 52.894 7.384 52.894 15.915 L53.362 15.915 L53.83 15.915 C53.83 6.867 46.495 -0.468 37.447 -0.468 L37.447 0.0 Z M53.362 15.915 L52.894 15.915 L52.894 120.953 L53.362 120.953 L53.83 120.953 L53.83 15.915 L53.362 15.915 Z M53.362 120.953 L52.894 120.953 C52.894 129.484 45.978 136.4 37.447 136.4 L37.447 136.868 L37.447 137.336 C46.495 137.336 53.83 130.001 53.83 120.953 L53.362 120.953 Z M37.447 136.868 L37.447 136.4 L15.915 136.4 L15.915 136.868 L15.915 137.336 L37.447 137.336 L37.447 136.868 Z M15.915 136.868 L15.915 136.4 C7.384 136.4 0.468 129.484 0.468 120.953 L0.0 120.953 L-0.468 120.953 C-0.468 130.001 6.867 137.336 15.915 137.336 L15.915 136.868 Z M0.0 120.953 L0.468 120.953 L0.468 15.915 L0.0 15.915 L-0.468 15.915 L-0.468 120.953 L0.0 120.953 Z M0.0 15.915 L0.468 15.915 C0.468 7.384 7.384 0.468 15.915 0.468 L15.915 0.0 L15.915 -0.468 C6.867 -0.468 -0.468 6.867 -0.468 15.915 L0.0 15.915 Z",
                 "rule": "nonzero",
                 "color": "rgba(171,106,133,1.0)"
                }
               ]
              },
              {
               "id": "73:1557",
               "name": "Text",
               "style": {
                "width": 22.524,
                "height": 15.0,
                "left": 9.649,
                "top": 0.0
               },
               "children": [
                {
                 "id": "73:1558",
                 "name": "Text",
                 "style": {
                  "width": 22.524,
                  "height": 15.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 11.234,
                  "fontWeight": 400,
                  "lineHeight": 1.0,
                  "letterSpacing": 0,
                  "color": "rgba(179,145,169,1.0)"
                 },
                 "kind": "text",
                 "text": "86%"
                }
               ]
              },
              {
               "id": "73:1559",
               "name": "Text",
               "style": {
                "width": 20.064,
                "height": 15.0,
                "left": 10.879,
                "top": 171.507
               },
               "children": [
                {
                 "id": "73:1560",
                 "name": "Text",
                 "style": {
                  "width": 20.064,
                  "height": 15.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 11.234,
                  "fontWeight": 400,
                  "lineHeight": 1.0,
                  "letterSpacing": 0,
                  "color": "rgba(179,145,169,1.0)"
                 },
                 "kind": "text",
                 "text": "Nov"
                }
               ]
              },
              {
               "id": "73:1561",
               "name": "Vector",
               "style": {
                "width": 5.656,
                "height": 5.617,
                "left": 23.569,
                "top": 30.66
               },
               "kind": "vector",
               "paths": [
                {
                 "d": "M0.0 2.809 C0.0 4.359 1.258 5.617 2.809 5.617 C4.359 5.617 5.617 4.359 5.617 2.809 C5.617 1.258 4.359 0.0 2.809 0.0 C1.258 0.0 0.0 1.258 0.0 2.809 Z",
                 "rule": "nonzero",
                 "color": "rgba(255,243,250,1.0)"
                }
               ]
              }
             ]
            }
           ]
          }
         ]
        },
        {
         "id": "73:1562",
         "name": "Section",
         "style": {
          "width": 1196.8,
          "height": 482.0,
          "left": 0,
          "top": 686.3,
          "background": "linear-gradient(118.689deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
          "borderRadius": "18.0px 18.0px 18.0px 18.0px",
          "border": "1.0px solid rgba(255,255,255,0.094)",
          "backdropFilter": "blur(18.0px)",
          "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
         },
         "kind": "section",
         "children": [
          {
           "id": "73:1563",
           "name": "Container",
           "style": {
            "width": 1147.2,
            "height": 25.5,
            "left": 24.8,
            "top": 50.4
           },
           "children": [
            {
             "id": "73:1564",
             "name": "Heading 2",
             "style": {
              "width": 1147.2,
              "height": 26.0,
              "left": 0,
              "top": -0.55
             },
             "kind": "heading",
             "level": 2,
             "children": [
              {
               "id": "73:1565",
               "name": "Campaign performance",
               "style": {
                "width": 1147.2,
                "height": 26.0,
                "left": 0,
                "top": 0,
                "fontFamily": "Manrope, Arial, sans-serif",
                "fontSize": 17.0,
                "fontWeight": 500,
                "lineHeight": "25.5px",
                "letterSpacing": -0.3,
                "color": "rgba(243,234,240,1.0)"
               },
               "kind": "text",
               "text": "Campaign performance"
              }
             ]
            }
           ]
          },
          {
           "id": "73:1566",
           "name": "Table",
           "style": {
            "width": 1147.2,
            "height": 360.3,
            "left": 24.8,
            "top": 96.9,
            "overflow": "hidden"
           },
           "children": [
            {
             "id": "73:1567",
             "name": "Header → Row",
             "style": {
              "width": 1147.2,
              "height": 45.2,
              "left": 0,
              "top": 0
             },
             "children": [
              {
               "id": "73:1568",
               "name": "Cell",
               "style": {
                "width": 392.7,
                "height": 45.2,
                "left": 4.0,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:1569",
                 "name": "Text",
                 "style": {
                  "width": 56.34,
                  "height": 20.0,
                  "left": 10.0,
                  "top": 12.6,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 12.0,
                  "fontWeight": 400,
                  "lineHeight": "19.2px",
                  "letterSpacing": 0,
                  "color": "rgba(179,149,172,1.0)"
                 },
                 "kind": "text",
                 "text": "Campaign"
                }
               ]
              },
              {
               "id": "73:1570",
               "name": "Cell",
               "style": {
                "width": 198.89,
                "height": 45.2,
                "left": 396.7,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:1571",
                 "name": "Text",
                 "style": {
                  "width": 52.5,
                  "height": 20.0,
                  "left": 10.0,
                  "top": 12.6,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 12.0,
                  "fontWeight": 400,
                  "lineHeight": "19.2px",
                  "letterSpacing": 0,
                  "color": "rgba(179,149,172,1.0)"
                 },
                 "kind": "text",
                 "text": "Audience"
                }
               ]
              },
              {
               "id": "73:1572",
               "name": "Cell",
               "style": {
                "width": 171.86,
                "height": 45.2,
                "left": 595.59,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:1573",
                 "name": "Text",
                 "style": {
                  "width": 35.64,
                  "height": 20.0,
                  "left": 10.0,
                  "top": 12.6,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 12.0,
                  "fontWeight": 400,
                  "lineHeight": "19.2px",
                  "letterSpacing": 0,
                  "color": "rgba(179,149,172,1.0)"
                 },
                 "kind": "text",
                 "text": "Status"
                }
               ]
              },
              {
               "id": "73:1574",
               "name": "Cell",
               "style": {
                "width": 130.07,
                "height": 45.2,
                "left": 767.45,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:1575",
                 "name": "Text",
                 "style": {
                  "width": 51.54,
                  "height": 20.0,
                  "left": 10.0,
                  "top": 12.6,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 12.0,
                  "fontWeight": 400,
                  "lineHeight": "19.2px",
                  "letterSpacing": 0,
                  "color": "rgba(179,149,172,1.0)"
                 },
                 "kind": "text",
                 "text": "Reported"
                }
               ]
              },
              {
               "id": "73:1576",
               "name": "Cell",
               "style": {
                "width": 110.89,
                "height": 45.2,
                "left": 897.52,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:1577",
                 "name": "Text",
                 "style": {
                  "width": 40.99,
                  "height": 20.0,
                  "left": 10.0,
                  "top": 12.6,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 12.0,
                  "fontWeight": 400,
                  "lineHeight": "19.2px",
                  "letterSpacing": 0,
                  "color": "rgba(179,149,172,1.0)"
                 },
                 "kind": "text",
                 "text": "Clicked"
                }
               ]
              },
              {
               "id": "73:1578",
               "name": "Cell",
               "style": {
                "width": 134.79,
                "height": 45.2,
                "left": 1008.41,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": []
              }
             ]
            },
            {
             "id": "73:1579",
             "name": "Body",
             "style": {
              "width": 1147.2,
              "height": 315.1,
              "left": 0,
              "top": 45.2
             },
             "children": [
              {
               "id": "73:1580",
               "name": "Row",
               "style": {
                "width": 1147.2,
                "height": 78.4,
                "left": 0,
                "top": 0
               },
               "rowText": "The invoice that wasn’t 12 Nov 2026 Finance Paused 0% 100% Open",
               "children": [
                {
                 "id": "73:1581",
                 "name": "Data",
                 "style": {
                  "width": 392.7,
                  "height": 78.2,
                  "left": 4.0,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1582",
                   "name": "Text",
                   "style": {
                    "width": 155.76,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 14.7,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 600,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "The invoice that wasn’t"
                  },
                  {
                   "id": "73:1583",
                   "name": "Small",
                   "style": {
                    "width": 372.7,
                    "height": 22.0,
                    "left": 10.0,
                    "top": 40.8
                   },
                   "children": [
                    {
                     "id": "73:1584",
                     "name": "12 Nov 2026",
                     "style": {
                      "width": 372.7,
                      "height": 22.0,
                      "left": 0,
                      "top": 0,
                      "fontFamily": "DM Sans, Arial, sans-serif",
                      "fontSize": 12.0,
                      "fontWeight": 400,
                      "lineHeight": "21.6px",
                      "letterSpacing": 0,
                      "color": "rgba(173,143,161,1.0)"
                     },
                     "kind": "text",
                     "text": "12 Nov 2026"
                    }
                   ]
                  }
                 ]
                },
                {
                 "id": "73:1585",
                 "name": "Data",
                 "style": {
                  "width": 198.89,
                  "height": 78.4,
                  "left": 396.7,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1586",
                   "name": "Text",
                   "style": {
                    "width": 50.5,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.5,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "Finance"
                  }
                 ]
                },
                {
                 "id": "73:1587",
                 "name": "Data",
                 "style": {
                  "width": 171.86,
                  "height": 78.4,
                  "left": 595.59,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1588",
                   "name": "Background+Border",
                   "style": {
                    "width": 54.69,
                    "height": 27.0,
                    "left": 10.0,
                    "top": 25.5,
                    "background": "rgba(62,48,41,1.0)",
                    "borderRadius": "13.0px 13.0px 13.0px 13.0px",
                    "border": "1.0px solid rgba(255,255,255,0.047)"
                   },
                   "children": [
                    {
                     "id": "73:1589",
                     "name": "Text",
                     "style": {
                      "width": 37.09,
                      "height": 16.0,
                      "left": 8.8,
                      "top": 5.0,
                      "fontFamily": "DM Sans, Arial, sans-serif",
                      "fontSize": 11.0,
                      "fontWeight": 400,
                      "lineHeight": "15.4px",
                      "letterSpacing": 0,
                      "color": "rgba(229,193,157,1.0)"
                     },
                     "kind": "text",
                     "text": "Paused"
                    }
                   ]
                  }
                 ]
                },
                {
                 "id": "73:1590",
                 "name": "Data",
                 "style": {
                  "width": 130.07,
                  "height": 78.4,
                  "left": 767.45,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1591",
                   "name": "Text",
                   "style": {
                    "width": 20.6,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.5,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "0%"
                  }
                 ]
                },
                {
                 "id": "73:1592",
                 "name": "Data",
                 "style": {
                  "width": 110.89,
                  "height": 78.4,
                  "left": 897.52,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1593",
                   "name": "Text",
                   "style": {
                    "width": 34.53,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.5,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "100%"
                  }
                 ]
                },
                {
                 "id": "73:1594",
                 "name": "Data",
                 "style": {
                  "width": 134.79,
                  "height": 78.4,
                  "left": 1008.41,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1595",
                   "name": "Link",
                   "style": {
                    "width": 54.11,
                    "height": 33.6,
                    "left": 10.0,
                    "top": 22.2,
                    "background": "rgba(255,255,255,0.016)",
                    "borderRadius": "22.0px 22.0px 22.0px 22.0px",
                    "border": "1.0px solid rgba(255,255,255,0.133)"
                   },
                   "kind": "action",
                   "label": "Open",
                   "context": "Open",
                   "children": [
                    {
                     "id": "73:1596",
                     "name": "Text",
                     "style": {
                      "width": 30.51,
                      "height": 18.0,
                      "left": 11.8,
                      "top": 7.8,
                      "fontFamily": "DM Sans, Arial, sans-serif",
                      "fontSize": 12.0,
                      "fontWeight": 400,
                      "lineHeight": "18.0px",
                      "letterSpacing": 0,
                      "textAlign": "center",
                      "color": "rgba(238,216,230,1.0)"
                     },
                     "kind": "text",
                     "text": "Open"
                    }
                   ]
                  }
                 ]
                }
               ]
              },
              {
               "id": "73:1597",
               "name": "Row",
               "style": {
                "width": 1147.2,
                "height": 78.9,
                "left": 0,
                "top": 78.4
               },
               "rowText": "A password worth protecting 10 Nov 2026 All employees Active 67% 33% Open",
               "children": [
                {
                 "id": "73:1598",
                 "name": "Data",
                 "style": {
                  "width": 392.7,
                  "height": 78.9,
                  "left": 4.0,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1599",
                   "name": "Text",
                   "style": {
                    "width": 195.98,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 15.0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 600,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "A password worth protecting"
                  },
                  {
                   "id": "73:1600",
                   "name": "Small",
                   "style": {
                    "width": 372.7,
                    "height": 22.0,
                    "left": 10.0,
                    "top": 41.1
                   },
                   "children": [
                    {
                     "id": "73:1601",
                     "name": "10 Nov 2026",
                     "style": {
                      "width": 372.7,
                      "height": 22.0,
                      "left": 0,
                      "top": 0,
                      "fontFamily": "DM Sans, Arial, sans-serif",
                      "fontSize": 12.0,
                      "fontWeight": 400,
                      "lineHeight": "21.6px",
                      "letterSpacing": 0,
                      "color": "rgba(173,143,161,1.0)"
                     },
                     "kind": "text",
                     "text": "10 Nov 2026"
                    }
                   ]
                  }
                 ]
                },
                {
                 "id": "73:1602",
                 "name": "Data",
                 "style": {
                  "width": 198.89,
                  "height": 78.8,
                  "left": 396.7,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1603",
                   "name": "Text",
                   "style": {
                    "width": 89.39,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "All employees"
                  }
                 ]
                },
                {
                 "id": "73:1604",
                 "name": "Data",
                 "style": {
                  "width": 171.86,
                  "height": 78.8,
                  "left": 595.59,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1605",
                   "name": "Background+Border",
                   "style": {
                    "width": 49.48,
                    "height": 27.0,
                    "left": 10.0,
                    "top": 25.9,
                    "background": "rgba(32,59,50,1.0)",
                    "borderRadius": "13.0px 13.0px 13.0px 13.0px",
                    "border": "1.0px solid rgba(255,255,255,0.047)"
                   },
                   "children": [
                    {
                     "id": "73:1606",
                     "name": "Text",
                     "style": {
                      "width": 31.88,
                      "height": 16.0,
                      "left": 8.8,
                      "top": 5.0,
                      "fontFamily": "DM Sans, Arial, sans-serif",
                      "fontSize": 11.0,
                      "fontWeight": 400,
                      "lineHeight": "15.4px",
                      "letterSpacing": 0,
                      "color": "rgba(177,214,199,1.0)"
                     },
                     "kind": "text",
                     "text": "Active"
                    }
                   ]
                  }
                 ]
                },
                {
                 "id": "73:1607",
                 "name": "Data",
                 "style": {
                  "width": 130.07,
                  "height": 78.8,
                  "left": 767.45,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1608",
                   "name": "Text",
                   "style": {
                    "width": 26.93,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "67%"
                  }
                 ]
                },
                {
                 "id": "73:1609",
                 "name": "Data",
                 "style": {
                  "width": 110.89,
                  "height": 78.8,
                  "left": 897.52,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1610",
                   "name": "Text",
                   "style": {
                    "width": 27.32,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "33%"
                  }
                 ]
                },
                {
                 "id": "73:1611",
                 "name": "Data",
                 "style": {
                  "width": 134.79,
                  "height": 78.8,
                  "left": 1008.41,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1612",
                   "name": "Link",
                   "style": {
                    "width": 54.11,
                    "height": 33.6,
                    "left": 10.0,
                    "top": 22.6,
                    "background": "rgba(255,255,255,0.016)",
                    "borderRadius": "22.0px 22.0px 22.0px 22.0px",
                    "border": "1.0px solid rgba(255,255,255,0.133)"
                   },
                   "kind": "action",
                   "label": "Open",
                   "context": "Open",
                   "children": [
                    {
                     "id": "73:1613",
                     "name": "Text",
                     "style": {
                      "width": 30.51,
                      "height": 18.0,
                      "left": 11.8,
                      "top": 7.8,
                      "fontFamily": "DM Sans, Arial, sans-serif",
                      "fontSize": 12.0,
                      "fontWeight": 400,
                      "lineHeight": "18.0px",
                      "letterSpacing": 0,
                      "textAlign": "center",
                      "color": "rgba(238,216,230,1.0)"
                     },
                     "kind": "text",
                     "text": "Open"
                    }
                   ]
                  }
                 ]
                }
               ]
              },
              {
               "id": "73:1614",
               "name": "Row",
               "style": {
                "width": 1147.2,
                "height": 78.9,
                "left": 0,
                "top": 157.3
               },
               "rowText": "Your next delivery 25 Nov 2026 Operations Scheduled 0% 0% Open",
               "children": [
                {
                 "id": "73:1615",
                 "name": "Data",
                 "style": {
                  "width": 392.7,
                  "height": 78.9,
                  "left": 4.0,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1616",
                   "name": "Text",
                   "style": {
                    "width": 120.77,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 15.0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 600,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "Your next delivery"
                  },
                  {
                   "id": "73:1617",
                   "name": "Small",
                   "style": {
                    "width": 372.7,
                    "height": 22.0,
                    "left": 10.0,
                    "top": 41.1
                   },
                   "children": [
                    {
                     "id": "73:1618",
                     "name": "25 Nov 2026",
                     "style": {
                      "width": 372.7,
                      "height": 22.0,
                      "left": 0,
                      "top": 0,
                      "fontFamily": "DM Sans, Arial, sans-serif",
                      "fontSize": 12.0,
                      "fontWeight": 400,
                      "lineHeight": "21.6px",
                      "letterSpacing": 0,
                      "color": "rgba(173,143,161,1.0)"
                     },
                     "kind": "text",
                     "text": "25 Nov 2026"
                    }
                   ]
                  }
                 ]
                },
                {
                 "id": "73:1619",
                 "name": "Data",
                 "style": {
                  "width": 198.89,
                  "height": 78.8,
                  "left": 396.7,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1620",
                   "name": "Text",
                   "style": {
                    "width": 72.38,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "Operations"
                  }
                 ]
                },
                {
                 "id": "73:1621",
                 "name": "Data",
                 "style": {
                  "width": 171.86,
                  "height": 78.8,
                  "left": 595.59,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1622",
                   "name": "Background+Border",
                   "style": {
                    "width": 71.65,
                    "height": 27.0,
                    "left": 10.0,
                    "top": 25.9,
                    "background": "rgba(62,48,41,1.0)",
                    "borderRadius": "13.0px 13.0px 13.0px 13.0px",
                    "border": "1.0px solid rgba(255,255,255,0.047)"
                   },
                   "children": [
                    {
                     "id": "73:1623",
                     "name": "Text",
                     "style": {
                      "width": 54.05,
                      "height": 16.0,
                      "left": 8.8,
                      "top": 5.0,
                      "fontFamily": "DM Sans, Arial, sans-serif",
                      "fontSize": 11.0,
                      "fontWeight": 400,
                      "lineHeight": "15.4px",
                      "letterSpacing": 0,
                      "color": "rgba(229,193,157,1.0)"
                     },
                     "kind": "text",
                     "text": "Scheduled"
                    }
                   ]
                  }
                 ]
                },
                {
                 "id": "73:1624",
                 "name": "Data",
                 "style": {
                  "width": 130.07,
                  "height": 78.8,
                  "left": 767.45,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1625",
                   "name": "Text",
                   "style": {
                    "width": 20.6,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "0%"
                  }
                 ]
                },
                {
                 "id": "73:1626",
                 "name": "Data",
                 "style": {
                  "width": 110.89,
                  "height": 78.8,
                  "left": 897.52,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1627",
                   "name": "Text",
                   "style": {
                    "width": 20.6,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "0%"
                  }
                 ]
                },
                {
                 "id": "73:1628",
                 "name": "Data",
                 "style": {
                  "width": 134.79,
                  "height": 78.8,
                  "left": 1008.41,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1629",
                   "name": "Link",
                   "style": {
                    "width": 54.11,
                    "height": 33.6,
                    "left": 10.0,
                    "top": 22.6,
                    "background": "rgba(255,255,255,0.016)",
                    "borderRadius": "22.0px 22.0px 22.0px 22.0px",
                    "border": "1.0px solid rgba(255,255,255,0.133)"
                   },
                   "kind": "action",
                   "label": "Open",
                   "context": "Open",
                   "children": [
                    {
                     "id": "73:1630",
                     "name": "Text",
                     "style": {
                      "width": 30.51,
                      "height": 18.0,
                      "left": 11.8,
                      "top": 7.8,
                      "fontFamily": "DM Sans, Arial, sans-serif",
                      "fontSize": 12.0,
                      "fontWeight": 400,
                      "lineHeight": "18.0px",
                      "letterSpacing": 0,
                      "textAlign": "center",
                      "color": "rgba(238,216,230,1.0)"
                     },
                     "kind": "text",
                     "text": "Open"
                    }
                   ]
                  }
                 ]
                }
               ]
              },
              {
               "id": "73:1631",
               "name": "Row",
               "style": {
                "width": 1147.2,
                "height": 78.9,
                "left": 0,
                "top": 236.2
               },
               "rowText": "Think before you share 2 Nov 2026 Engineering Completed 50% 50% Open",
               "children": [
                {
                 "id": "73:1632",
                 "name": "Data",
                 "style": {
                  "width": 392.7,
                  "height": 78.9,
                  "left": 4.0,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1633",
                   "name": "Text",
                   "style": {
                    "width": 153.3,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 15.0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 600,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "Think before you share"
                  },
                  {
                   "id": "73:1634",
                   "name": "Small",
                   "style": {
                    "width": 372.7,
                    "height": 22.0,
                    "left": 10.0,
                    "top": 41.1
                   },
                   "children": [
                    {
                     "id": "73:1635",
                     "name": "2 Nov 2026",
                     "style": {
                      "width": 372.7,
                      "height": 22.0,
                      "left": 0,
                      "top": 0,
                      "fontFamily": "DM Sans, Arial, sans-serif",
                      "fontSize": 12.0,
                      "fontWeight": 400,
                      "lineHeight": "21.6px",
                      "letterSpacing": 0,
                      "color": "rgba(173,143,161,1.0)"
                     },
                     "kind": "text",
                     "text": "2 Nov 2026"
                    }
                   ]
                  }
                 ]
                },
                {
                 "id": "73:1636",
                 "name": "Data",
                 "style": {
                  "width": 198.89,
                  "height": 78.8,
                  "left": 396.7,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1637",
                   "name": "Text",
                   "style": {
                    "width": 75.45,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "Engineering"
                  }
                 ]
                },
                {
                 "id": "73:1638",
                 "name": "Data",
                 "style": {
                  "width": 171.86,
                  "height": 78.8,
                  "left": 595.59,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1639",
                   "name": "Background+Border",
                   "style": {
                    "width": 74.52,
                    "height": 27.0,
                    "left": 10.0,
                    "top": 25.9,
                    "background": "rgba(32,59,50,1.0)",
                    "borderRadius": "13.0px 13.0px 13.0px 13.0px",
                    "border": "1.0px solid rgba(255,255,255,0.047)"
                   },
                   "children": [
                    {
                     "id": "73:1640",
                     "name": "Text",
                     "style": {
                      "width": 56.92,
                      "height": 16.0,
                      "left": 8.8,
                      "top": 5.0,
                      "fontFamily": "DM Sans, Arial, sans-serif",
                      "fontSize": 11.0,
                      "fontWeight": 400,
                      "lineHeight": "15.4px",
                      "letterSpacing": 0,
                      "color": "rgba(177,214,199,1.0)"
                     },
                     "kind": "text",
                     "text": "Completed"
                    }
                   ]
                  }
                 ]
                },
                {
                 "id": "73:1641",
                 "name": "Data",
                 "style": {
                  "width": 130.07,
                  "height": 78.8,
                  "left": 767.45,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1642",
                   "name": "Text",
                   "style": {
                    "width": 29.14,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "50%"
                  }
                 ]
                },
                {
                 "id": "73:1643",
                 "name": "Data",
                 "style": {
                  "width": 110.89,
                  "height": 78.8,
                  "left": 897.52,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1644",
                   "name": "Text",
                   "style": {
                    "width": 29.13,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "50%"
                  }
                 ]
                },
                {
                 "id": "73:1645",
                 "name": "Data",
                 "style": {
                  "width": 134.79,
                  "height": 78.8,
                  "left": 1008.41,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:1646",
                   "name": "Link",
                   "style": {
                    "width": 54.11,
                    "height": 33.6,
                    "left": 10.0,
                    "top": 22.6,
                    "background": "rgba(255,255,255,0.016)",
                    "borderRadius": "22.0px 22.0px 22.0px 22.0px",
                    "border": "1.0px solid rgba(255,255,255,0.133)"
                   },
                   "kind": "action",
                   "label": "Open",
                   "context": "Open",
                   "children": [
                    {
                     "id": "73:1647",
                     "name": "Text",
                     "style": {
                      "width": 30.51,
                      "height": 18.0,
                      "left": 11.8,
                      "top": 7.8,
                      "fontFamily": "DM Sans, Arial, sans-serif",
                      "fontSize": 12.0,
                      "fontWeight": 400,
                      "lineHeight": "18.0px",
                      "letterSpacing": 0,
                      "textAlign": "center",
                      "color": "rgba(238,216,230,1.0)"
                     },
                     "kind": "text",
                     "text": "Open"
                    }
                   ]
                  }
                 ]
                }
               ]
              }
             ]
            }
           ]
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "id": "73:1648",
     "name": "Footer",
     "style": {
      "width": 1211.8,
      "height": 50.8,
      "left": 0,
      "top": 1320.2,
      "borderTop": "0.8px solid rgba(255,255,255,0.094)"
     },
     "kind": "footer",
     "children": [
      {
       "id": "73:1649",
       "name": "Text",
       "style": {
        "width": 107.85,
        "height": 18.0,
        "left": 14.0,
        "top": 16.8,
        "fontFamily": "DM Sans, Arial, sans-serif",
        "fontSize": 11.0,
        "fontWeight": 400,
        "lineHeight": "17.6px",
        "letterSpacing": 0,
        "color": "rgba(151,118,141,1.0)"
       },
       "kind": "text",
       "text": "© 2026 Hook Blocker"
      },
      {
       "id": "73:1650",
       "name": "Container",
       "style": {
        "width": 244.58,
        "height": 18.0,
        "left": 967.21,
        "top": 16.8
       },
       "children": [
        {
         "id": "73:1651",
         "name": "Text",
         "style": {
          "width": 244.58,
          "height": 18.0,
          "left": 0,
          "top": 0,
          "fontFamily": "DM Sans, Arial, sans-serif",
          "fontSize": 11.0,
          "fontWeight": 400,
          "lineHeight": "17.6px",
          "letterSpacing": 0,
          "color": "rgba(151,118,141,1.0)"
         },
         "kind": "text",
         "text": "Connected server · Integration status in settings"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "73:1652",
   "name": "Aside",
   "style": {
    "width": 250.0,
    "height": 649.6,
    "left": 18.0,
    "top": 18.0,
    "background": "linear-gradient(169.865deg, rgba(36,21,29,0.91) 0%, rgba(14,11,14,0.93) 100.0%)",
    "borderRadius": "20.0px 20.0px 20.0px 20.0px",
    "border": "1.0px solid rgba(255,255,255,0.094)",
    "backdropFilter": "blur(24.0px)",
    "boxShadow": "0px 20.0px 60.0px 0px rgba(0,0,0,0.2)"
   },
   "kind": "sidebar",
   "children": [
    {
     "id": "73:1653",
     "name": "Link:margin",
     "style": {
      "width": 212.4,
      "height": 72.0,
      "left": 18.8,
      "top": 25.8
     },
     "children": [
      {
       "id": "73:1654",
       "name": "Link",
       "style": {
        "width": 208.4,
        "height": 44.0,
        "left": 2.0,
        "top": 0
       },
       "kind": "action",
       "label": "hookblocker",
       "context": "hookblocker",
       "href": "http://localhost:3000/security/dashboard/",
       "children": [
        {
         "id": "73:1655",
         "name": "Hook Blocker diamond HB monogram",
         "style": {
          "width": 44.0,
          "height": 44.0,
          "left": 0,
          "top": 0,
          "background": "url(\"/images/d17de8717aee771613b5d0f2f47ab7af110c83bb.jpg\") center / 100% 100% no-repeat",
          "borderRadius": "9.0px 9.0px 9.0px 9.0px",
          "overflow": "hidden"
         },
         "children": []
        },
        {
         "id": "73:1656",
         "name": "Strong",
         "style": {
          "width": 122.44,
          "height": 37.0,
          "left": 53.0,
          "top": 3.5
         },
         "children": [
          {
           "id": "73:1657",
           "name": "Text",
           "style": {
            "width": 122.44,
            "height": 37.0,
            "left": 0,
            "top": 0,
            "fontFamily": "Manrope, Arial, sans-serif",
            "fontSize": 23.0,
            "fontWeight": 700,
            "lineHeight": "36.8px",
            "letterSpacing": -1.0,
            "color": "rgba(243,234,240,1.0)"
           },
           "kind": "text",
           "text": "hookblocker",
           "parts": [
            {
             "text": "hook"
            },
            {
             "text": "blocker",
             "weight": 400
            }
           ]
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "id": "73:1658",
     "name": "Margin",
     "style": {
      "width": 212.4,
      "height": 34.0,
      "left": 18.8,
      "top": 97.8
     },
     "children": [
      {
       "id": "73:1659",
       "name": "Container",
       "style": {
        "width": 188.4,
        "height": 16.0,
        "left": 12.0,
        "top": 0
       },
       "children": [
        {
         "id": "73:1660",
         "name": "SECURITY TEAM PORTAL",
         "style": {
          "width": 188.4,
          "height": 16.0,
          "left": 0,
          "top": 0,
          "fontFamily": "DM Sans, Arial, sans-serif",
          "fontSize": 10.0,
          "fontWeight": 400,
          "lineHeight": "16.0px",
          "letterSpacing": 1.5,
          "textTransform": "uppercase",
          "color": "rgba(173,129,152,1.0)"
         },
         "kind": "text",
         "text": "SECURITY TEAM PORTAL"
        }
       ]
      }
     ]
    },
    {
     "id": "73:1661",
     "name": "Nav - Workspace navigation",
     "style": {
      "width": 212.4,
      "height": 420.2,
      "left": 18.8,
      "top": 131.8
     },
     "kind": "nav",
     "children": [
      {
       "id": "73:1662",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 0,
        "borderRadius": "24.0px 24.0px 24.0px 24.0px"
       },
       "kind": "action",
       "label": "Training dashboard",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 4 AI Evaluation Email & Integrations",
       "children": [
        {
         "id": "73:1663",
         "name": "Text",
         "style": {
          "width": 124.05,
          "height": 23.0,
          "left": 13.0,
          "top": 11.7,
          "fontFamily": "DM Sans, Arial, sans-serif",
          "fontSize": 14.0,
          "fontWeight": 400,
          "lineHeight": "22.4px",
          "letterSpacing": 0,
          "color": "rgba(199,176,191,1.0)"
         },
         "kind": "text",
         "text": "Training dashboard"
        }
       ]
      },
      {
       "id": "73:1664",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 53.4,
        "borderRadius": "24.0px 24.0px 24.0px 24.0px"
       },
       "kind": "action",
       "label": "Employees & access",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 4 AI Evaluation Email & Integrations",
       "children": [
        {
         "id": "73:1665",
         "name": "Text",
         "style": {
          "width": 133.45,
          "height": 23.0,
          "left": 13.0,
          "top": 11.7,
          "fontFamily": "DM Sans, Arial, sans-serif",
          "fontSize": 14.0,
          "fontWeight": 400,
          "lineHeight": "22.4px",
          "letterSpacing": 0,
          "color": "rgba(199,176,191,1.0)"
         },
         "kind": "text",
         "text": "Employees & access"
        }
       ]
      },
      {
       "id": "73:1666",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 106.8,
        "borderRadius": "24.0px 24.0px 24.0px 24.0px"
       },
       "kind": "action",
       "label": "Training progress",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 4 AI Evaluation Email & Integrations",
       "children": [
        {
         "id": "73:1667",
         "name": "Text",
         "style": {
          "width": 110.61,
          "height": 23.0,
          "left": 13.0,
          "top": 11.7,
          "fontFamily": "DM Sans, Arial, sans-serif",
          "fontSize": 14.0,
          "fontWeight": 400,
          "lineHeight": "22.4px",
          "letterSpacing": 0,
          "color": "rgba(199,176,191,1.0)"
         },
         "kind": "text",
         "text": "Training progress"
        }
       ]
      },
      {
       "id": "73:1668",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 160.2,
        "background": "linear-gradient(97.189deg, rgba(120,25,57,1.0) 0%, rgba(77,20,40,1.0) 100.0%)",
        "borderRadius": "24.0px 24.0px 24.0px 24.0px",
        "boxShadow": "inset 0px 1.0px 0px 0px rgba(234,196,210,0.1)"
       },
       "kind": "action",
       "label": "Campaigns",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 4 AI Evaluation Email & Integrations",
       "children": [
        {
         "id": "73:1669",
         "name": "Text",
         "style": {
          "width": 72.75,
          "height": 23.0,
          "left": 13.0,
          "top": 11.7,
          "fontFamily": "DM Sans, Arial, sans-serif",
          "fontSize": 14.0,
          "fontWeight": 400,
          "lineHeight": "22.4px",
          "letterSpacing": 0,
          "color": "rgba(255,255,255,1.0)"
         },
         "kind": "text",
         "text": "Campaigns"
        }
       ]
      },
      {
       "id": "73:1670",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 213.6,
        "borderRadius": "24.0px 24.0px 24.0px 24.0px"
       },
       "kind": "action",
       "label": "Template library",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 4 AI Evaluation Email & Integrations",
       "children": [
        {
         "id": "73:1671",
         "name": "Text",
         "style": {
          "width": 104.31,
          "height": 23.0,
          "left": 13.0,
          "top": 11.7,
          "fontFamily": "DM Sans, Arial, sans-serif",
          "fontSize": 14.0,
          "fontWeight": 400,
          "lineHeight": "22.4px",
          "letterSpacing": 0,
          "color": "rgba(199,176,191,1.0)"
         },
         "kind": "text",
         "text": "Template library"
        }
       ]
      },
      {
       "id": "73:1672",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 267.0,
        "borderRadius": "24.0px 24.0px 24.0px 24.0px"
       },
       "kind": "action",
       "label": "AI Security Center 4",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 4 AI Evaluation Email & Integrations",
       "href": "http://localhost:3000/security/ai/",
       "children": [
        {
         "id": "73:1673",
         "name": "Text",
         "style": {
          "width": 118.39,
          "height": 23.0,
          "left": 13.0,
          "top": 11.7,
          "fontFamily": "DM Sans, Arial, sans-serif",
          "fontSize": 14.0,
          "fontWeight": 400,
          "lineHeight": "22.4px",
          "letterSpacing": 0,
          "color": "rgba(199,176,191,1.0)"
         },
         "kind": "text",
         "text": "AI Security Center"
        },
        {
         "id": "73:1674",
         "name": "Overlay",
         "style": {
          "width": 18.69,
          "height": 20.0,
          "left": 180.71,
          "top": 13.2,
          "background": "rgba(255,255,255,0.094)",
          "borderRadius": "5.0px 5.0px 5.0px 5.0px"
         },
         "children": [
          {
           "id": "73:1675",
           "name": "Text",
           "style": {
            "width": 6.69,
            "height": 18.0,
            "left": 6.0,
            "top": 1.0,
            "fontFamily": "DM Sans, Arial, sans-serif",
            "fontSize": 11.0,
            "fontWeight": 400,
            "lineHeight": "17.6px",
            "letterSpacing": 0,
            "color": "rgba(199,176,191,1.0)"
           },
           "kind": "text",
           "text": "4"
          }
         ]
        }
       ]
      },
      {
       "id": "73:1676",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 320.4,
        "borderRadius": "24.0px 24.0px 24.0px 24.0px"
       },
       "kind": "action",
       "label": "AI Evaluation",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 4 AI Evaluation Email & Integrations",
       "children": [
        {
         "id": "73:1677",
         "name": "Text",
         "style": {
          "width": 82.61,
          "height": 23.0,
          "left": 13.0,
          "top": 11.7,
          "fontFamily": "DM Sans, Arial, sans-serif",
          "fontSize": 14.0,
          "fontWeight": 400,
          "lineHeight": "22.4px",
          "letterSpacing": 0,
          "color": "rgba(199,176,191,1.0)"
         },
         "kind": "text",
         "text": "AI Evaluation"
        }
       ]
      },
      {
       "id": "73:1678",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 373.8,
        "borderRadius": "24.0px 24.0px 24.0px 24.0px"
       },
       "kind": "action",
       "label": "Email & Integrations",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 4 AI Evaluation Email & Integrations",
       "children": [
        {
         "id": "73:1679",
         "name": "Text",
         "style": {
          "width": 129.36,
          "height": 23.0,
          "left": 13.0,
          "top": 11.7,
          "fontFamily": "DM Sans, Arial, sans-serif",
          "fontSize": 14.0,
          "fontWeight": 400,
          "lineHeight": "22.4px",
          "letterSpacing": 0,
          "color": "rgba(199,176,191,1.0)"
         },
         "kind": "text",
         "text": "Email & Integrations"
        }
       ]
      }
     ]
    },
    {
     "id": "73:1680",
     "name": "Button:margin",
     "style": {
      "width": 212.4,
      "height": 71.8,
      "left": 18.8,
      "top": 552.0
     },
     "children": [
      {
       "id": "73:1681",
       "name": "Button",
       "style": {
        "width": 212.4,
        "height": 46.0,
        "left": 0,
        "top": 25.8,
        "background": "rgba(255,255,255,0.016)",
        "borderRadius": "22.0px 22.0px 22.0px 22.0px",
        "border": "1.0px solid rgba(255,255,255,0.094)"
       },
       "kind": "action",
       "label": "Sign out",
       "context": "Sign out",
       "children": [
        {
         "id": "73:1682",
         "name": "Text",
         "style": {
          "width": 52.87,
          "height": 23.0,
          "left": 15.8,
          "top": 11.5,
          "fontFamily": "DM Sans, Arial, sans-serif",
          "fontSize": 14.0,
          "fontWeight": 400,
          "lineHeight": "22.4px",
          "letterSpacing": 0,
          "color": "rgba(208,173,191,1.0)"
         },
         "kind": "text",
         "text": "Sign out"
        }
       ]
      }
     ]
    }
   ]
  }
 ]
};
export const meta = {
 "id": 21,
 "name": "Campaigns - analystics",
 "path": "/security/campaigns/analytics",
 "dialog": false,
 "width": 1521.0,
 "height": 1370.6
};
export default function CampaignAnalytics(props) {
  return <DesignScreen design={design} meta={meta} {...props} />;
}
