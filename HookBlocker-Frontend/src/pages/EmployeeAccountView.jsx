import React from "react";
import { DesignScreen } from "../components/DesignScreen.jsx";

// Original Figma geometry, text and styling for this screen.
export const design = {
 "id": "69:367",
 "name": "Employee & access - view",
 "style": {
  "width": 1520.8,
  "height": 806.0,
  "background": "linear-gradient(rgba(9,9,9,1.0), rgba(9,9,9,1.0)), rgba(255,255,255,1.0)"
 },
 "children": [
  {
   "id": "69:368",
   "name": "Gradient",
   "style": {
    "width": 1520.8,
    "height": 673.6,
    "left": 0,
    "top": 0,
    "background": "radial-gradient(ellipse 21.042% 13.361% at 58.0% -2.672%, rgba(244,208,223,0.5) 0%, rgba(120,25,57,0.19) 40.0%, rgba(120,25,57,0.0) 78.0%), radial-gradient(ellipse 49.974% 48.99% at 58.0% -6.681%, rgba(120,25,57,0.376) 0%, rgba(120,25,57,0.0) 72.0%)"
   },
   "children": []
  },
  {
   "id": "69:369",
   "name": "Container",
   "style": {
    "width": 1236.8,
    "height": 806.0,
    "left": 284.0,
    "top": 0
   },
   "children": [
    {
     "id": "69:370",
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
       "id": "69:371",
       "name": "Paragraph",
       "style": {
        "width": 145.15,
        "height": 20.0,
        "left": 23.8,
        "top": 23.5
       },
       "children": [
        {
         "id": "69:372",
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
         "id": "69:373",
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
         "id": "69:374",
         "name": "Text",
         "style": {
          "width": 57.24,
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
         "text": "Employee"
        }
       ]
      },
      {
       "id": "69:375",
       "name": "Container",
       "style": {
        "width": 90.0,
        "height": 36.0,
        "left": 1086.0,
        "top": 15.5
       },
       "children": [
        {
         "id": "69:376",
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
         "context": "Sa",
         "href": "http://localhost:3000/security/notifications/",
         "children": [
          {
           "id": "69:377",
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
             "id": "69:378",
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
         "id": "69:379",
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
         "context": "Sa",
         "children": [
          {
           "id": "69:380",
           "name": "Text",
           "style": {
            "width": 13.5,
            "height": 20.0,
            "left": 11.25,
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
           "text": "Sa"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "id": "69:381",
     "name": "Main",
     "style": {
      "width": 1236.8,
      "height": 672.3,
      "left": 0,
      "top": 84.15
     },
     "kind": "main",
     "children": [
      {
       "id": "69:382",
       "name": "Container",
       "style": {
        "width": 1196.8,
        "height": 604.3,
        "left": 14.0,
        "top": 30.0
       },
       "children": [
        {
         "id": "69:383",
         "name": "Container",
         "style": {
          "width": 1196.8,
          "height": 106.6,
          "left": 0,
          "top": 0
         },
         "children": [
          {
           "id": "69:384",
           "name": "Container",
           "style": {
            "width": 313.91,
            "height": 106.6,
            "left": 0,
            "top": 0
           },
           "children": [
            {
             "id": "69:385",
             "name": "Container",
             "style": {
              "width": 313.91,
              "height": 19.7,
              "left": 0,
              "top": -0.7
             },
             "children": [
              {
               "id": "69:386",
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
             "id": "69:387",
             "name": "Heading 1",
             "style": {
              "width": 313.91,
              "height": 48.0,
              "left": 0,
              "top": 25.0
             },
             "kind": "heading",
             "level": 1,
             "children": [
              {
               "id": "69:388",
               "name": "Text",
               "style": {
                "width": 313.91,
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
               "text": "Security administrator"
              }
             ]
            },
            {
             "id": "69:389",
             "name": "Container",
             "style": {
              "width": 313.91,
              "height": 27.0,
              "left": 0,
              "top": 79.3
             },
             "children": [
              {
               "id": "69:390",
               "name": "Text",
               "style": {
                "width": 124.39,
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
               "text": "lrawhi@gmail.com ·"
              }
             ]
            }
           ]
          },
          {
           "id": "69:391",
           "name": "Link",
           "style": {
            "width": 107.67,
            "height": 41.6,
            "left": 1089.13,
            "top": 32.5,
            "background": "rgba(255,255,255,0.016)",
            "borderRadius": "22.0px 22.0px 22.0px 22.0px",
            "border": "1.0px solid rgba(255,255,255,0.133)"
           },
           "kind": "action",
           "label": "All accounts",
           "context": "HOOK BLOCKER WORKSPACE Security administrator lrawhi@gmail.com · All accounts",
           "children": [
            {
             "id": "69:392",
             "name": "Text",
             "style": {
              "width": 74.07,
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
             "text": "All accounts"
            }
           ]
          }
         ]
        },
        {
         "id": "69:393",
         "name": "Container",
         "style": {
          "width": 1196.8,
          "height": 144.0,
          "left": 0,
          "top": 128.6
         },
         "children": [
          {
           "id": "69:394",
           "name": "Section",
           "style": {
            "width": 289.45,
            "height": 139.0,
            "left": 0,
            "top": 5.0,
            "background": "linear-gradient(124.049deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "69:395",
             "name": "Container",
             "style": {
              "width": 249.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "69:396",
               "name": "Assigned role",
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
               "text": "Assigned role"
              }
             ]
            },
            {
             "id": "69:397",
             "name": "Strong",
             "style": {
              "width": 249.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "69:398",
               "name": "Security Team",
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
               "text": "Security Team"
              }
             ]
            },
            {
             "id": "69:399",
             "name": "Small",
             "style": {
              "width": 249.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "69:400",
               "name": "Determines portal access",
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
               "text": "Determines portal access"
              }
             ]
            }
           ]
          },
          {
           "id": "69:401",
           "name": "Section",
           "style": {
            "width": 289.45,
            "height": 139.0,
            "left": 302.45,
            "top": 5.0,
            "background": "linear-gradient(124.049deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "69:402",
             "name": "Container",
             "style": {
              "width": 249.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "69:403",
               "name": "Awareness",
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
               "text": "Awareness"
              }
             ]
            },
            {
             "id": "69:404",
             "name": "Strong",
             "style": {
              "width": 249.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "69:405",
               "name": "—",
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
               "text": "—"
              }
             ]
            },
            {
             "id": "69:406",
             "name": "Small",
             "style": {
              "width": 249.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "69:407",
               "name": "Illustrative baseline",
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
               "text": "Illustrative baseline"
              }
             ]
            }
           ]
          },
          {
           "id": "69:408",
           "name": "Section",
           "style": {
            "width": 289.45,
            "height": 139.0,
            "left": 604.9,
            "top": 5.0,
            "background": "linear-gradient(124.049deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "69:409",
             "name": "Container",
             "style": {
              "width": 249.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "69:410",
               "name": "Learning assignments",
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
               "text": "Learning assignments"
              }
             ]
            },
            {
             "id": "69:411",
             "name": "Strong",
             "style": {
              "width": 249.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "69:412",
               "name": "0",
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
               "text": "0"
              }
             ]
            },
            {
             "id": "69:413",
             "name": "Small",
             "style": {
              "width": 249.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "69:414",
               "name": "Security manages training",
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
               "text": "Security manages training"
              }
             ]
            }
           ]
          },
          {
           "id": "69:415",
           "name": "Section",
           "style": {
            "width": 289.45,
            "height": 139.0,
            "left": 907.35,
            "top": 5.0,
            "background": "linear-gradient(124.049deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "69:416",
             "name": "Container",
             "style": {
              "width": 249.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "69:417",
               "name": "Account access",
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
               "text": "Account access"
              }
             ]
            },
            {
             "id": "69:418",
             "name": "Strong",
             "style": {
              "width": 249.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "69:419",
               "name": "Active",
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
               "text": "Active"
              }
             ]
            },
            {
             "id": "69:420",
             "name": "Small",
             "style": {
              "width": 249.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "69:421",
               "name": "Registered work account",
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
               "text": "Registered work account"
              }
             ]
            }
           ]
          }
         ]
        },
        {
         "id": "69:422",
         "name": "Container",
         "style": {
          "width": 1196.8,
          "height": 284.1,
          "left": 0,
          "top": 294.6
         },
         "children": [
          {
           "id": "69:423",
           "name": "Section",
           "style": {
            "width": 587.4,
            "height": 283.5,
            "left": 0,
            "top": 0,
            "background": "linear-gradient(124.509deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "69:424",
             "name": "Container",
             "style": {
              "width": 537.8,
              "height": 25.5,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "69:425",
               "name": "Heading 2",
               "style": {
                "width": 537.8,
                "height": 26.0,
                "left": 0,
                "top": -0.55
               },
               "kind": "heading",
               "level": 2,
               "children": [
                {
                 "id": "69:426",
                 "name": "Learning assignments",
                 "style": {
                  "width": 537.8,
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
                 "text": "Learning assignments"
                }
               ]
              }
             ]
            },
            {
             "id": "69:427",
             "name": "Heading 3",
             "style": {
              "width": 501.8,
              "height": 26.0,
              "left": 42.8,
              "top": 105.7
             },
             "kind": "heading",
             "level": 3,
             "children": [
              {
               "id": "69:428",
               "name": "Text",
               "style": {
                "width": 196.96,
                "height": 26.0,
                "left": 152.42,
                "top": 0,
                "fontFamily": "Manrope, Arial, sans-serif",
                "fontSize": 17.0,
                "fontWeight": 500,
                "lineHeight": "25.5px",
                "letterSpacing": 0,
                "textAlign": "center",
                "color": "rgba(209,173,196,1.0)"
               },
               "kind": "text",
               "text": "No training assigned yet."
              }
             ]
            }
           ]
          },
          {
           "id": "69:429",
           "name": "Section",
           "style": {
            "width": 587.4,
            "height": 284.1,
            "left": 609.4,
            "top": 0,
            "background": "linear-gradient(124.509deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "69:430",
             "name": "Container",
             "style": {
              "width": 537.8,
              "height": 25.5,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "69:431",
               "name": "Heading 2",
               "style": {
                "width": 537.8,
                "height": 26.0,
                "left": 0,
                "top": -0.55
               },
               "kind": "heading",
               "level": 2,
               "children": [
                {
                 "id": "69:432",
                 "name": "Access & responsibilities",
                 "style": {
                  "width": 537.8,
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
                 "text": "Access & responsibilities"
                }
               ]
              }
             ]
            },
            {
             "id": "69:433",
             "name": "Container",
             "style": {
              "width": 537.8,
              "height": 63.0,
              "left": 24.8,
              "top": 65.3
             },
             "children": [
              {
               "id": "69:434",
               "name": "Work email lrawhi@gmail.com",
               "style": {
                "width": 537.8,
                "height": 57.0,
                "left": 0,
                "top": 6.0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 15.0,
                "fontWeight": 600,
                "lineHeight": "28.5px",
                "letterSpacing": 0,
                "color": "rgba(186,163,178,1.0)"
               },
               "kind": "text",
               "text": "Work email\nlrawhi@gmail.com",
               "lines": [
                {
                 "text": "Work email",
                 "x": 0,
                 "y": -0.0,
                 "h": 28.5
                },
                {
                 "text": "lrawhi@gmail.com",
                 "x": 0,
                 "y": 28.5,
                 "h": 28.5
                }
               ]
              }
             ]
            },
            {
             "id": "69:435",
             "name": "Container",
             "style": {
              "width": 537.8,
              "height": 29.0,
              "left": 24.8,
              "top": 143.3
             },
             "children": [
              {
               "id": "69:436",
               "name": "Department",
               "style": {
                "width": 537.8,
                "height": 29.0,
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
               "text": "Department"
              }
             ]
            },
            {
             "id": "69:437",
             "name": "Container",
             "style": {
              "width": 537.8,
              "height": 57.0,
              "left": 24.8,
              "top": 187.3
             },
             "children": [
              {
               "id": "69:438",
               "name": "Role Security Team",
               "style": {
                "width": 537.8,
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
               "text": "Role\nSecurity Team",
               "lines": [
                {
                 "text": "Role",
                 "x": 0,
                 "y": -0.0,
                 "h": 28.5
                },
                {
                 "text": "Security Team",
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
        }
       ]
      }
     ]
    },
    {
     "id": "69:439",
     "name": "Footer",
     "style": {
      "width": 1211.8,
      "height": 50.8,
      "left": 0,
      "top": 755.6,
      "borderTop": "0.8px solid rgba(255,255,255,0.094)"
     },
     "kind": "footer",
     "children": [
      {
       "id": "69:440",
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
       "id": "69:441",
       "name": "Container",
       "style": {
        "width": 244.58,
        "height": 18.0,
        "left": 967.21,
        "top": 16.8
       },
       "children": [
        {
         "id": "69:442",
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
   "id": "69:443",
   "name": "Aside",
   "style": {
    "width": 250.0,
    "height": 669.4,
    "left": 18.0,
    "top": 18.0,
    "background": "linear-gradient(169.678deg, rgba(36,21,29,0.91) 0%, rgba(14,11,14,0.93) 100.0%)",
    "borderRadius": "20.0px 20.0px 20.0px 20.0px",
    "border": "1.0px solid rgba(255,255,255,0.094)",
    "backdropFilter": "blur(24.0px)",
    "boxShadow": "0px 20.0px 60.0px 0px rgba(0,0,0,0.2)"
   },
   "kind": "sidebar",
   "children": [
    {
     "id": "69:444",
     "name": "Link:margin",
     "style": {
      "width": 212.4,
      "height": 72.0,
      "left": 18.8,
      "top": 25.8
     },
     "children": [
      {
       "id": "69:445",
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
         "id": "69:446",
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
         "id": "69:447",
         "name": "Strong",
         "style": {
          "width": 122.44,
          "height": 37.0,
          "left": 53.0,
          "top": 3.5
         },
         "children": [
          {
           "id": "69:448",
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
     "id": "69:449",
     "name": "Margin",
     "style": {
      "width": 212.4,
      "height": 34.0,
      "left": 18.8,
      "top": 97.8
     },
     "children": [
      {
       "id": "69:450",
       "name": "Container",
       "style": {
        "width": 188.4,
        "height": 16.0,
        "left": 12.0,
        "top": 0
       },
       "children": [
        {
         "id": "69:451",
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
     "id": "69:452",
     "name": "Nav - Workspace navigation",
     "style": {
      "width": 212.4,
      "height": 473.6,
      "left": 18.8,
      "top": 131.8
     },
     "kind": "nav",
     "children": [
      {
       "id": "69:453",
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
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 0 Sender investigation AI Comparison Email Settings",
       "children": [
        {
         "id": "69:454",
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
       "id": "69:455",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 53.4,
        "background": "linear-gradient(97.189deg, rgba(120,25,57,1.0) 0%, rgba(77,20,40,1.0) 100.0%)",
        "borderRadius": "24.0px 24.0px 24.0px 24.0px",
        "boxShadow": "inset 0px 1.0px 0px 0px rgba(234,196,210,0.1)"
       },
       "kind": "action",
       "label": "Employees & access",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 0 Sender investigation AI Comparison Email Settings",
       "children": [
        {
         "id": "69:456",
         "name": "Text",
         "style": {
          "width": 133.44,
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
         "text": "Employees & access"
        }
       ]
      },
      {
       "id": "69:457",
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
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 0 Sender investigation AI Comparison Email Settings",
       "children": [
        {
         "id": "69:458",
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
       "id": "69:459",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 160.2,
        "borderRadius": "24.0px 24.0px 24.0px 24.0px"
       },
       "kind": "action",
       "label": "Campaigns",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 0 Sender investigation AI Comparison Email Settings",
       "children": [
        {
         "id": "69:460",
         "name": "Text",
         "style": {
          "width": 72.76,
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
         "text": "Campaigns"
        }
       ]
      },
      {
       "id": "69:461",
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
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 0 Sender investigation AI Comparison Email Settings",
       "children": [
        {
         "id": "69:462",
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
       "id": "69:463",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 267.0,
        "borderRadius": "24.0px 24.0px 24.0px 24.0px"
       },
       "kind": "action",
       "label": "AI Security Center 0",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 0 Sender investigation AI Comparison Email Settings",
       "href": "http://localhost:3000/security/ai/",
       "children": [
        {
         "id": "69:464",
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
         "id": "69:465",
         "name": "Overlay",
         "style": {
          "width": 19.52,
          "height": 20.0,
          "left": 179.88,
          "top": 13.2,
          "background": "rgba(255,255,255,0.094)",
          "borderRadius": "5.0px 5.0px 5.0px 5.0px"
         },
         "children": [
          {
           "id": "69:466",
           "name": "Text",
           "style": {
            "width": 7.52,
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
           "text": "0"
          }
         ]
        }
       ]
      },
      {
       "id": "69:467",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 320.4,
        "borderRadius": "24.0px 24.0px 24.0px 24.0px"
       },
       "kind": "action",
       "label": "Sender investigation",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 0 Sender investigation AI Comparison Email Settings",
       "children": [
        {
         "id": "69:468",
         "name": "Text",
         "style": {
          "width": 131.99,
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
         "text": "Sender investigation"
        }
       ]
      },
      {
       "id": "69:469",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 373.8,
        "borderRadius": "24.0px 24.0px 24.0px 24.0px"
       },
       "kind": "action",
       "label": "AI Comparison",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 0 Sender investigation AI Comparison Email Settings",
       "children": [
        {
         "id": "69:470",
         "name": "Text",
         "style": {
          "width": 95.41,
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
         "text": "AI Comparison"
        }
       ]
      },
      {
       "id": "69:471",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 427.2,
        "borderRadius": "24.0px 24.0px 24.0px 24.0px"
       },
       "kind": "action",
       "label": "Email Settings",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 0 Sender investigation AI Comparison Email Settings",
       "children": [
        {
         "id": "69:472",
         "name": "Text",
         "style": {
          "width": 91.27,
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
         "text": "Email Settings"
        }
       ]
      }
     ]
    },
    {
     "id": "69:473",
     "name": "Button",
     "style": {
      "width": 212.4,
      "height": 46.0,
      "left": 18.8,
      "top": 605.4,
      "background": "rgba(255,255,255,0.016)",
      "borderRadius": "22.0px 22.0px 22.0px 22.0px",
      "border": "1.0px solid rgba(255,255,255,0.094)"
     },
     "kind": "action",
     "label": "Sign out",
     "context": "hookblocker SECURITY TEAM PORTAL Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 0 Sender investigation AI Comparison Email Settings Sign out",
     "children": [
      {
       "id": "69:474",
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
};
export const meta = {
 "id": 8,
 "name": "Employee & access - view",
 "path": "/security/accounts/view",
 "dialog": false,
 "width": 1520.8,
 "height": 806.0
};
export default function EmployeeAccountView(props) {
  return <DesignScreen design={design} meta={meta} {...props} />;
}
