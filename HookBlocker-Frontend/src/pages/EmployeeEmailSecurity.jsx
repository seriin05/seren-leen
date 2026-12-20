import React from "react";
import { DesignScreen } from "../components/DesignScreen.jsx";

// Original Figma geometry, text and styling for this screen.
export const design = {
 "id": "76:164",
 "name": "Email Security",
 "style": {
  "width": 1520.8,
  "height": 1012.1,
  "background": "linear-gradient(rgba(9,9,9,1.0), rgba(9,9,9,1.0)), rgba(255,255,255,1.0)"
 },
 "children": [
  {
   "id": "76:165",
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
   "id": "76:166",
   "name": "Container",
   "style": {
    "width": 1236.8,
    "height": 1012.1,
    "left": 284.0,
    "top": 0
   },
   "children": [
    {
     "id": "76:167",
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
       "id": "76:168",
       "name": "Paragraph",
       "style": {
        "width": 170.07,
        "height": 20.0,
        "left": 23.8,
        "top": 23.5
       },
       "children": [
        {
         "id": "76:169",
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
         "id": "76:170",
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
         "id": "76:171",
         "name": "Text",
         "style": {
          "width": 82.16,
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
         "text": "Email Security"
        }
       ]
      },
      {
       "id": "76:172",
       "name": "Container",
       "style": {
        "width": 90.0,
        "height": 36.0,
        "left": 1086.0,
        "top": 15.5
       },
       "children": [
        {
         "id": "76:173",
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
           "id": "76:174",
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
             "id": "76:175",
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
         "id": "76:176",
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
           "id": "76:177",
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
     "id": "76:178",
     "name": "Main",
     "style": {
      "width": 1236.8,
      "height": 877.0,
      "left": 0,
      "top": 84.85
     },
     "kind": "main",
     "children": [
      {
       "id": "76:179",
       "name": "Container",
       "style": {
        "width": 1196.8,
        "height": 809.0,
        "left": 14.0,
        "top": 30.0
       },
       "children": [
        {
         "id": "76:180",
         "name": "Container",
         "style": {
          "width": 1196.8,
          "height": 106.6,
          "left": 0,
          "top": 0
         },
         "children": [
          {
           "id": "76:181",
           "name": "Container",
           "style": {
            "width": 350.65,
            "height": 106.7,
            "left": 0,
            "top": -0.4
           },
           "children": [
            {
             "id": "76:182",
             "name": "Container",
             "style": {
              "width": 350.65,
              "height": 19.7,
              "left": 0,
              "top": 0
             },
             "children": [
              {
               "id": "76:183",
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
             "id": "76:184",
             "name": "Heading 1",
             "style": {
              "width": 350.65,
              "height": 48.0,
              "left": 0,
              "top": 25.7
             },
             "kind": "heading",
             "level": 1,
             "children": [
              {
               "id": "76:185",
               "name": "Text",
               "style": {
                "width": 198.6,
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
               "text": "Email Security"
              }
             ]
            },
            {
             "id": "76:186",
             "name": "Container",
             "style": {
              "width": 350.65,
              "height": 27.0,
              "left": 0,
              "top": 79.7
             },
             "children": [
              {
               "id": "76:187",
               "name": "Text",
               "style": {
                "width": 350.65,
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
               "text": "Analyze a message and keep every result in one place."
              }
             ]
            }
           ]
          }
         ]
        },
        {
         "id": "76:188",
         "name": "Section",
         "style": {
          "width": 1196.8,
          "height": 157.6,
          "left": 0,
          "top": 132.2,
          "background": "linear-gradient(100.447deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
          "borderRadius": "18.0px 18.0px 18.0px 18.0px",
          "border": "1.0px solid rgba(255,255,255,0.094)",
          "backdropFilter": "blur(18.0px)",
          "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
         },
         "kind": "section",
         "children": [
          {
           "id": "76:189",
           "name": "Container",
           "style": {
            "width": 1147.2,
            "height": 27.0,
            "left": 24.8,
            "top": 26.2
           },
           "children": [
            {
             "id": "76:190",
             "name": "Heading 2",
             "style": {
              "width": 98.56,
              "height": 25.5,
              "left": 0,
              "top": 0.75
             },
             "kind": "heading",
             "level": 2,
             "children": [
              {
               "id": "76:191",
               "name": "Text",
               "style": {
                "width": 98.56,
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
               "text": "Find an email"
              }
             ]
            },
            {
             "id": "76:192",
             "name": "Background+Border",
             "style": {
              "width": 93.88,
              "height": 27.0,
              "left": 1053.32,
              "top": 0,
              "background": "rgba(52,35,50,1.0)",
              "borderRadius": "13.0px 13.0px 13.0px 13.0px",
              "border": "1.0px solid rgba(255,255,255,0.047)"
             },
             "children": [
              {
               "id": "76:193",
               "name": "Text",
               "style": {
                "width": 76.28,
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
               "text": "Not connected"
              }
             ]
            }
           ]
          },
          {
           "id": "76:194",
           "name": "Overlay+Border",
           "style": {
            "width": 1147.2,
            "height": 58.6,
            "left": 24.8,
            "top": 74.2,
            "background": "rgba(57,20,39,0.4)",
            "borderRadius": "13.0px 13.0px 13.0px 13.0px",
            "border": "1.0px solid rgba(138,71,103,0.25)"
           },
           "children": [
            {
             "id": "76:195",
             "name": "Text",
             "style": {
              "width": 439.34,
              "height": 25.0,
              "left": 16.8,
              "top": 16.8,
              "fontFamily": "DM Sans, Arial, sans-serif",
              "fontSize": 13.0,
              "fontWeight": 400,
              "lineHeight": "24.7px",
              "letterSpacing": 0,
              "color": "rgba(207,166,192,1.0)"
             },
             "kind": "text",
             "text": "Your mailbox needs attention. Contact your security team to finish setup."
            }
           ]
          }
         ]
        },
        {
         "id": "76:196",
         "name": "Container",
         "style": {
          "width": 1196.8,
          "height": 106.6,
          "left": 0,
          "top": 315.4
         },
         "children": [
          {
           "id": "76:197",
           "name": "Container",
           "style": {
            "width": 358.44,
            "height": 106.7,
            "left": 0,
            "top": -0.4
           },
           "children": [
            {
             "id": "76:198",
             "name": "Container",
             "style": {
              "width": 358.44,
              "height": 19.7,
              "left": 0,
              "top": 0
             },
             "children": [
              {
               "id": "76:199",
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
             "id": "76:200",
             "name": "Heading 1",
             "style": {
              "width": 358.44,
              "height": 48.0,
              "left": 0,
              "top": 25.7
             },
             "kind": "heading",
             "level": 1,
             "children": [
              {
               "id": "76:201",
               "name": "Text",
               "style": {
                "width": 220.33,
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
               "text": "Analysis history"
              }
             ]
            },
            {
             "id": "76:202",
             "name": "Container",
             "style": {
              "width": 358.44,
              "height": 27.0,
              "left": 0,
              "top": 79.7
             },
             "children": [
              {
               "id": "76:203",
               "name": "Text",
               "style": {
                "width": 358.44,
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
               "text": "Every submitted email is saved here with its AI analysis."
              }
             ]
            }
           ]
          }
         ]
        },
        {
         "id": "76:204",
         "name": "Section",
         "style": {
          "width": 1196.8,
          "height": 361.4,
          "left": 0,
          "top": 447.6,
          "background": "linear-gradient(113.183deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
          "borderRadius": "18.0px 18.0px 18.0px 18.0px",
          "border": "1.0px solid rgba(255,255,255,0.094)",
          "backdropFilter": "blur(18.0px)",
          "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
         },
         "kind": "section",
         "children": [
          {
           "id": "76:205",
           "name": "Container",
           "style": {
            "width": 1147.2,
            "height": 46.5,
            "left": 24.8,
            "top": 26.2
           },
           "children": [
            {
             "id": "76:206",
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
               "id": "76:207",
               "name": "My report history",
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
               "text": "My report history"
              }
             ]
            }
           ]
          },
          {
           "id": "76:208",
           "name": "Input - Search reports",
           "style": {
            "width": 520.0,
            "height": 47.0,
            "left": 24.8,
            "top": 72.7,
            "background": "rgba(16,11,16,0.66)",
            "borderRadius": "11.0px 11.0px 11.0px 11.0px",
            "border": "1.0px solid rgba(255,255,255,0.15)",
            "overflow": "hidden"
           },
           "kind": "input",
           "label": "My report history",
           "value": "Search reports…",
           "inputType": "search"
          },
          {
           "id": "76:211",
           "name": "Table → Header → Row",
           "style": {
            "width": 1147.2,
            "height": 67.2,
            "left": 24.8,
            "top": 119.7,
            "overflow": "hidden"
           },
           "children": [
            {
             "id": "76:212",
             "name": "Cell",
             "style": {
              "width": 213.81,
              "height": 45.2,
              "left": -0.005,
              "top": 22.0,
              "background": "rgba(255,255,255,0.016)"
             },
             "children": [
              {
               "id": "76:213",
               "name": "Text",
               "style": {
                "width": 48.76,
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
               "text": "Message"
              }
             ]
            },
            {
             "id": "76:214",
             "name": "Cell",
             "style": {
              "width": 186.84,
              "height": 45.2,
              "left": 213.805,
              "top": 22.0,
              "background": "rgba(255,255,255,0.016)"
             },
             "children": [
              {
               "id": "76:215",
               "name": "Text",
               "style": {
                "width": 40.09,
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
               "text": "Verdict"
              }
             ]
            },
            {
             "id": "76:216",
             "name": "Cell",
             "style": {
              "width": 165.93,
              "height": 45.2,
              "left": 400.645,
              "top": 22.0,
              "background": "rgba(255,255,255,0.016)"
             },
             "children": [
              {
               "id": "76:217",
               "name": "Text",
               "style": {
                "width": 33.36,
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
               "text": "AI risk"
              }
             ]
            },
            {
             "id": "76:218",
             "name": "Cell",
             "style": {
              "width": 298.94,
              "height": 45.2,
              "left": 566.575,
              "top": 22.0,
              "background": "rgba(255,255,255,0.016)"
             },
             "children": [
              {
               "id": "76:219",
               "name": "Text",
               "style": {
                "width": 76.14,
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
               "text": "Sender check"
              }
             ]
            },
            {
             "id": "76:220",
             "name": "Cell",
             "style": {
              "width": 219.45,
              "height": 45.2,
              "left": 865.515,
              "top": 22.0,
              "background": "rgba(255,255,255,0.016)"
             },
             "children": [
              {
               "id": "76:221",
               "name": "Text",
               "style": {
                "width": 50.58,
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
               "text": "Analyzed"
              }
             ]
            },
            {
             "id": "76:222",
             "name": "Cell",
             "style": {
              "width": 62.24,
              "height": 45.2,
              "left": 1084.965,
              "top": 22.0,
              "background": "rgba(255,255,255,0.016)"
             },
             "children": []
            }
           ]
          },
          {
           "id": "76:223",
           "name": "Container",
           "style": {
            "width": 1147.2,
            "height": 149.7,
            "left": 24.8,
            "top": 186.9
           },
           "children": [
            {
             "id": "76:224",
             "name": "Heading 3",
             "style": {
              "width": 1111.2,
              "height": 26.0,
              "left": 18.0,
              "top": 34.4
             },
             "kind": "heading",
             "level": 3,
             "children": [
              {
               "id": "76:225",
               "name": "Text",
               "style": {
                "width": 230.05,
                "height": 26.0,
                "left": 440.575,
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
               "text": "Your reports will appear here."
              }
             ]
            },
            {
             "id": "76:226",
             "name": "Container",
             "style": {
              "width": 1111.2,
              "height": 27.0,
              "left": 18.0,
              "top": 73.7
             },
             "children": [
              {
               "id": "76:227",
               "name": "Text",
               "style": {
                "width": 256.95,
                "height": 27.0,
                "left": 427.125,
                "top": 0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 14.0,
                "fontWeight": 400,
                "lineHeight": "26.6px",
                "letterSpacing": 0,
                "textAlign": "center",
                "color": "rgba(186,163,178,1.0)"
               },
               "kind": "text",
               "text": "Analyze a message to start your history."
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
     "id": "76:228",
     "name": "Footer",
     "style": {
      "width": 1211.8,
      "height": 50.8,
      "left": 0,
      "top": 961.7,
      "borderTop": "0.8px solid rgba(255,255,255,0.094)"
     },
     "kind": "footer",
     "children": [
      {
       "id": "76:229",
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
       "id": "76:230",
       "name": "Container",
       "style": {
        "width": 244.58,
        "height": 18.0,
        "left": 967.21,
        "top": 16.8
       },
       "children": [
        {
         "id": "76:231",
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
   "id": "76:232",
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
     "id": "76:233",
     "name": "Link:margin",
     "style": {
      "width": 212.4,
      "height": 72.0,
      "left": 18.8,
      "top": 25.8
     },
     "children": [
      {
       "id": "76:234",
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
         "id": "76:235",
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
         "id": "76:236",
         "name": "Strong",
         "style": {
          "width": 122.44,
          "height": 37.0,
          "left": 53.0,
          "top": 3.5
         },
         "children": [
          {
           "id": "76:237",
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
     "id": "76:238",
     "name": "Margin",
     "style": {
      "width": 212.4,
      "height": 34.0,
      "left": 18.8,
      "top": 97.8
     },
     "children": [
      {
       "id": "76:239",
       "name": "Container",
       "style": {
        "width": 188.4,
        "height": 16.0,
        "left": 12.0,
        "top": 0
       },
       "children": [
        {
         "id": "76:240",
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
     "id": "76:241",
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
       "id": "76:242",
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
         "id": "76:243",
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
       "id": "76:244",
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
       "label": "Email Security",
       "context": "My dashboard Email Security Sender results My training",
       "children": [
        {
         "id": "76:245",
         "name": "Text",
         "style": {
          "width": 92.13,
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
         "text": "Email Security"
        }
       ]
      },
      {
       "id": "76:246",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 106.8,
        "borderRadius": "24.0px 24.0px 24.0px 24.0px"
       },
       "kind": "action",
       "label": "Sender results",
       "context": "My dashboard Email Security Sender results My training",
       "children": [
        {
         "id": "76:247",
         "name": "Text",
         "style": {
          "width": 93.31,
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
         "text": "Sender results"
        }
       ]
      },
      {
       "id": "76:248",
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
         "id": "76:249",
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
     "id": "76:250",
     "name": "Button:margin",
     "style": {
      "width": 212.4,
      "height": 273.4,
      "left": 18.8,
      "top": 338.4
     },
     "children": [
      {
       "id": "76:251",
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
         "id": "76:252",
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
 "id": 27,
 "name": "Email Security",
 "path": "/employee/email-security",
 "dialog": false,
 "width": 1520.8,
 "height": 1012.1
};
export default function EmployeeEmailSecurity(props) {
  return <DesignScreen design={design} meta={meta} {...props} />;
}
