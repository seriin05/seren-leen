import React from "react";
import { DesignScreen } from "../components/DesignScreen.jsx";

// Original Figma geometry, text and styling for this screen.
export const design = {
 "id": "76:254",
 "name": "Sender results",
 "style": {
  "width": 1520.8,
  "height": 1031.0,
  "background": "linear-gradient(rgba(9,9,9,1.0), rgba(9,9,9,1.0)), rgba(255,255,255,1.0)"
 },
 "children": [
  {
   "id": "76:255",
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
   "id": "76:256",
   "name": "Container",
   "style": {
    "width": 1236.8,
    "height": 1031.0,
    "left": 284.0,
    "top": 0
   },
   "children": [
    {
     "id": "76:257",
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
       "id": "76:258",
       "name": "Paragraph",
       "style": {
        "width": 173.63,
        "height": 20.0,
        "left": 23.8,
        "top": 23.5
       },
       "children": [
        {
         "id": "76:259",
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
         "id": "76:260",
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
         "id": "76:261",
         "name": "Text",
         "style": {
          "width": 85.72,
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
         "text": "Sender Results"
        }
       ]
      },
      {
       "id": "76:262",
       "name": "Container",
       "style": {
        "width": 90.0,
        "height": 36.0,
        "left": 1086.0,
        "top": 15.5
       },
       "children": [
        {
         "id": "76:263",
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
         "context": "DE",
         "href": "http://localhost:3000/employee/notifications/",
         "children": [
          {
           "id": "76:264",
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
             "id": "76:265",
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
         "id": "76:266",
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
         "context": "DE",
         "children": [
          {
           "id": "76:267",
           "name": "Text",
           "style": {
            "width": 15.04,
            "height": 20.0,
            "left": 10.48,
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
           "text": "DE"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "id": "76:268",
     "name": "Main",
     "style": {
      "width": 1236.8,
      "height": 897.4,
      "left": 0,
      "top": 84.1
     },
     "kind": "main",
     "children": [
      {
       "id": "76:269",
       "name": "Container",
       "style": {
        "width": 1196.8,
        "height": 829.4,
        "left": 14.0,
        "top": 30.0
       },
       "children": [
        {
         "id": "76:270",
         "name": "Container",
         "style": {
          "width": 1196.8,
          "height": 106.6,
          "left": 0,
          "top": 0
         },
         "children": [
          {
           "id": "76:271",
           "name": "Container",
           "style": {
            "width": 574.26,
            "height": 106.6,
            "left": 0,
            "top": 0
           },
           "children": [
            {
             "id": "76:272",
             "name": "Container",
             "style": {
              "width": 574.26,
              "height": 19.7,
              "left": 0,
              "top": -0.7
             },
             "children": [
              {
               "id": "76:273",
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
             "id": "76:274",
             "name": "Heading 1",
             "style": {
              "width": 574.26,
              "height": 48.0,
              "left": 0,
              "top": 25.0
             },
             "kind": "heading",
             "level": 1,
             "children": [
              {
               "id": "76:275",
               "name": "Text",
               "style": {
                "width": 205.19,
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
               "text": "Sender results"
              }
             ]
            },
            {
             "id": "76:276",
             "name": "Container",
             "style": {
              "width": 574.26,
              "height": 27.0,
              "left": 0,
              "top": 79.3
             },
             "children": [
              {
               "id": "76:277",
               "name": "Text",
               "style": {
                "width": 574.26,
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
               "text": "Sender-check results for each reported email. Select a message to open its saved result."
              }
             ]
            }
           ]
          },
          {
           "id": "76:278",
           "name": "Link",
           "style": {
            "width": 119.15,
            "height": 41.6,
            "left": 1077.65,
            "top": 32.5,
            "background": "rgba(255,255,255,0.016)",
            "borderRadius": "22.0px 22.0px 22.0px 22.0px",
            "border": "1.0px solid rgba(255,255,255,0.133)"
           },
           "kind": "action",
           "label": "Email Security",
           "context": "HOOK BLOCKER WORKSPACE Sender results Sender-check results for each reported email. Select a message to open its saved result. Email Security",
           "children": [
            {
             "id": "76:279",
             "name": "Text",
             "style": {
              "width": 85.55,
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
             "text": "Email Security"
            }
           ]
          }
         ]
        },
        {
         "id": "76:280",
         "name": "Section",
         "style": {
          "width": 1196.8,
          "height": 338.1,
          "left": 0,
          "top": 132.2,
          "background": "linear-gradient(111.769deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
          "borderRadius": "18.0px 18.0px 18.0px 18.0px",
          "border": "1.0px solid rgba(255,255,255,0.094)",
          "backdropFilter": "blur(18.0px)",
          "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
         },
         "kind": "section",
         "children": [
          {
           "id": "76:281",
           "name": "Container",
           "style": {
            "width": 1147.2,
            "height": 25.5,
            "left": 24.8,
            "top": 26.2
           },
           "children": [
            {
             "id": "76:282",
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
               "id": "76:283",
               "name": "Reported emails",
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
               "text": "Reported emails"
              }
             ]
            }
           ]
          },
          {
           "id": "76:284",
           "name": "Label",
           "style": {
            "width": 1147.2,
            "height": 78.0,
            "left": 24.8,
            "top": 72.7
           },
           "children": [
            {
             "id": "76:285",
             "name": "Container",
             "style": {
              "width": 1147.2,
              "height": 23.0,
              "left": 0,
              "top": 0
             },
             "children": [
              {
               "id": "76:286",
               "name": "Find an email",
               "style": {
                "width": 1147.2,
                "height": 23.0,
                "left": 0,
                "top": 0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 14.0,
                "fontWeight": 400,
                "lineHeight": "22.4px",
                "letterSpacing": 0,
                "color": "rgba(223,199,216,1.0)"
               },
               "kind": "text",
               "text": "Find an email"
              }
             ]
            },
            {
             "id": "76:287",
             "name": "Input",
             "style": {
              "width": 520.0,
              "height": 47.0,
              "left": 0,
              "top": 31.0,
              "background": "rgba(16,11,16,0.66)",
              "borderRadius": "11.0px 11.0px 11.0px 11.0px",
              "border": "1.0px solid rgba(255,255,255,0.15)",
              "overflow": "hidden"
             },
             "kind": "input",
             "label": "Find an email",
             "value": "Search your reported emails…",
             "inputType": "search"
            }
           ]
          },
          {
           "id": "76:290",
           "name": "Table → Header → Row",
           "style": {
            "width": 1147.2,
            "height": 46.2,
            "left": 24.8,
            "top": 171.7,
            "overflow": "hidden"
           },
           "children": [
            {
             "id": "76:291",
             "name": "Cell",
             "style": {
              "width": 186.32,
              "height": 45.2,
              "left": 0.005,
              "top": 1.0,
              "background": "rgba(255,255,255,0.016)"
             },
             "children": [
              {
               "id": "76:292",
               "name": "Text",
               "style": {
                "width": 29.56,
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
               "text": "Email"
              }
             ]
            },
            {
             "id": "76:293",
             "name": "Cell",
             "style": {
              "width": 370.41,
              "height": 45.2,
              "left": 186.325,
              "top": 1.0,
              "background": "rgba(255,255,255,0.016)"
             },
             "children": [
              {
               "id": "76:294",
               "name": "Text",
               "style": {
                "width": 78.53,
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
               "text": "Visible sender"
              }
             ]
            },
            {
             "id": "76:295",
             "name": "Cell",
             "style": {
              "width": 515.25,
              "height": 45.2,
              "left": 556.735,
              "top": 1.0,
              "background": "rgba(255,255,255,0.016)"
             },
             "children": [
              {
               "id": "76:296",
               "name": "Text",
               "style": {
                "width": 117.05,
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
               "text": "Sender-check status"
              }
             ]
            },
            {
             "id": "76:297",
             "name": "Cell",
             "style": {
              "width": 75.21,
              "height": 45.2,
              "left": 1071.985,
              "top": 1.0,
              "background": "rgba(255,255,255,0.016)"
             },
             "children": []
            }
           ]
          },
          {
           "id": "76:298",
           "name": "Heading 3",
           "style": {
            "width": 1111.2,
            "height": 39.4,
            "left": 42.8,
            "top": 238.9
           },
           "kind": "heading",
           "level": 3,
           "children": [
            {
             "id": "76:299",
             "name": "Text",
             "style": {
              "width": 636.02,
              "height": 26.0,
              "left": 237.59,
              "top": 13.4,
              "fontFamily": "Manrope, Arial, sans-serif",
              "fontSize": 17.0,
              "fontWeight": 500,
              "lineHeight": "25.5px",
              "letterSpacing": 0,
              "textAlign": "center",
              "color": "rgba(209,173,196,1.0)"
             },
             "kind": "text",
             "text": "No reported emails yet. Sender results will appear here for each submitted email."
            }
           ]
          }
         ]
        },
        {
         "id": "76:300",
         "name": "Section",
         "style": {
          "width": 1196.8,
          "height": 333.5,
          "left": 0,
          "top": 495.9,
          "background": "linear-gradient(111.579deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
          "borderRadius": "18.0px 18.0px 18.0px 18.0px",
          "border": "1.0px solid rgba(255,255,255,0.094)",
          "backdropFilter": "blur(18.0px)",
          "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
         },
         "kind": "section",
         "children": [
          {
           "id": "76:301",
           "name": "Container",
           "style": {
            "width": 1147.2,
            "height": 25.5,
            "left": 24.8,
            "top": 24.8
           },
           "children": [
            {
             "id": "76:302",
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
               "id": "76:303",
               "name": "Sender recognition result",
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
               "text": "Sender recognition result"
              }
             ]
            }
           ]
          },
          {
           "id": "76:304",
           "name": "Heading 3",
           "style": {
            "width": 1111.2,
            "height": 66.4,
            "left": 42.8,
            "top": 65.3
           },
           "kind": "heading",
           "level": 3,
           "children": [
            {
             "id": "76:305",
             "name": "Text",
             "style": {
              "width": 369.39,
              "height": 26.0,
              "left": 370.905,
              "top": 40.4,
              "fontFamily": "Manrope, Arial, sans-serif",
              "fontSize": 17.0,
              "fontWeight": 500,
              "lineHeight": "25.5px",
              "letterSpacing": 0,
              "textAlign": "center",
              "color": "rgba(209,173,196,1.0)"
             },
             "kind": "text",
             "text": "Select an email above to view its sender result."
            }
           ]
          },
          {
           "id": "76:306",
           "name": "Container",
           "style": {
            "width": 1147.2,
            "height": 103.0,
            "left": 24.8,
            "top": 146.7
           },
           "children": [
            {
             "id": "76:307",
             "name": "Container",
             "style": {
              "width": 562.6,
              "height": 83.0,
              "left": 0,
              "top": 20.0
             },
             "children": [
              {
               "id": "76:308",
               "name": "Heading 3",
               "style": {
                "width": 562.6,
                "height": 24.0,
                "left": 0,
                "top": 0
               },
               "kind": "heading",
               "level": 3,
               "children": [
                {
                 "id": "76:309",
                 "name": "Registered sender match",
                 "style": {
                  "width": 562.6,
                  "height": 24.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "Manrope, Arial, sans-serif",
                  "fontSize": 16.0,
                  "fontWeight": 500,
                  "lineHeight": "24.0px",
                  "letterSpacing": 0,
                  "color": "rgba(243,234,240,1.0)"
                 },
                 "kind": "text",
                 "text": "Registered sender match"
                }
               ]
              },
              {
               "id": "76:310",
               "name": "Container",
               "style": {
                "width": 562.6,
                "height": 29.0,
                "left": 0,
                "top": 39.0
               },
               "children": [
                {
                 "id": "76:311",
                 "name": "Check whether the visible sender address matches a registered account.",
                 "style": {
                  "width": 562.6,
                  "height": 29.0,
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
                 "text": "Check whether the visible sender address matches a registered account."
                }
               ]
              }
             ]
            },
            {
             "id": "76:312",
             "name": "Container",
             "style": {
              "width": 562.6,
              "height": 83.0,
              "left": 584.6,
              "top": 20.0
             },
             "children": [
              {
               "id": "76:313",
               "name": "Heading 3",
               "style": {
                "width": 562.6,
                "height": 24.0,
                "left": 0,
                "top": 0
               },
               "kind": "heading",
               "level": 3,
               "children": [
                {
                 "id": "76:314",
                 "name": "Writing-style candidate",
                 "style": {
                  "width": 562.6,
                  "height": 24.0,
                  "left": 0,
                  "top": 0,
                  "fontFamily": "Manrope, Arial, sans-serif",
                  "fontSize": 16.0,
                  "fontWeight": 500,
                  "lineHeight": "24.0px",
                  "letterSpacing": 0,
                  "color": "rgba(243,234,240,1.0)"
                 },
                 "kind": "text",
                 "text": "Writing-style candidate"
                }
               ]
              },
              {
               "id": "76:315",
               "name": "Container",
               "style": {
                "width": 562.6,
                "height": 29.0,
                "left": 0,
                "top": 39.0
               },
               "children": [
                {
                 "id": "76:316",
                 "name": "Show the saved B0–B4 candidate when your trained model is connected.",
                 "style": {
                  "width": 562.6,
                  "height": 29.0,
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
                 "text": "Show the saved B0–B4 candidate when your trained model is connected."
                }
               ]
              }
             ]
            }
           ]
          },
          {
           "id": "76:317",
           "name": "Container",
           "style": {
            "width": 1147.2,
            "height": 29.0,
            "left": 24.8,
            "top": 264.7
           },
           "children": [
            {
             "id": "76:318",
             "name": "Checks run automatically on submission. A matching address or writing style is not proof of identity.",
             "style": {
              "width": 1147.2,
              "height": 29.0,
              "left": 0,
              "top": 0,
              "fontFamily": "DM Sans, Arial, sans-serif",
              "fontSize": 15.0,
              "fontWeight": 400,
              "lineHeight": "28.5px",
              "letterSpacing": 0,
              "color": "rgba(189,172,183,1.0)"
             },
             "kind": "text",
             "text": "Checks run automatically on submission. A matching address or writing style is not proof of identity."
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
     "id": "76:319",
     "name": "Footer",
     "style": {
      "width": 1211.8,
      "height": 50.8,
      "left": 0,
      "top": 980.6,
      "borderTop": "0.8px solid rgba(255,255,255,0.094)"
     },
     "kind": "footer",
     "children": [
      {
       "id": "76:320",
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
       "id": "76:321",
       "name": "Container",
       "style": {
        "width": 244.58,
        "height": 18.0,
        "left": 967.21,
        "top": 16.8
       },
       "children": [
        {
         "id": "76:322",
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
   "id": "76:323",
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
     "id": "76:324",
     "name": "Link:margin",
     "style": {
      "width": 212.4,
      "height": 72.0,
      "left": 18.8,
      "top": 25.8
     },
     "children": [
      {
       "id": "76:325",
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
       "href": "http://localhost:3000/employee/dashboard/",
       "children": [
        {
         "id": "76:326",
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
         "id": "76:327",
         "name": "Strong",
         "style": {
          "width": 122.44,
          "height": 37.0,
          "left": 53.0,
          "top": 3.5
         },
         "children": [
          {
           "id": "76:328",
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
     "id": "76:329",
     "name": "Margin",
     "style": {
      "width": 212.4,
      "height": 34.0,
      "left": 18.8,
      "top": 97.8
     },
     "children": [
      {
       "id": "76:330",
       "name": "Container",
       "style": {
        "width": 188.4,
        "height": 16.0,
        "left": 12.0,
        "top": 0
       },
       "children": [
        {
         "id": "76:331",
         "name": "EMPLOYEE PORTAL",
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
         "text": "EMPLOYEE PORTAL"
        }
       ]
      }
     ]
    },
    {
     "id": "76:332",
     "name": "Nav - Workspace navigation",
     "style": {
      "width": 212.4,
      "height": 206.6,
      "left": 18.8,
      "top": 131.8
     },
     "kind": "nav",
     "children": [
      {
       "id": "76:333",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 0,
        "borderRadius": "24.0px 24.0px 24.0px 24.0px"
       },
       "kind": "action",
       "label": "My dashboard",
       "context": "My dashboard Email Security Sender results My training",
       "children": [
        {
         "id": "76:334",
         "name": "Text",
         "style": {
          "width": 93.15,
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
         "text": "My dashboard"
        }
       ]
      },
      {
       "id": "76:335",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 53.4,
        "borderRadius": "24.0px 24.0px 24.0px 24.0px"
       },
       "kind": "action",
       "label": "Email Security",
       "context": "My dashboard Email Security Sender results My training",
       "children": [
        {
         "id": "76:336",
         "name": "Text",
         "style": {
          "width": 92.14,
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
         "text": "Email Security"
        }
       ]
      },
      {
       "id": "76:337",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 106.8,
        "background": "linear-gradient(97.189deg, rgba(120,25,57,1.0) 0%, rgba(77,20,40,1.0) 100.0%)",
        "borderRadius": "24.0px 24.0px 24.0px 24.0px",
        "boxShadow": "inset 0px 1.0px 0px 0px rgba(234,196,210,0.1)"
       },
       "kind": "action",
       "label": "Sender results",
       "context": "My dashboard Email Security Sender results My training",
       "children": [
        {
         "id": "76:338",
         "name": "Text",
         "style": {
          "width": 93.3,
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
         "text": "Sender results"
        }
       ]
      },
      {
       "id": "76:339",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 160.2,
        "borderRadius": "24.0px 24.0px 24.0px 24.0px"
       },
       "kind": "action",
       "label": "My training",
       "context": "My dashboard Email Security Sender results My training",
       "children": [
        {
         "id": "76:340",
         "name": "Text",
         "style": {
          "width": 72.19,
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
         "text": "My training"
        }
       ]
      }
     ]
    },
    {
     "id": "76:341",
     "name": "Button:margin",
     "style": {
      "width": 212.4,
      "height": 273.4,
      "left": 18.8,
      "top": 338.4
     },
     "children": [
      {
       "id": "76:342",
       "name": "Button",
       "style": {
        "width": 212.4,
        "height": 46.0,
        "left": 0,
        "top": 227.4,
        "background": "rgba(255,255,255,0.016)",
        "borderRadius": "22.0px 22.0px 22.0px 22.0px",
        "border": "1.0px solid rgba(255,255,255,0.094)"
       },
       "kind": "action",
       "label": "Sign out",
       "context": "Sign out",
       "children": [
        {
         "id": "76:343",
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
 "id": 29,
 "name": "Sender results",
 "path": "/employee/sender-results",
 "dialog": false,
 "width": 1520.8,
 "height": 1031.0
};
export default function EmployeeSenderResults(props) {
  return <DesignScreen design={design} meta={meta} {...props} />;
}
