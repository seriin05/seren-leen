import React from "react";
import { DesignScreen } from "../components/DesignScreen.jsx";

// Original Figma geometry, text and styling for this screen.
export const design = {
 "id": "73:1118",
 "name": "Campaigns - board - paused",
 "style": {
  "width": 1512.8,
  "height": 1281.7,
  "background": "linear-gradient(rgba(9,9,9,1.0), rgba(9,9,9,1.0)), rgba(255,255,255,1.0)"
 },
 "children": [
  {
   "id": "73:1119",
   "name": "Gradient",
   "style": {
    "width": 1512.8,
    "height": 685.6,
    "left": 0,
    "top": 0,
    "background": "radial-gradient(ellipse 21.153% 13.127% at 58.0% -2.625%, rgba(244,208,223,0.5) 0%, rgba(120,25,57,0.19) 40.0%, rgba(120,25,57,0.0) 78.0%), radial-gradient(ellipse 50.238% 48.133% at 58.0% -6.564%, rgba(120,25,57,0.376) 0%, rgba(120,25,57,0.0) 72.0%)"
   },
   "children": []
  },
  {
   "id": "73:1120",
   "name": "Container",
   "style": {
    "width": 1228.8,
    "height": 1281.7,
    "left": 284.0,
    "top": 0
   },
   "children": [
    {
     "id": "73:1121",
     "name": "Header",
     "style": {
      "width": 1191.8,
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
       "id": "73:1122",
       "name": "Paragraph",
       "style": {
        "width": 147.45,
        "height": 20.0,
        "left": 23.8,
        "top": 23.5
       },
       "children": [
        {
         "id": "73:1123",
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
         "id": "73:1124",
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
         "id": "73:1125",
         "name": "Text",
         "style": {
          "width": 59.54,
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
         "text": "Campaign"
        }
       ]
      },
      {
       "id": "73:1126",
       "name": "Container",
       "style": {
        "width": 90.0,
        "height": 36.0,
        "left": 1078.0,
        "top": 15.5
       },
       "children": [
        {
         "id": "73:1127",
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
           "id": "73:1128",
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
             "id": "73:1129",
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
         "id": "73:1130",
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
           "id": "73:1131",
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
     "id": "73:1132",
     "name": "Main",
     "style": {
      "width": 1228.8,
      "height": 1148.0,
      "left": 0,
      "top": 84.15
     },
     "kind": "main",
     "children": [
      {
       "id": "73:1133",
       "name": "Container",
       "style": {
        "width": 1188.8,
        "height": 1080.0,
        "left": 14.0,
        "top": 30.0
       },
       "children": [
        {
         "id": "73:1134",
         "name": "Container",
         "style": {
          "width": 1188.8,
          "height": 106.6,
          "left": 0,
          "top": 0
         },
         "children": [
          {
           "id": "73:1135",
           "name": "Container",
           "style": {
            "width": 322.23,
            "height": 106.6,
            "left": 0,
            "top": 0
           },
           "children": [
            {
             "id": "73:1136",
             "name": "Container",
             "style": {
              "width": 322.23,
              "height": 19.7,
              "left": 0,
              "top": -0.7
             },
             "children": [
              {
               "id": "73:1137",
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
             "id": "73:1138",
             "name": "Heading 1",
             "style": {
              "width": 322.23,
              "height": 48.0,
              "left": 0,
              "top": 25.0
             },
             "kind": "heading",
             "level": 1,
             "children": [
              {
               "id": "73:1139",
               "name": "Text",
               "style": {
                "width": 322.23,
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
               "text": "The invoice that wasn’t"
              }
             ]
            },
            {
             "id": "73:1140",
             "name": "Container",
             "style": {
              "width": 322.23,
              "height": 27.0,
              "left": 0,
              "top": 79.3
             },
             "children": [
              {
               "id": "73:1141",
               "name": "Text",
               "style": {
                "width": 278.13,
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
               "text": "Employee-by-employee progress · Finance"
              }
             ]
            }
           ]
          },
          {
           "id": "73:1142",
           "name": "Container",
           "style": {
            "width": 422.12,
            "height": 41.6,
            "left": 766.68,
            "top": 32.5
           },
           "children": [
            {
             "id": "73:1143",
             "name": "Link",
             "style": {
              "width": 101.15,
              "height": 41.6,
              "left": 0,
              "top": 0,
              "background": "rgba(255,255,255,0.016)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(255,255,255,0.133)"
             },
             "kind": "action",
             "label": "Campaigns",
             "context": "Campaigns Activate campaign Complete campaign",
             "children": [
              {
               "id": "73:1144",
               "name": "Text",
               "style": {
                "width": 67.55,
                "height": 20.0,
                "left": 16.8,
                "top": 10.8,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 13.0,
                "fontWeight": 400,
                "lineHeight": "19.5px",
                "letterSpacing": 0,
                "textAlign": "center",
                "color": "rgba(238,216,230,1.0)"
               },
               "kind": "text",
               "text": "Campaigns"
              }
             ]
            },
            {
             "id": "73:1145",
             "name": "Button",
             "style": {
              "width": 145.66,
              "height": 41.6,
              "left": 111.15,
              "top": 0,
              "background": "linear-gradient(111.385deg, rgba(150,51,81,1.0) 0%, rgba(94,20,46,1.0) 100.0%)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(207,123,155,0.4)",
              "boxShadow": "inset 0px 1.0px 0px 1.0px rgba(237,187,212,0.13)"
             },
             "kind": "action",
             "label": "Activate campaign",
             "context": "Campaigns Activate campaign Complete campaign",
             "children": [
              {
               "id": "73:1146",
               "name": "Text",
               "style": {
                "width": 112.06,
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
               "text": "Activate campaign"
              }
             ]
            },
            {
             "id": "73:1147",
             "name": "Button",
             "style": {
              "width": 155.31,
              "height": 41.6,
              "left": 266.81,
              "top": 0,
              "background": "rgba(255,255,255,0.016)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(255,255,255,0.133)"
             },
             "kind": "action",
             "label": "Complete campaign",
             "context": "Campaigns Activate campaign Complete campaign",
             "children": [
              {
               "id": "73:1148",
               "name": "Text",
               "style": {
                "width": 121.71,
                "height": 20.0,
                "left": 16.8,
                "top": 10.8,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 13.0,
                "fontWeight": 400,
                "lineHeight": "19.5px",
                "letterSpacing": 0,
                "textAlign": "center",
                "color": "rgba(238,216,230,1.0)"
               },
               "kind": "text",
               "text": "Complete campaign"
              }
             ]
            }
           ]
          }
         ]
        },
        {
         "id": "73:1149",
         "name": "Container",
         "style": {
          "width": 1188.8,
          "height": 144.0,
          "left": 0,
          "top": 128.6
         },
         "children": [
          {
           "id": "73:1150",
           "name": "Section",
           "style": {
            "width": 287.45,
            "height": 139.0,
            "left": 0,
            "top": 5.0,
            "background": "linear-gradient(124.234deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:1151",
             "name": "Container",
             "style": {
              "width": 247.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "73:1152",
               "name": "Employees",
               "style": {
                "width": 247.85,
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
               "text": "Employees"
              }
             ]
            },
            {
             "id": "73:1153",
             "name": "Strong",
             "style": {
              "width": 247.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "73:1154",
               "name": "1",
               "style": {
                "width": 247.85,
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
             "id": "73:1155",
             "name": "Small",
             "style": {
              "width": 247.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "73:1156",
               "name": "Campaign target audience",
               "style": {
                "width": 247.85,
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
               "text": "Campaign target audience"
              }
             ]
            }
           ]
          },
          {
           "id": "73:1157",
           "name": "Section",
           "style": {
            "width": 287.45,
            "height": 139.0,
            "left": 300.45,
            "top": 5.0,
            "background": "linear-gradient(124.234deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:1158",
             "name": "Container",
             "style": {
              "width": 247.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "73:1159",
               "name": "Reported safely",
               "style": {
                "width": 247.85,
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
               "text": "Reported safely"
              }
             ]
            },
            {
             "id": "73:1160",
             "name": "Strong",
             "style": {
              "width": 247.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "73:1161",
               "name": "0",
               "style": {
                "width": 247.85,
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
               "text": "0"
              }
             ]
            },
            {
             "id": "73:1162",
             "name": "Small",
             "style": {
              "width": 247.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "73:1163",
               "name": "0% of delivered",
               "style": {
                "width": 247.85,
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
               "text": "0% of delivered"
              }
             ]
            }
           ]
          },
          {
           "id": "73:1164",
           "name": "Section",
           "style": {
            "width": 287.45,
            "height": 139.0,
            "left": 600.9,
            "top": 5.0,
            "background": "linear-gradient(124.234deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:1165",
             "name": "Container",
             "style": {
              "width": 247.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "73:1166",
               "name": "Clicked link",
               "style": {
                "width": 247.85,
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
               "text": "Clicked link"
              }
             ]
            },
            {
             "id": "73:1167",
             "name": "Strong",
             "style": {
              "width": 247.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "73:1168",
               "name": "1",
               "style": {
                "width": 247.85,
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
             "id": "73:1169",
             "name": "Small",
             "style": {
              "width": 247.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "73:1170",
               "name": "Follow-up learning required",
               "style": {
                "width": 247.85,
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
               "text": "Follow-up learning required"
              }
             ]
            }
           ]
          },
          {
           "id": "73:1171",
           "name": "Section",
           "style": {
            "width": 287.45,
            "height": 139.0,
            "left": 901.35,
            "top": 5.0,
            "background": "linear-gradient(124.234deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:1172",
             "name": "Container",
             "style": {
              "width": 247.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "73:1173",
               "name": "Follow-up complete",
               "style": {
                "width": 247.85,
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
               "text": "Follow-up complete"
              }
             ]
            },
            {
             "id": "73:1174",
             "name": "Strong",
             "style": {
              "width": 247.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "73:1175",
               "name": "0 / 1",
               "style": {
                "width": 247.85,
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
               "text": "0 / 1"
              }
             ]
            },
            {
             "id": "73:1176",
             "name": "Small",
             "style": {
              "width": 247.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "73:1177",
               "name": "Of employees who clicked",
               "style": {
                "width": 247.85,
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
               "text": "Of employees who clicked"
              }
             ]
            }
           ]
          }
         ]
        },
        {
         "id": "73:1178",
         "name": "Section",
         "style": {
          "width": 1188.8,
          "height": 339.1,
          "left": 0,
          "top": 294.6,
          "background": "linear-gradient(112.067deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
          "borderRadius": "18.0px 18.0px 18.0px 18.0px",
          "border": "1.0px solid rgba(255,255,255,0.094)",
          "backdropFilter": "blur(18.0px)",
          "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
         },
         "kind": "section",
         "children": [
          {
           "id": "73:1179",
           "name": "Container",
           "style": {
            "width": 1139.2,
            "height": 25.5,
            "left": 24.8,
            "top": 24.8
           },
           "children": [
            {
             "id": "73:1180",
             "name": "Heading 2",
             "style": {
              "width": 1139.2,
              "height": 26.0,
              "left": 0,
              "top": -0.55
             },
             "kind": "heading",
             "level": 2,
             "children": [
              {
               "id": "73:1181",
               "name": "Individual campaign progress",
               "style": {
                "width": 1139.2,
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
               "text": "Individual campaign progress"
              }
             ]
            }
           ]
          },
          {
           "id": "73:1182",
           "name": "Container",
           "style": {
            "width": 1139.2,
            "height": 35.0,
            "left": 24.8,
            "top": 65.3
           },
           "children": [
            {
             "id": "73:1183",
             "name": "Opening, clicking, and reporting are separate events. Progress shows the linked follow-up training. Click events may include automated link scanners.",
             "style": {
              "width": 1139.2,
              "height": 29.0,
              "left": 0,
              "top": 6.0,
              "fontFamily": "DM Sans, Arial, sans-serif",
              "fontSize": 15.0,
              "fontWeight": 400,
              "lineHeight": "28.5px",
              "letterSpacing": 0,
              "color": "rgba(186,163,178,1.0)"
             },
             "kind": "text",
             "text": "Opening, clicking, and reporting are separate events. Progress shows the linked follow-up training. Click events may include automated link scanners."
            }
           ]
          },
          {
           "id": "73:1184",
           "name": "Input - Search campaign participants",
           "style": {
            "width": 520.0,
            "height": 47.0,
            "left": 24.8,
            "top": 115.3,
            "background": "rgba(16,11,16,0.66)",
            "borderRadius": "11.0px 11.0px 11.0px 11.0px",
            "border": "1.0px solid rgba(255,255,255,0.15)",
            "overflow": "hidden"
           },
           "kind": "input",
           "label": "Individual campaign progress",
           "value": "Search employee name or email…",
           "inputType": "search"
          },
          {
           "id": "73:1187",
           "name": "Table",
           "style": {
            "width": 1139.2,
            "height": 137.0,
            "left": 24.8,
            "top": 177.3,
            "overflow": "hidden"
           },
           "children": [
            {
             "id": "73:1188",
             "name": "Header → Row",
             "style": {
              "width": 1139.2,
              "height": 45.2,
              "left": 0,
              "top": 7.0
             },
             "children": [
              {
               "id": "73:1189",
               "name": "Cell",
               "style": {
                "width": 216.53,
                "height": 45.2,
                "left": -0.01,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:1190",
                 "name": "Text",
                 "style": {
                  "width": 54.04,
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
                 "text": "Employee"
                }
               ]
              },
              {
               "id": "73:1191",
               "name": "Cell",
               "style": {
                "width": 124.8,
                "height": 45.2,
                "left": 216.52,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:1192",
                 "name": "Text",
                 "style": {
                  "width": 44.59,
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
                 "text": "Delivery"
                }
               ]
              },
              {
               "id": "73:1193",
               "name": "Cell",
               "style": {
                "width": 100.29,
                "height": 45.2,
                "left": 341.32,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:1194",
                 "name": "Text",
                 "style": {
                  "width": 44.85,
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
                 "text": "Opened"
                }
               ]
              },
              {
               "id": "73:1195",
               "name": "Cell",
               "style": {
                "width": 94.31,
                "height": 45.2,
                "left": 441.61,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:1196",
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
               "id": "73:1197",
               "name": "Cell",
               "style": {
                "width": 110.64,
                "height": 45.2,
                "left": 535.92,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:1198",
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
               "id": "73:1199",
               "name": "Cell",
               "style": {
                "width": 170.13,
                "height": 45.2,
                "left": 646.56,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:1200",
                 "name": "Text",
                 "style": {
                  "width": 43.25,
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
                 "text": "Training"
                }
               ]
              },
              {
               "id": "73:1201",
               "name": "Cell",
               "style": {
                "width": 196.74,
                "height": 45.2,
                "left": 816.69,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:1202",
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
               "id": "73:1203",
               "name": "Cell",
               "style": {
                "width": 125.78,
                "height": 45.2,
                "left": 1013.43,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": []
              }
             ]
            },
            {
             "id": "73:1204",
             "name": "Body → Row",
             "style": {
              "width": 1139.2,
              "height": 84.8,
              "left": 0,
              "top": 52.2
             },
             "rowText": "Sara Ahmad sara@nova.example Delivered Yes Yes No 50% Needs follow-up Details",
             "children": [
              {
               "id": "73:1205",
               "name": "Data",
               "style": {
                "width": 216.53,
                "height": 84.6,
                "left": -0.01,
                "top": 0,
                "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
               },
               "children": [
                {
                 "id": "73:1206",
                 "name": "Text",
                 "style": {
                  "width": 81.64,
                  "height": 23.0,
                  "left": 10.0,
                  "top": 17.9,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 14.0,
                  "fontWeight": 600,
                  "lineHeight": "22.4px",
                  "letterSpacing": 0,
                  "color": "rgba(243,234,240,1.0)"
                 },
                 "kind": "text",
                 "text": "Sara Ahmad"
                },
                {
                 "id": "73:1207",
                 "name": "Small",
                 "style": {
                  "width": 196.53,
                  "height": 22.0,
                  "left": 10.0,
                  "top": 44.0
                 },
                 "children": [
                  {
                   "id": "73:1208",
                   "name": "sara@nova.example",
                   "style": {
                    "width": 196.53,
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
                   "text": "sara@nova.example"
                  }
                 ]
                }
               ]
              },
              {
               "id": "73:1209",
               "name": "Data",
               "style": {
                "width": 124.8,
                "height": 84.8,
                "left": 216.52,
                "top": 0,
                "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
               },
               "children": [
                {
                 "id": "73:1210",
                 "name": "Text",
                 "style": {
                  "width": 60.7,
                  "height": 23.0,
                  "left": 10.0,
                  "top": 30.7,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 14.0,
                  "fontWeight": 400,
                  "lineHeight": "22.4px",
                  "letterSpacing": 0,
                  "color": "rgba(243,234,240,1.0)"
                 },
                 "kind": "text",
                 "text": "Delivered"
                }
               ]
              },
              {
               "id": "73:1211",
               "name": "Data",
               "style": {
                "width": 100.29,
                "height": 84.8,
                "left": 341.32,
                "top": 0,
                "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
               },
               "children": [
                {
                 "id": "73:1212",
                 "name": "Text",
                 "style": {
                  "width": 21.89,
                  "height": 23.0,
                  "left": 10.0,
                  "top": 30.7,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 14.0,
                  "fontWeight": 400,
                  "lineHeight": "22.4px",
                  "letterSpacing": 0,
                  "color": "rgba(243,234,240,1.0)"
                 },
                 "kind": "text",
                 "text": "Yes"
                }
               ]
              },
              {
               "id": "73:1213",
               "name": "Data",
               "style": {
                "width": 94.31,
                "height": 84.8,
                "left": 441.61,
                "top": 0,
                "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
               },
               "children": [
                {
                 "id": "73:1214",
                 "name": "Text",
                 "style": {
                  "width": 21.89,
                  "height": 23.0,
                  "left": 10.0,
                  "top": 30.7,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 14.0,
                  "fontWeight": 400,
                  "lineHeight": "22.4px",
                  "letterSpacing": 0,
                  "color": "rgba(243,234,240,1.0)"
                 },
                 "kind": "text",
                 "text": "Yes"
                }
               ]
              },
              {
               "id": "73:1215",
               "name": "Data",
               "style": {
                "width": 110.64,
                "height": 84.8,
                "left": 535.92,
                "top": 0,
                "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
               },
               "children": [
                {
                 "id": "73:1216",
                 "name": "Text",
                 "style": {
                  "width": 17.99,
                  "height": 23.0,
                  "left": 10.0,
                  "top": 30.7,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 14.0,
                  "fontWeight": 400,
                  "lineHeight": "22.4px",
                  "letterSpacing": 0,
                  "color": "rgba(243,234,240,1.0)"
                 },
                 "kind": "text",
                 "text": "No"
                }
               ]
              },
              {
               "id": "73:1217",
               "name": "Data",
               "style": {
                "width": 170.13,
                "height": 84.8,
                "left": 646.56,
                "top": 0,
                "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
               },
               "children": [
                {
                 "id": "73:1218",
                 "name": "Text",
                 "style": {
                  "width": 29.14,
                  "height": 23.0,
                  "left": 10.0,
                  "top": 14.7,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 14.0,
                  "fontWeight": 400,
                  "lineHeight": "22.4px",
                  "letterSpacing": 0,
                  "color": "rgba(243,234,240,1.0)"
                 },
                 "kind": "text",
                 "text": "50%"
                },
                {
                 "id": "73:1219",
                 "name": "Progressbar - Progress",
                 "style": {
                  "width": 150.13,
                  "height": 6.0,
                  "left": 10.0,
                  "top": 47.4,
                  "background": "rgba(255,255,255,0.047)",
                  "borderRadius": "8.0px 8.0px 8.0px 8.0px",
                  "overflow": "hidden"
                 },
                 "children": [
                  {
                   "id": "73:1220",
                   "name": "Gradient",
                   "style": {
                    "width": 75.06,
                    "height": 6.0,
                    "left": 0,
                    "top": 0,
                    "background": "linear-gradient(90.0deg, rgba(120,25,57,1.0) 0%, rgba(186,122,154,1.0) 100.0%)",
                    "borderRadius": "8.0px 8.0px 8.0px 8.0px"
                   },
                   "children": []
                  }
                 ]
                }
               ]
              },
              {
               "id": "73:1221",
               "name": "Data",
               "style": {
                "width": 196.74,
                "height": 84.8,
                "left": 816.69,
                "top": 0,
                "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
               },
               "children": [
                {
                 "id": "73:1222",
                 "name": "Text",
                 "style": {
                  "width": 107.21,
                  "height": 23.0,
                  "left": 10.0,
                  "top": 30.7,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 14.0,
                  "fontWeight": 400,
                  "lineHeight": "22.4px",
                  "letterSpacing": 0,
                  "color": "rgba(243,234,240,1.0)"
                 },
                 "kind": "text",
                 "text": "Needs follow-up"
                }
               ]
              },
              {
               "id": "73:1223",
               "name": "Data",
               "style": {
                "width": 125.78,
                "height": 84.8,
                "left": 1013.43,
                "top": 0,
                "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
               },
               "children": [
                {
                 "id": "73:1224",
                 "name": "Button",
                 "style": {
                  "width": 61.29,
                  "height": 33.6,
                  "left": 10.0,
                  "top": 25.4,
                  "background": "rgba(255,255,255,0.016)",
                  "borderRadius": "22.0px 22.0px 22.0px 22.0px",
                  "border": "1.0px solid rgba(255,255,255,0.133)"
                 },
                 "kind": "action",
                 "label": "Details",
                 "context": "Details",
                 "children": [
                  {
                   "id": "73:1225",
                   "name": "Text",
                   "style": {
                    "width": 37.69,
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
                   "text": "Details"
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
         "id": "73:1226",
         "name": "Section",
         "style": {
          "width": 1188.8,
          "height": 424.3,
          "left": 0,
          "top": 655.7,
          "background": "linear-gradient(116.755deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
          "borderRadius": "18.0px 18.0px 18.0px 18.0px",
          "border": "1.0px solid rgba(255,255,255,0.094)",
          "backdropFilter": "blur(18.0px)",
          "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
         },
         "kind": "section",
         "children": [
          {
           "id": "73:1227",
           "name": "Container",
           "style": {
            "width": 1139.2,
            "height": 25.5,
            "left": 24.8,
            "top": 28.4
           },
           "children": [
            {
             "id": "73:1228",
             "name": "Heading 2",
             "style": {
              "width": 1139.2,
              "height": 26.0,
              "left": 0,
              "top": -0.55
             },
             "kind": "heading",
             "level": 2,
             "children": [
              {
               "id": "73:1229",
               "name": "Campaign setup",
               "style": {
                "width": 1139.2,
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
               "text": "Campaign setup"
              }
             ]
            }
           ]
          },
          {
           "id": "73:1230",
           "name": "Container",
           "style": {
            "width": 1139.2,
            "height": 164.0,
            "left": 24.8,
            "top": 69.9
           },
           "children": [
            {
             "id": "73:1231",
             "name": "Container",
             "style": {
              "width": 558.6,
              "height": 159.0,
              "left": 0,
              "top": 5.0
             },
             "children": [
              {
               "id": "73:1232",
               "name": "Container",
               "style": {
                "width": 558.6,
                "height": 57.0,
                "left": 0,
                "top": 15.0
               },
               "children": [
                {
                 "id": "73:1233",
                 "name": "Scenario Invoice payment request",
                 "style": {
                  "width": 558.6,
                  "height": 57.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 15.0,
                  "fontWeight": 600,
                  "lineHeight": "28.5px",
                  "letterSpacing": 0,
                  "color": "rgba(186,163,178,1.0)"
                 },
                 "kind": "text",
                 "text": "Scenario\nInvoice payment request",
                 "lines": [
                  {
                   "text": "Scenario",
                   "x": 0,
                   "y": -0.0,
                   "h": 28.5
                  },
                  {
                   "text": "Invoice payment request",
                   "x": 0,
                   "y": 28.5,
                   "h": 28.5
                  }
                 ]
                }
               ]
              },
              {
               "id": "73:1234",
               "name": "Container",
               "style": {
                "width": 558.6,
                "height": 57.0,
                "left": 0,
                "top": 87.0
               },
               "children": [
                {
                 "id": "73:1235",
                 "name": "Target group Finance",
                 "style": {
                  "width": 558.6,
                  "height": 57.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 15.0,
                  "fontWeight": 600,
                  "lineHeight": "28.5px",
                  "letterSpacing": 0,
                  "color": "rgba(186,163,178,1.0)"
                 },
                 "kind": "text",
                 "text": "Target group\nFinance",
                 "lines": [
                  {
                   "text": "Target group",
                   "x": 0,
                   "y": -0.0,
                   "h": 28.5
                  },
                  {
                   "text": "Finance",
                   "x": 0,
                   "y": 28.5,
                   "h": 28.5
                  }
                 ]
                }
               ]
              }
             ]
            },
            {
             "id": "73:1236",
             "name": "Container",
             "style": {
              "width": 558.6,
              "height": 159.0,
              "left": 580.6,
              "top": 5.0
             },
             "children": [
              {
               "id": "73:1237",
               "name": "Container",
               "style": {
                "width": 558.6,
                "height": 57.0,
                "left": 0,
                "top": 15.0
               },
               "children": [
                {
                 "id": "73:1238",
                 "name": "Sending window 12 Nov 2026 — 27 Nov 2026",
                 "style": {
                  "width": 558.6,
                  "height": 57.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 15.0,
                  "fontWeight": 600,
                  "lineHeight": "28.5px",
                  "letterSpacing": 0,
                  "color": "rgba(186,163,178,1.0)"
                 },
                 "kind": "text",
                 "text": "Sending window\n12 Nov 2026 — 27 Nov 2026",
                 "lines": [
                  {
                   "text": "Sending window",
                   "x": 0,
                   "y": -0.0,
                   "h": 28.5
                  },
                  {
                   "text": "12 Nov 2026 — 27 Nov 2026",
                   "x": 0,
                   "y": 28.5,
                   "h": 28.5
                  }
                 ]
                }
               ]
              },
              {
               "id": "73:1239",
               "name": "Container",
               "style": {
                "width": 558.6,
                "height": 57.0,
                "left": 0,
                "top": 87.0
               },
               "children": [
                {
                 "id": "73:1240",
                 "name": "Follow-up module Invoice fraud essentials",
                 "style": {
                  "width": 558.6,
                  "height": 57.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 15.0,
                  "fontWeight": 600,
                  "lineHeight": "28.5px",
                  "letterSpacing": 0,
                  "color": "rgba(186,163,178,1.0)"
                 },
                 "kind": "text",
                 "text": "Follow-up module\nInvoice fraud essentials",
                 "lines": [
                  {
                   "text": "Follow-up module",
                   "x": 0,
                   "y": -0.0,
                   "h": 28.5
                  },
                  {
                   "text": "Invoice fraud essentials",
                   "x": 0,
                   "y": 28.5,
                   "h": 28.5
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
           "id": "73:1241",
           "name": "Background",
           "style": {
            "width": 1139.2,
            "height": 133.6,
            "left": 24.8,
            "top": 249.9,
            "background": "rgba(249,246,248,1.0)",
            "borderRadius": "16.0px 16.0px 16.0px 16.0px"
           },
           "children": [
            {
             "id": "73:1242",
             "name": "Border",
             "style": {
              "width": 1091.2,
              "height": 41.6,
              "left": 24.0,
              "top": 46.0,
              "borderRadius": "13.0px 13.0px 13.0px 13.0px",
              "border": "1.0px solid rgba(225,207,216,1.0)"
             },
             "children": []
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
     "id": "73:1243",
     "name": "Footer",
     "style": {
      "width": 1203.8,
      "height": 50.8,
      "left": 0,
      "top": 1231.3,
      "borderTop": "0.8px solid rgba(255,255,255,0.094)"
     },
     "kind": "footer",
     "children": [
      {
       "id": "73:1244",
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
       "id": "73:1245",
       "name": "Container",
       "style": {
        "width": 244.58,
        "height": 18.0,
        "left": 959.21,
        "top": 16.8
       },
       "children": [
        {
         "id": "73:1246",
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
   "id": "73:1247",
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
     "id": "73:1248",
     "name": "Link:margin",
     "style": {
      "width": 212.4,
      "height": 72.0,
      "left": 18.8,
      "top": 25.8
     },
     "children": [
      {
       "id": "73:1249",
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
         "id": "73:1250",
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
         "id": "73:1251",
         "name": "Strong",
         "style": {
          "width": 122.44,
          "height": 37.0,
          "left": 53.0,
          "top": 3.5
         },
         "children": [
          {
           "id": "73:1252",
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
     "id": "73:1253",
     "name": "Margin",
     "style": {
      "width": 212.4,
      "height": 34.0,
      "left": 18.8,
      "top": 97.8
     },
     "children": [
      {
       "id": "73:1254",
       "name": "Container",
       "style": {
        "width": 188.4,
        "height": 16.0,
        "left": 12.0,
        "top": 0
       },
       "children": [
        {
         "id": "73:1255",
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
     "id": "73:1256",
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
       "id": "73:1257",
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
         "id": "73:1258",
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
       "id": "73:1259",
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
         "id": "73:1260",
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
       "id": "73:1261",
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
         "id": "73:1262",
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
       "id": "73:1263",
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
         "id": "73:1264",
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
       "id": "73:1265",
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
         "id": "73:1266",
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
       "id": "73:1267",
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
         "id": "73:1268",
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
         "id": "73:1269",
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
           "id": "73:1270",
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
       "id": "73:1271",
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
         "id": "73:1272",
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
       "id": "73:1273",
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
         "id": "73:1274",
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
     "id": "73:1275",
     "name": "Button:margin",
     "style": {
      "width": 212.4,
      "height": 71.8,
      "left": 18.8,
      "top": 552.0
     },
     "children": [
      {
       "id": "73:1276",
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
         "id": "73:1277",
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
 "id": 19,
 "name": "Campaigns - board - paused",
 "path": "/security/campaigns/paused",
 "dialog": false,
 "width": 1512.8,
 "height": 1281.7
};
export default function PausedCampaign(props) {
  return <DesignScreen design={design} meta={meta} {...props} />;
}
