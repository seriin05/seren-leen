import React from "react";
import { DesignScreen } from "../components/DesignScreen.jsx";

// Original Figma geometry, text and styling for this screen.
export const design = {
 "id": "76:400",
 "name": "Team Dashboard",
 "style": {
  "width": 1520.8,
  "height": 1652.0,
  "background": "linear-gradient(rgba(9,9,9,1.0), rgba(9,9,9,1.0)), rgba(255,255,255,1.0)"
 },
 "children": [
  {
   "id": "76:401",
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
   "id": "76:402",
   "name": "Container",
   "style": {
    "width": 1236.8,
    "height": 1652.0,
    "left": 284.0,
    "top": 0
   },
   "children": [
    {
     "id": "76:403",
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
       "id": "76:404",
       "name": "Paragraph",
       "style": {
        "width": 184.6,
        "height": 20.0,
        "left": 23.8,
        "top": 23.5
       },
       "children": [
        {
         "id": "76:405",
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
         "id": "76:406",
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
         "id": "76:407",
         "name": "Text",
         "style": {
          "width": 96.69,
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
         "text": "Team Dashboard"
        }
       ]
      },
      {
       "id": "76:408",
       "name": "Container",
       "style": {
        "width": 90.0,
        "height": 36.0,
        "left": 1086.0,
        "top": 15.5
       },
       "children": [
        {
         "id": "76:409",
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
         "context": "DM",
         "href": "http://localhost:3000/manager/notifications/",
         "children": [
          {
           "id": "76:410",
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
             "id": "76:411",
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
         "id": "76:412",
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
         "context": "DM",
         "children": [
          {
           "id": "76:413",
           "name": "Text",
           "style": {
            "width": 18.35,
            "height": 20.0,
            "left": 8.825,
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
           "text": "DM"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "id": "76:414",
     "name": "Main",
     "style": {
      "width": 1236.8,
      "height": 1517.8,
      "left": 0,
      "top": 84.4
     },
     "kind": "main",
     "children": [
      {
       "id": "76:415",
       "name": "Container",
       "style": {
        "width": 1196.8,
        "height": 1449.8,
        "left": 14.0,
        "top": 30.0
       },
       "children": [
        {
         "id": "76:416",
         "name": "Container",
         "style": {
          "width": 1196.8,
          "height": 106.6,
          "left": 0,
          "top": 0
         },
         "children": [
          {
           "id": "76:417",
           "name": "Container",
           "style": {
            "width": 405.58,
            "height": 106.7,
            "left": 0,
            "top": -0.4
           },
           "children": [
            {
             "id": "76:418",
             "name": "Container",
             "style": {
              "width": 405.58,
              "height": 19.7,
              "left": 0,
              "top": 0
             },
             "children": [
              {
               "id": "76:419",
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
             "id": "76:420",
             "name": "Heading 1",
             "style": {
              "width": 405.58,
              "height": 48.0,
              "left": 0,
              "top": 25.7
             },
             "kind": "heading",
             "level": 1,
             "children": [
              {
               "id": "76:421",
               "name": "Text",
               "style": {
                "width": 234.1,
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
               "text": "Team dashboard"
              }
             ]
            },
            {
             "id": "76:422",
             "name": "Container",
             "style": {
              "width": 405.58,
              "height": 27.0,
              "left": 0,
              "top": 79.7
             },
             "children": [
              {
               "id": "76:423",
               "name": "Text",
               "style": {
                "width": 405.58,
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
               "text": "Engineering · A read-only view of awareness and improvement."
              }
             ]
            }
           ]
          }
         ]
        },
        {
         "id": "76:424",
         "name": "Container",
         "style": {
          "width": 1196.8,
          "height": 144.0,
          "left": 0,
          "top": 128.6
         },
         "children": [
          {
           "id": "76:425",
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
             "id": "76:426",
             "name": "Container",
             "style": {
              "width": 249.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "76:427",
               "name": "Team members",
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
               "text": "Team members"
              }
             ]
            },
            {
             "id": "76:428",
             "name": "Strong",
             "style": {
              "width": 249.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "76:429",
               "name": "2",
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
               "text": "2"
              }
             ]
            },
            {
             "id": "76:430",
             "name": "Small",
             "style": {
              "width": 249.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "76:431",
               "name": "Employees in your department",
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
               "text": "Employees in your department"
              }
             ]
            }
           ]
          },
          {
           "id": "76:432",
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
             "id": "76:433",
             "name": "Container",
             "style": {
              "width": 249.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "76:434",
               "name": "Average awareness",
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
               "text": "Average awareness"
              }
             ]
            },
            {
             "id": "76:435",
             "name": "Strong",
             "style": {
              "width": 249.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "76:436",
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
             "id": "76:437",
             "name": "Small",
             "style": {
              "width": 249.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "76:438",
               "name": "Recorded training results",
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
               "text": "Recorded training results"
              }
             ]
            }
           ]
          },
          {
           "id": "76:439",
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
             "id": "76:440",
             "name": "Container",
             "style": {
              "width": 249.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "76:441",
               "name": "Simulation reporting",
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
               "text": "Simulation reporting"
              }
             ]
            },
            {
             "id": "76:442",
             "name": "Strong",
             "style": {
              "width": 249.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "76:443",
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
             "id": "76:444",
             "name": "Small",
             "style": {
              "width": 249.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "76:445",
               "name": "Reported / delivered",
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
               "text": "Reported / delivered"
              }
             ]
            }
           ]
          },
          {
           "id": "76:446",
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
             "id": "76:447",
             "name": "Container",
             "style": {
              "width": 249.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "76:448",
               "name": "Simulation click rate",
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
               "text": "Simulation click rate"
              }
             ]
            },
            {
             "id": "76:449",
             "name": "Strong",
             "style": {
              "width": 249.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "76:450",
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
             "id": "76:451",
             "name": "Small",
             "style": {
              "width": 249.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "76:452",
               "name": "Clicked / delivered",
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
               "text": "Clicked / delivered"
              }
             ]
            }
           ]
          }
         ]
        },
        {
         "id": "76:453",
         "name": "Background+Border+Shadow",
         "style": {
          "width": 1196.8,
          "height": 1155.2,
          "left": 0,
          "top": 294.6,
          "background": "linear-gradient(133.985deg, rgba(38,18,30,0.5) 0%, rgba(7,7,8,0.663) 100.0%)",
          "borderRadius": "25.0px 25.0px 25.0px 25.0px",
          "border": "1.0px solid rgba(255,255,255,0.1)",
          "boxShadow": "inset 0px 1.0px 0px 1.0px rgba(242,181,221,0.075), 0px 18.0px 65.0px 0px rgba(0,0,0,0.2)"
         },
         "children": [
          {
           "id": "76:454",
           "name": "Section",
           "style": {
            "width": 680.533,
            "height": 345.4,
            "left": 10.8,
            "top": 10.8,
            "background": "linear-gradient(126.119deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "17.0px 17.0px 17.0px 17.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "76:455",
             "name": "Container",
             "style": {
              "width": 636.933,
              "height": 29.6,
              "left": 21.8,
              "top": 21.8
             },
             "children": [
              {
               "id": "76:456",
               "name": "Heading 2",
               "style": {
                "width": 232.93,
                "height": 25.5,
                "left": 0,
                "top": 2.05
               },
               "kind": "heading",
               "level": 2,
               "children": [
                {
                 "id": "76:457",
                 "name": "Text",
                 "style": {
                  "width": 232.93,
                  "height": 26.0,
                  "left": 0,
                  "top": -0.6,
                  "fontFamily": "Manrope, Arial, sans-serif",
                  "fontSize": 17.0,
                  "fontWeight": 500,
                  "lineHeight": "25.5px",
                  "letterSpacing": -0.3,
                  "color": "rgba(243,234,240,1.0)"
                 },
                 "kind": "text",
                 "text": "Team awareness improvement"
                }
               ]
              },
              {
               "id": "76:458",
               "name": "Overlay+Border",
               "style": {
                "width": 147.26,
                "height": 29.6,
                "left": 489.673,
                "top": 0,
                "background": "rgba(255,255,255,0.01)",
                "borderRadius": "18.0px 18.0px 18.0px 18.0px",
                "border": "1.0px solid rgba(255,255,255,0.082)"
               },
               "children": [
                {
                 "id": "76:459",
                 "name": "Text",
                 "style": {
                  "width": 127.66,
                  "height": 18.0,
                  "left": 9.8,
                  "top": 5.8,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 11.0,
                  "fontWeight": 400,
                  "lineHeight": "17.6px",
                  "letterSpacing": 0,
                  "color": "rgba(194,162,185,1.0)"
                 },
                 "kind": "text",
                 "text": "Recorded training results"
                }
               ]
              }
             ]
            },
            {
             "id": "76:460",
             "name": "Container",
             "style": {
              "width": 636.933,
              "height": 94.4,
              "left": 21.8,
              "top": 67.4
             },
             "children": [
              {
               "id": "76:461",
               "name": "Container",
               "style": {
                "width": 132.96,
                "height": 89.4,
                "left": 0,
                "top": 5.0
               },
               "children": [
                {
                 "id": "76:462",
                 "name": "Strong",
                 "style": {
                  "width": 132.96,
                  "height": 64.0,
                  "left": 0,
                  "top": 0
                 },
                 "children": [
                  {
                   "id": "76:463",
                   "name": "Text",
                   "style": {
                    "width": 33.49,
                    "height": 64.0,
                    "left": 0,
                    "top": 0.0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 40.0,
                    "fontWeight": 500,
                    "lineHeight": "64.0px",
                    "letterSpacing": -2.0,
                    "color": "rgba(243,230,240,1.0)"
                   },
                   "kind": "text",
                   "text": "—"
                  },
                  {
                   "id": "76:464",
                   "name": "Text",
                   "style": {
                    "width": 35.89,
                    "height": 28.0,
                    "left": 38.49,
                    "top": 26.0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 17.0,
                    "fontWeight": 500,
                    "lineHeight": "27.2px",
                    "letterSpacing": 0,
                    "color": "rgba(170,125,155,1.0)"
                   },
                   "kind": "text",
                   "text": "/100"
                  }
                 ]
                },
                {
                 "id": "76:465",
                 "name": "Small",
                 "style": {
                  "width": 132.96,
                  "height": 22.0,
                  "left": 0,
                  "top": 67.4
                 },
                 "children": [
                  {
                   "id": "76:466",
                   "name": "Text",
                   "style": {
                    "width": 132.96,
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
                   "text": "Recorded training score"
                  }
                 ]
                }
               ]
              },
              {
               "id": "76:467",
               "name": "Overlay+Border",
               "style": {
                "width": 96.4,
                "height": 29.6,
                "left": 540.533,
                "top": 34.9,
                "background": "rgba(255,255,255,0.01)",
                "borderRadius": "18.0px 18.0px 18.0px 18.0px",
                "border": "1.0px solid rgba(255,255,255,0.082)"
               },
               "children": [
                {
                 "id": "76:468",
                 "name": "Text",
                 "style": {
                  "width": 76.8,
                  "height": 18.0,
                  "left": 9.8,
                  "top": 5.8,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 11.0,
                  "fontWeight": 400,
                  "lineHeight": "17.6px",
                  "letterSpacing": 0,
                  "color": "rgba(194,162,185,1.0)"
                 },
                 "kind": "text",
                 "text": "Training results"
                }
               ]
              }
             ]
            },
            {
             "id": "76:469",
             "name": "Container",
             "style": {
              "width": 636.933,
              "height": 107.0,
              "left": 21.8,
              "top": 177.8
             },
             "children": [
              {
               "id": "76:470",
               "name": "Text",
               "style": {
                "width": 266.06,
                "height": 29.0,
                "left": 185.437,
                "top": 43.0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 15.0,
                "fontWeight": 400,
                "lineHeight": "28.5px",
                "letterSpacing": 0,
                "textAlign": "center",
                "color": "rgba(186,163,178,1.0)"
               },
               "kind": "text",
               "text": "No historical awareness data available."
              }
             ]
            },
            {
             "id": "76:471",
             "name": "Container",
             "style": {
              "width": 636.933,
              "height": 20.0,
              "left": 21.8,
              "top": 300.8
             },
             "children": [
              {
               "id": "76:472",
               "name": "Container",
               "style": {
                "width": 137.7,
                "height": 20.0,
                "left": 0,
                "top": 0
               },
               "children": [
                {
                 "id": "76:473",
                 "name": "Text",
                 "style": {
                  "width": 137.7,
                  "height": 20.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 12.0,
                  "fontWeight": 400,
                  "lineHeight": "19.2px",
                  "letterSpacing": 0,
                  "color": "rgba(163,127,153,1.0)"
                 },
                 "kind": "text",
                 "text": "Recognize. Report. Learn."
                }
               ]
              },
              {
               "id": "76:474",
               "name": "Small:margin",
               "style": {
                "width": 174.09,
                "height": 20.0,
                "left": 462.844,
                "top": 0
               },
               "children": [
                {
                 "id": "76:475",
                 "name": "Small",
                 "style": {
                  "width": 174.09,
                  "height": 16.0,
                  "left": 0,
                  "top": 4.0
                 },
                 "children": [
                  {
                   "id": "76:476",
                   "name": "Text",
                   "style": {
                    "width": 174.09,
                    "height": 20.0,
                    "left": 0,
                    "top": 0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 11.0,
                    "fontWeight": 400,
                    "lineHeight": "19.8px",
                    "letterSpacing": 0,
                    "color": "rgba(173,143,161,1.0)"
                   },
                   "kind": "text",
                   "text": "History will appear when recorded"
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
           "id": "76:477",
           "name": "Section",
           "style": {
            "width": 482.667,
            "height": 350.6,
            "left": 703.333,
            "top": 10.8,
            "background": "linear-gradient(135.843deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "17.0px 17.0px 17.0px 17.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "76:478",
             "name": "Container",
             "style": {
              "width": 439.067,
              "height": 29.6,
              "left": 21.8,
              "top": 21.8
             },
             "children": [
              {
               "id": "76:479",
               "name": "Heading 2",
               "style": {
                "width": 163.4,
                "height": 25.5,
                "left": 0,
                "top": 2.05
               },
               "kind": "heading",
               "level": 2,
               "children": [
                {
                 "id": "76:480",
                 "name": "Text",
                 "style": {
                  "width": 163.4,
                  "height": 26.0,
                  "left": 0,
                  "top": -0.6,
                  "fontFamily": "Manrope, Arial, sans-serif",
                  "fontSize": 17.0,
                  "fontWeight": 500,
                  "lineHeight": "25.5px",
                  "letterSpacing": -0.3,
                  "color": "rgba(243,234,240,1.0)"
                 },
                 "kind": "text",
                 "text": "Simulation outcomes"
                }
               ]
              },
              {
               "id": "76:481",
               "name": "Overlay+Border",
               "style": {
                "width": 85.61,
                "height": 29.6,
                "left": 353.457,
                "top": 0,
                "background": "rgba(255,255,255,0.01)",
                "borderRadius": "18.0px 18.0px 18.0px 18.0px",
                "border": "1.0px solid rgba(255,255,255,0.082)"
               },
               "children": [
                {
                 "id": "76:482",
                 "name": "Text",
                 "style": {
                  "width": 66.01,
                  "height": 18.0,
                  "left": 9.8,
                  "top": 5.8,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 11.0,
                  "fontWeight": 400,
                  "lineHeight": "17.6px",
                  "letterSpacing": 0,
                  "color": "rgba(194,162,185,1.0)"
                 },
                 "kind": "text",
                 "text": "0 campaigns"
                }
               ]
              }
             ]
            },
            {
             "id": "76:483",
             "name": "Container",
             "style": {
              "width": 439.067,
              "height": 35.0,
              "left": 21.8,
              "top": 66.4
             },
             "children": [
              {
               "id": "76:484",
               "name": "How your team responded to safe phishing simulations.",
               "style": {
                "width": 439.067,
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
               "text": "How your team responded to safe phishing simulations."
              }
             ]
            },
            {
             "id": "76:485",
             "name": "Container",
             "style": {
              "width": 439.067,
              "height": 212.4,
              "left": 21.8,
              "top": 116.4
             },
             "children": [
              {
               "id": "76:486",
               "name": "HorizontalBorder",
               "style": {
                "width": 439.067,
                "height": 70.8,
                "left": 0,
                "top": 0,
                "borderBottom": "0.8px solid rgba(255,255,255,0.063)"
               },
               "children": [
                {
                 "id": "76:487",
                 "name": "Container",
                 "style": {
                  "width": 127.47,
                  "height": 23.0,
                  "left": 0,
                  "top": 23.5
                 },
                 "children": [
                  {
                   "id": "76:488",
                   "name": "Text",
                   "style": {
                    "width": 127.47,
                    "height": 23.0,
                    "left": 0,
                    "top": 0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(185,140,169,1.0)"
                   },
                   "kind": "text",
                   "text": "Messages delivered"
                  }
                 ]
                },
                {
                 "id": "76:489",
                 "name": "Container",
                 "style": {
                  "width": 14.5,
                  "height": 34.0,
                  "left": 424.567,
                  "top": 18.0
                 },
                 "children": [
                  {
                   "id": "76:490",
                   "name": "Text",
                   "style": {
                    "width": 14.5,
                    "height": 34.0,
                    "left": 0,
                    "top": 0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 21.0,
                    "fontWeight": 500,
                    "lineHeight": "33.6px",
                    "letterSpacing": 0,
                    "color": "rgba(230,189,216,1.0)"
                   },
                   "kind": "text",
                   "text": "0"
                  }
                 ]
                }
               ]
              },
              {
               "id": "76:491",
               "name": "HorizontalBorder",
               "style": {
                "width": 439.067,
                "height": 70.8,
                "left": 0,
                "top": 70.8,
                "borderBottom": "0.8px solid rgba(255,255,255,0.063)"
               },
               "children": [
                {
                 "id": "76:492",
                 "name": "Container",
                 "style": {
                  "width": 101.83,
                  "height": 23.0,
                  "left": 0,
                  "top": 23.5
                 },
                 "children": [
                  {
                   "id": "76:493",
                   "name": "Text",
                   "style": {
                    "width": 101.83,
                    "height": 23.0,
                    "left": 0,
                    "top": 0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(185,140,169,1.0)"
                   },
                   "kind": "text",
                   "text": "Reported safely"
                  }
                 ]
                },
                {
                 "id": "76:494",
                 "name": "Container",
                 "style": {
                  "width": 14.5,
                  "height": 34.0,
                  "left": 424.567,
                  "top": 18.0
                 },
                 "children": [
                  {
                   "id": "76:495",
                   "name": "Text",
                   "style": {
                    "width": 14.5,
                    "height": 34.0,
                    "left": 0,
                    "top": 0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 21.0,
                    "fontWeight": 500,
                    "lineHeight": "33.6px",
                    "letterSpacing": 0,
                    "color": "rgba(230,189,216,1.0)"
                   },
                   "kind": "text",
                   "text": "0"
                  }
                 ]
                }
               ]
              },
              {
               "id": "76:496",
               "name": "HorizontalBorder",
               "style": {
                "width": 439.067,
                "height": 70.8,
                "left": 0,
                "top": 141.6,
                "borderBottom": "0.8px solid rgba(255,255,255,0.063)"
               },
               "children": [
                {
                 "id": "76:497",
                 "name": "Container",
                 "style": {
                  "width": 154.79,
                  "height": 23.0,
                  "left": 0,
                  "top": 23.5
                 },
                 "children": [
                  {
                   "id": "76:498",
                   "name": "Text",
                   "style": {
                    "width": 154.79,
                    "height": 23.0,
                    "left": 0,
                    "top": 0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(185,140,169,1.0)"
                   },
                   "kind": "text",
                   "text": "Clicked a simulation link"
                  }
                 ]
                },
                {
                 "id": "76:499",
                 "name": "Container",
                 "style": {
                  "width": 14.5,
                  "height": 34.0,
                  "left": 424.567,
                  "top": 18.0
                 },
                 "children": [
                  {
                   "id": "76:500",
                   "name": "Text",
                   "style": {
                    "width": 14.5,
                    "height": 34.0,
                    "left": 0,
                    "top": 0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 21.0,
                    "fontWeight": 500,
                    "lineHeight": "33.6px",
                    "letterSpacing": 0,
                    "color": "rgba(230,189,216,1.0)"
                   },
                   "kind": "text",
                   "text": "0"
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
           "id": "76:501",
           "name": "Section",
           "style": {
            "width": 680.533,
            "height": 412.6,
            "left": 10.8,
            "top": 371.3,
            "background": "linear-gradient(130.845deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "17.0px 17.0px 17.0px 17.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "76:502",
             "name": "Container",
             "style": {
              "width": 636.933,
              "height": 29.6,
              "left": 21.8,
              "top": 21.8
             },
             "children": [
              {
               "id": "76:503",
               "name": "Heading 2",
               "style": {
                "width": 151.8,
                "height": 25.5,
                "left": 0,
                "top": 2.05
               },
               "kind": "heading",
               "level": 2,
               "children": [
                {
                 "id": "76:504",
                 "name": "Text",
                 "style": {
                  "width": 151.8,
                  "height": 26.0,
                  "left": 0,
                  "top": -0.6,
                  "fontFamily": "Manrope, Arial, sans-serif",
                  "fontSize": 17.0,
                  "fontWeight": 500,
                  "lineHeight": "25.5px",
                  "letterSpacing": -0.3,
                  "color": "rgba(243,234,240,1.0)"
                 },
                 "kind": "text",
                 "text": "My team at a glance"
                }
               ]
              },
              {
               "id": "76:505",
               "name": "Overlay+Border",
               "style": {
                "width": 83.97,
                "height": 29.6,
                "left": 552.963,
                "top": 0,
                "background": "rgba(255,255,255,0.01)",
                "borderRadius": "18.0px 18.0px 18.0px 18.0px",
                "border": "1.0px solid rgba(255,255,255,0.082)"
               },
               "children": [
                {
                 "id": "76:506",
                 "name": "Text",
                 "style": {
                  "width": 64.37,
                  "height": 18.0,
                  "left": 9.8,
                  "top": 5.8,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 11.0,
                  "fontWeight": 400,
                  "lineHeight": "17.6px",
                  "letterSpacing": 0,
                  "color": "rgba(194,162,185,1.0)"
                 },
                 "kind": "text",
                 "text": "2 employees"
                }
               ]
              }
             ]
            },
            {
             "id": "76:507",
             "name": "Table",
             "style": {
              "width": 636.933,
              "height": 215.2,
              "left": 21.8,
              "top": 72.4,
              "overflow": "hidden"
             },
             "children": [
              {
               "id": "76:508",
               "name": "Header → Row",
               "style": {
                "width": 636.933,
                "height": 45.2,
                "left": 0,
                "top": 0
               },
               "children": [
                {
                 "id": "76:509",
                 "name": "Cell",
                 "style": {
                  "width": 309.64,
                  "height": 45.2,
                  "left": 0.002,
                  "top": 0,
                  "background": "rgba(255,255,255,0.016)"
                 },
                 "children": [
                  {
                   "id": "76:510",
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
                 "id": "76:511",
                 "name": "Cell",
                 "style": {
                  "width": 191.28,
                  "height": 45.2,
                  "left": 309.642,
                  "top": 0,
                  "background": "rgba(255,255,255,0.016)"
                 },
                 "children": [
                  {
                   "id": "76:512",
                   "name": "Text",
                   "style": {
                    "width": 59.75,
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
                   "text": "Awareness"
                  }
                 ]
                },
                {
                 "id": "76:513",
                 "name": "Cell",
                 "style": {
                  "width": 136.01,
                  "height": 45.2,
                  "left": 500.922,
                  "top": 0,
                  "background": "rgba(255,255,255,0.016)"
                 },
                 "children": [
                  {
                   "id": "76:514",
                   "name": "Text",
                   "style": {
                    "width": 22.09,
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
                   "text": "Risk"
                  }
                 ]
                }
               ]
              },
              {
               "id": "76:515",
               "name": "Body",
               "style": {
                "width": 636.933,
                "height": 170.0,
                "left": 0,
                "top": 45.2
               },
               "children": [
                {
                 "id": "76:516",
                 "name": "Row",
                 "style": {
                  "width": 636.933,
                  "height": 84.8,
                  "left": 0,
                  "top": 0
                 },
                 "rowText": "Security administrator lrawhi@gmail.com 0 / 100 Pending",
                 "children": [
                  {
                   "id": "76:517",
                   "name": "Data",
                   "style": {
                    "width": 309.64,
                    "height": 84.6,
                    "left": 0.002,
                    "top": 0,
                    "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                   },
                   "children": [
                    {
                     "id": "76:518",
                     "name": "Text",
                     "style": {
                      "width": 152.4,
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
                     "text": "Security administrator"
                    },
                    {
                     "id": "76:519",
                     "name": "Small",
                     "style": {
                      "width": 289.64,
                      "height": 22.0,
                      "left": 10.0,
                      "top": 44.0
                     },
                     "children": [
                      {
                       "id": "76:520",
                       "name": "lrawhi@gmail.com",
                       "style": {
                        "width": 289.64,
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
                       "text": "lrawhi@gmail.com"
                      }
                     ]
                    }
                   ]
                  },
                  {
                   "id": "76:521",
                   "name": "Data",
                   "style": {
                    "width": 191.28,
                    "height": 84.8,
                    "left": 309.642,
                    "top": 0,
                    "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                   },
                   "children": [
                    {
                     "id": "76:522",
                     "name": "Text",
                     "style": {
                      "width": 46.05,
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
                     "text": "0 / 100"
                    },
                    {
                     "id": "76:523",
                     "name": "Progressbar - Security administrator awareness",
                     "style": {
                      "width": 171.28,
                      "height": 6.0,
                      "left": 10.0,
                      "top": 47.4,
                      "background": "rgba(255,255,255,0.047)",
                      "borderRadius": "8.0px 8.0px 8.0px 8.0px",
                      "overflow": "hidden"
                     },
                     "children": []
                    }
                   ]
                  },
                  {
                   "id": "76:524",
                   "name": "Data",
                   "style": {
                    "width": 136.01,
                    "height": 84.8,
                    "left": 500.922,
                    "top": 0,
                    "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                   },
                   "children": [
                    {
                     "id": "76:525",
                     "name": "Background+Border",
                     "style": {
                      "width": 58.21,
                      "height": 27.0,
                      "left": 10.0,
                      "top": 28.7,
                      "background": "rgba(52,35,50,1.0)",
                      "borderRadius": "13.0px 13.0px 13.0px 13.0px",
                      "border": "1.0px solid rgba(255,255,255,0.047)"
                     },
                     "children": [
                      {
                       "id": "76:526",
                       "name": "Text",
                       "style": {
                        "width": 40.61,
                        "height": 16.0,
                        "left": 8.8,
                        "top": 5.0,
                        "fontFamily": "DM Sans, Arial, sans-serif",
                        "fontSize": 11.0,
                        "fontWeight": 400,
                        "lineHeight": "15.4px",
                        "letterSpacing": 0,
                        "color": "rgba(214,182,205,1.0)"
                       },
                       "kind": "text",
                       "text": "Pending"
                      }
                     ]
                    }
                   ]
                  }
                 ]
                },
                {
                 "id": "76:527",
                 "name": "Row",
                 "style": {
                  "width": 636.933,
                  "height": 85.2,
                  "left": 0,
                  "top": 84.8
                 },
                 "rowText": "Demo Employee employee@hookblocker.test 0 / 100 Pending",
                 "children": [
                  {
                   "id": "76:528",
                   "name": "Data",
                   "style": {
                    "width": 309.64,
                    "height": 85.0,
                    "left": 0.002,
                    "top": 0,
                    "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                   },
                   "children": [
                    {
                     "id": "76:529",
                     "name": "Text",
                     "style": {
                      "width": 108.7,
                      "height": 23.0,
                      "left": 10.0,
                      "top": 18.3,
                      "fontFamily": "DM Sans, Arial, sans-serif",
                      "fontSize": 14.0,
                      "fontWeight": 600,
                      "lineHeight": "22.4px",
                      "letterSpacing": 0,
                      "color": "rgba(243,234,240,1.0)"
                     },
                     "kind": "text",
                     "text": "Demo Employee"
                    },
                    {
                     "id": "76:530",
                     "name": "Small",
                     "style": {
                      "width": 289.64,
                      "height": 22.0,
                      "left": 10.0,
                      "top": 44.4
                     },
                     "children": [
                      {
                       "id": "76:531",
                       "name": "employee@hookblocker.test",
                       "style": {
                        "width": 289.64,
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
                       "text": "employee@hookblocker.test"
                      }
                     ]
                    }
                   ]
                  },
                  {
                   "id": "76:532",
                   "name": "Data",
                   "style": {
                    "width": 191.28,
                    "height": 85.2,
                    "left": 309.642,
                    "top": 0,
                    "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                   },
                   "children": [
                    {
                     "id": "76:533",
                     "name": "Text",
                     "style": {
                      "width": 46.05,
                      "height": 23.0,
                      "left": 10.0,
                      "top": 15.1,
                      "fontFamily": "DM Sans, Arial, sans-serif",
                      "fontSize": 14.0,
                      "fontWeight": 400,
                      "lineHeight": "22.4px",
                      "letterSpacing": 0,
                      "color": "rgba(243,234,240,1.0)"
                     },
                     "kind": "text",
                     "text": "0 / 100"
                    },
                    {
                     "id": "76:534",
                     "name": "Progressbar - Demo Employee awareness",
                     "style": {
                      "width": 171.28,
                      "height": 6.0,
                      "left": 10.0,
                      "top": 47.8,
                      "background": "rgba(255,255,255,0.047)",
                      "borderRadius": "8.0px 8.0px 8.0px 8.0px",
                      "overflow": "hidden"
                     },
                     "children": []
                    }
                   ]
                  },
                  {
                   "id": "76:535",
                   "name": "Data",
                   "style": {
                    "width": 136.01,
                    "height": 85.2,
                    "left": 500.922,
                    "top": 0,
                    "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                   },
                   "children": [
                    {
                     "id": "76:536",
                     "name": "Background+Border",
                     "style": {
                      "width": 58.21,
                      "height": 27.0,
                      "left": 10.0,
                      "top": 29.1,
                      "background": "rgba(52,35,50,1.0)",
                      "borderRadius": "13.0px 13.0px 13.0px 13.0px",
                      "border": "1.0px solid rgba(255,255,255,0.047)"
                     },
                     "children": [
                      {
                       "id": "76:537",
                       "name": "Text",
                       "style": {
                        "width": 40.61,
                        "height": 16.0,
                        "left": 8.8,
                        "top": 5.0,
                        "fontFamily": "DM Sans, Arial, sans-serif",
                        "fontSize": 11.0,
                        "fontWeight": 400,
                        "lineHeight": "15.4px",
                        "letterSpacing": 0,
                        "color": "rgba(214,182,205,1.0)"
                       },
                       "kind": "text",
                       "text": "Pending"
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
           "id": "76:538",
           "name": "Section",
           "style": {
            "width": 86.933,
            "height": 413.1,
            "left": 703.333,
            "top": 371.3,
            "background": "linear-gradient(171.728deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "17.0px 17.0px 17.0px 17.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "76:539",
             "name": "Container",
             "style": {
              "width": 43.34,
              "height": 76.5,
              "left": 21.8,
              "top": 21.8
             },
             "children": [
              {
               "id": "76:540",
               "name": "Heading 2",
               "style": {
                "width": 71.5,
                "height": 77.0,
                "left": 0,
                "top": -0.55
               },
               "kind": "heading",
               "level": 2,
               "children": [
                {
                 "id": "76:541",
                 "name": "Text",
                 "style": {
                  "width": 71.5,
                  "height": 77.0,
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
                 "text": "Team\nlearning\nsummary",
                 "lines": [
                  {
                   "text": "Team",
                   "x": 0,
                   "y": 0,
                   "h": 25.5
                  },
                  {
                   "text": "learning",
                   "x": 0,
                   "y": 0,
                   "h": 25.5
                  },
                  {
                   "text": "summary",
                   "x": 0,
                   "y": 0,
                   "h": 25.5
                  }
                 ]
                }
               ]
              }
             ]
            },
            {
             "id": "76:542",
             "name": "Container",
             "style": {
              "width": 156.0,
              "height": 162.0,
              "left": 21.8,
              "top": 113.3
             },
             "children": [
              {
               "id": "76:543",
               "name": "Img - 0% completed",
               "style": {
                "width": 156.0,
                "height": 156.0,
                "left": 0,
                "top": 6.0,
                "boxShadow": "0px 0px 20.0px 0px rgba(120,25,57,0.125)"
               },
               "children": [
                {
                 "id": "76:544",
                 "name": "SVG",
                 "style": {
                  "width": 156.0,
                  "height": 156.0,
                  "left": 0,
                  "top": 0
                 },
                 "children": [
                  {
                   "id": "76:545",
                   "name": "Vector",
                   "style": {
                    "width": 113.455,
                    "height": 113.455,
                    "left": 21.273,
                    "top": 21.273
                   },
                   "kind": "vector",
                   "paths": [
                    {
                     "d": "M0.0 56.727 L-6.382 56.727 L0.0 56.727 Z M0.0 56.727 L-6.382 56.727 C-6.382 91.56 21.894 119.836 56.727 119.836 L56.727 113.455 L56.727 107.073 C28.943 107.073 6.382 84.511 6.382 56.727 L0.0 56.727 Z M56.727 113.455 L56.727 119.836 C91.56 119.836 119.836 91.56 119.836 56.727 L113.455 56.727 L107.073 56.727 C107.073 84.511 84.511 107.073 56.727 107.073 L56.727 113.455 Z M113.455 56.727 L119.836 56.727 C119.836 21.894 91.56 -6.382 56.727 -6.382 L56.727 0.0 L56.727 6.382 C84.511 6.382 107.073 28.943 107.073 56.727 L113.455 56.727 Z M56.727 0.0 L56.727 -6.382 C21.894 -6.382 -6.382 21.894 -6.382 56.727 L0.0 56.727 L6.382 56.727 C6.382 28.943 28.943 6.382 56.727 6.382 L56.727 0.0 Z",
                     "rule": "nonzero",
                     "color": "rgba(52,36,47,1.0)"
                    }
                   ]
                  }
                 ]
                }
               ]
              },
              {
               "id": "76:546",
               "name": "Container",
               "style": {
                "width": 156.0,
                "height": 156.0,
                "left": 0,
                "top": 6.0
               },
               "children": [
                {
                 "id": "76:547",
                 "name": "Strong",
                 "style": {
                  "width": 43.36,
                  "height": 48.0,
                  "left": 56.32,
                  "top": 44.0
                 },
                 "children": [
                  {
                   "id": "76:548",
                   "name": "Text",
                   "style": {
                    "width": 43.36,
                    "height": 48.0,
                    "left": 0,
                    "top": 0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 30.0,
                    "fontWeight": 500,
                    "lineHeight": "48.0px",
                    "letterSpacing": -1.0,
                    "color": "rgba(226,179,208,1.0)"
                   },
                   "kind": "text",
                   "text": "0%"
                  }
                 ]
                },
                {
                 "id": "76:549",
                 "name": "Small",
                 "style": {
                  "width": 55.32,
                  "height": 20.0,
                  "left": 50.34,
                  "top": 92.0
                 },
                 "children": [
                  {
                   "id": "76:550",
                   "name": "Text",
                   "style": {
                    "width": 55.32,
                    "height": 20.0,
                    "left": 0,
                    "top": 0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 11.0,
                    "fontWeight": 400,
                    "lineHeight": "19.8px",
                    "letterSpacing": 0,
                    "color": "rgba(173,143,161,1.0)"
                   },
                   "kind": "text",
                   "text": "completed"
                  }
                 ]
                }
               ]
              }
             ]
            },
            {
             "id": "76:551",
             "name": "Container",
             "style": {
              "width": 43.34,
              "height": 86.0,
              "left": 21.8,
              "top": 290.3
             },
             "children": [
              {
               "id": "76:552",
               "name": "Text",
               "style": {
                "width": 87.71,
                "height": 86.0,
                "left": 0,
                "top": 0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 15.0,
                "fontWeight": 400,
                "lineHeight": "28.5px",
                "letterSpacing": 0,
                "color": "rgba(186,163,178,1.0)"
               },
               "kind": "text",
               "text": "0 of 0\nassignments\ncomplete",
               "lines": [
                {
                 "text": "0 of 0",
                 "x": 0,
                 "y": 0,
                 "h": 28.5
                },
                {
                 "text": "assignments",
                 "x": 0,
                 "y": 0,
                 "h": 28.5
                },
                {
                 "text": "complete",
                 "x": 0,
                 "y": 0,
                 "h": 28.5
                }
               ]
              }
             ]
            }
           ]
          },
          {
           "id": "76:553",
           "name": "Section",
           "style": {
            "width": 482.667,
            "height": 350.6,
            "left": 10.8,
            "top": 795.9,
            "background": "linear-gradient(135.843deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "17.0px 17.0px 17.0px 17.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "76:554",
             "name": "Container",
             "style": {
              "width": 439.067,
              "height": 29.6,
              "left": 21.8,
              "top": 21.8
             },
             "children": [
              {
               "id": "76:555",
               "name": "Heading 2",
               "style": {
                "width": 190.6,
                "height": 25.5,
                "left": 0,
                "top": 2.05
               },
               "kind": "heading",
               "level": 2,
               "children": [
                {
                 "id": "76:556",
                 "name": "Text",
                 "style": {
                  "width": 190.6,
                  "height": 26.0,
                  "left": 0,
                  "top": -0.6,
                  "fontFamily": "Manrope, Arial, sans-serif",
                  "fontSize": 17.0,
                  "fontWeight": 500,
                  "lineHeight": "25.5px",
                  "letterSpacing": -0.3,
                  "color": "rgba(243,234,240,1.0)"
                 },
                 "kind": "text",
                 "text": "Reported email summary"
                }
               ]
              },
              {
               "id": "76:557",
               "name": "Overlay+Border",
               "style": {
                "width": 67.47,
                "height": 29.6,
                "left": 371.597,
                "top": 0,
                "background": "rgba(255,255,255,0.01)",
                "borderRadius": "18.0px 18.0px 18.0px 18.0px",
                "border": "1.0px solid rgba(255,255,255,0.082)"
               },
               "children": [
                {
                 "id": "76:558",
                 "name": "Text",
                 "style": {
                  "width": 47.87,
                  "height": 18.0,
                  "left": 9.8,
                  "top": 5.8,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 11.0,
                  "fontWeight": 400,
                  "lineHeight": "17.6px",
                  "letterSpacing": 0,
                  "color": "rgba(194,162,185,1.0)"
                 },
                 "kind": "text",
                 "text": "0 reports"
                }
               ]
              }
             ]
            },
            {
             "id": "76:559",
             "name": "Container",
             "style": {
              "width": 439.067,
              "height": 35.0,
              "left": 21.8,
              "top": 66.4
             },
             "children": [
              {
               "id": "76:560",
               "name": "Actual-message reports, separate from simulation outcomes.",
               "style": {
                "width": 439.067,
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
               "text": "Actual-message reports, separate from simulation outcomes."
              }
             ]
            },
            {
             "id": "76:561",
             "name": "Container",
             "style": {
              "width": 439.067,
              "height": 212.4,
              "left": 21.8,
              "top": 116.4
             },
             "children": [
              {
               "id": "76:562",
               "name": "HorizontalBorder",
               "style": {
                "width": 439.067,
                "height": 70.8,
                "left": 0,
                "top": 0,
                "borderBottom": "0.8px solid rgba(255,255,255,0.063)"
               },
               "children": [
                {
                 "id": "76:563",
                 "name": "Container",
                 "style": {
                  "width": 53.83,
                  "height": 23.0,
                  "left": 0,
                  "top": 23.5
                 },
                 "children": [
                  {
                   "id": "76:564",
                   "name": "Text",
                   "style": {
                    "width": 53.83,
                    "height": 23.0,
                    "left": 0,
                    "top": 0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(185,140,169,1.0)"
                   },
                   "kind": "text",
                   "text": "Phishing"
                  }
                 ]
                },
                {
                 "id": "76:565",
                 "name": "Container",
                 "style": {
                  "width": 14.5,
                  "height": 34.0,
                  "left": 424.567,
                  "top": 18.0
                 },
                 "children": [
                  {
                   "id": "76:566",
                   "name": "Text",
                   "style": {
                    "width": 14.5,
                    "height": 34.0,
                    "left": 0,
                    "top": 0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 21.0,
                    "fontWeight": 500,
                    "lineHeight": "33.6px",
                    "letterSpacing": 0,
                    "color": "rgba(230,189,216,1.0)"
                   },
                   "kind": "text",
                   "text": "0"
                  }
                 ]
                }
               ]
              },
              {
               "id": "76:567",
               "name": "HorizontalBorder",
               "style": {
                "width": 439.067,
                "height": 70.8,
                "left": 0,
                "top": 70.8,
                "borderBottom": "0.8px solid rgba(255,255,255,0.063)"
               },
               "children": [
                {
                 "id": "76:568",
                 "name": "Container",
                 "style": {
                  "width": 36.98,
                  "height": 23.0,
                  "left": 0,
                  "top": 23.5
                 },
                 "children": [
                  {
                   "id": "76:569",
                   "name": "Text",
                   "style": {
                    "width": 36.98,
                    "height": 23.0,
                    "left": 0,
                    "top": 0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(185,140,169,1.0)"
                   },
                   "kind": "text",
                   "text": "Spam"
                  }
                 ]
                },
                {
                 "id": "76:570",
                 "name": "Container",
                 "style": {
                  "width": 14.5,
                  "height": 34.0,
                  "left": 424.567,
                  "top": 18.0
                 },
                 "children": [
                  {
                   "id": "76:571",
                   "name": "Text",
                   "style": {
                    "width": 14.5,
                    "height": 34.0,
                    "left": 0,
                    "top": 0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 21.0,
                    "fontWeight": 500,
                    "lineHeight": "33.6px",
                    "letterSpacing": 0,
                    "color": "rgba(230,189,216,1.0)"
                   },
                   "kind": "text",
                   "text": "0"
                  }
                 ]
                }
               ]
              },
              {
               "id": "76:572",
               "name": "HorizontalBorder",
               "style": {
                "width": 439.067,
                "height": 70.8,
                "left": 0,
                "top": 141.6,
                "borderBottom": "0.8px solid rgba(255,255,255,0.063)"
               },
               "children": [
                {
                 "id": "76:573",
                 "name": "Container",
                 "style": {
                  "width": 68.16,
                  "height": 23.0,
                  "left": 0,
                  "top": 23.5
                 },
                 "children": [
                  {
                   "id": "76:574",
                   "name": "Text",
                   "style": {
                    "width": 68.16,
                    "height": 23.0,
                    "left": 0,
                    "top": 0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(185,140,169,1.0)"
                   },
                   "kind": "text",
                   "text": "Legitimate"
                  }
                 ]
                },
                {
                 "id": "76:575",
                 "name": "Container",
                 "style": {
                  "width": 14.5,
                  "height": 34.0,
                  "left": 424.567,
                  "top": 18.0
                 },
                 "children": [
                  {
                   "id": "76:576",
                   "name": "Text",
                   "style": {
                    "width": 14.5,
                    "height": 34.0,
                    "left": 0,
                    "top": 0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 21.0,
                    "fontWeight": 500,
                    "lineHeight": "33.6px",
                    "letterSpacing": 0,
                    "color": "rgba(230,189,216,1.0)"
                   },
                   "kind": "text",
                   "text": "0"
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
     "id": "76:577",
     "name": "Footer",
     "style": {
      "width": 1211.8,
      "height": 50.8,
      "left": 0,
      "top": 1601.6,
      "borderTop": "0.8px solid rgba(255,255,255,0.094)"
     },
     "kind": "footer",
     "children": [
      {
       "id": "76:578",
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
       "id": "76:579",
       "name": "Container",
       "style": {
        "width": 244.58,
        "height": 18.0,
        "left": 967.21,
        "top": 16.8
       },
       "children": [
        {
         "id": "76:580",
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
   "id": "76:581",
   "name": "Aside",
   "style": {
    "width": 250.0,
    "height": 637.6,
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
     "id": "76:582",
     "name": "Link:margin",
     "style": {
      "width": 212.4,
      "height": 72.0,
      "left": 18.8,
      "top": 25.8
     },
     "children": [
      {
       "id": "76:583",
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
       "href": "http://localhost:3000/manager/dashboard/",
       "children": [
        {
         "id": "76:584",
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
         "id": "76:585",
         "name": "Strong",
         "style": {
          "width": 122.44,
          "height": 37.0,
          "left": 53.0,
          "top": 3.5
         },
         "children": [
          {
           "id": "76:586",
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
     "id": "76:587",
     "name": "Margin",
     "style": {
      "width": 212.4,
      "height": 34.0,
      "left": 18.8,
      "top": 97.8
     },
     "children": [
      {
       "id": "76:588",
       "name": "Container",
       "style": {
        "width": 188.4,
        "height": 16.0,
        "left": 12.0,
        "top": 0
       },
       "children": [
        {
         "id": "76:589",
         "name": "MANAGER PORTAL",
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
         "text": "MANAGER PORTAL"
        }
       ]
      }
     ]
    },
    {
     "id": "76:590",
     "name": "Nav - Workspace navigation → Link",
     "style": {
      "width": 212.4,
      "height": 46.4,
      "left": 18.8,
      "top": 131.8,
      "background": "linear-gradient(97.189deg, rgba(120,25,57,1.0) 0%, rgba(77,20,40,1.0) 100.0%)",
      "borderRadius": "24.0px 24.0px 24.0px 24.0px",
      "boxShadow": "inset 0px 1.0px 0px 0px rgba(234,196,210,0.1)"
     },
     "children": [
      {
       "id": "76:591",
       "name": "Text",
       "style": {
        "width": 108.21,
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
       "text": "Team dashboard"
      }
     ]
    },
    {
     "id": "76:592",
     "name": "Button:margin",
     "style": {
      "width": 212.4,
      "height": 433.6,
      "left": 18.8,
      "top": 178.2
     },
     "children": [
      {
       "id": "76:593",
       "name": "Button",
       "style": {
        "width": 212.4,
        "height": 46.0,
        "left": 0,
        "top": 387.6,
        "background": "rgba(255,255,255,0.016)",
        "borderRadius": "22.0px 22.0px 22.0px 22.0px",
        "border": "1.0px solid rgba(255,255,255,0.094)"
       },
       "kind": "action",
       "label": "Sign out",
       "context": "Sign out",
       "children": [
        {
         "id": "76:594",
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
 "id": 32,
 "name": "Team Dashboard",
 "path": "/manager/dashboard",
 "dialog": false,
 "width": 1520.8,
 "height": 1652.0
};
export default function ManagerDashboard(props) {
  return <DesignScreen design={design} meta={meta} {...props} />;
}
