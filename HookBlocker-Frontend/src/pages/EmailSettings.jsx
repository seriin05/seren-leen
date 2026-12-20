import React from "react";
import { DesignScreen } from "../components/DesignScreen.jsx";

// Original Figma geometry, text and styling for this screen.
export const design = {
 "id": "72:2",
 "name": "Email Settings",
 "style": {
  "width": 1512.8,
  "height": 1146.1,
  "background": "linear-gradient(rgba(9,9,9,1.0), rgba(9,9,9,1.0)), rgba(255,255,255,1.0)"
 },
 "children": [
  {
   "id": "72:3",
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
   "id": "72:4",
   "name": "Container",
   "style": {
    "width": 1228.8,
    "height": 1146.1,
    "left": 284.0,
    "top": 0
   },
   "children": [
    {
     "id": "72:5",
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
       "id": "72:6",
       "name": "Paragraph",
       "style": {
        "width": 169.34,
        "height": 20.0,
        "left": 23.8,
        "top": 23.5
       },
       "children": [
        {
         "id": "72:7",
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
         "id": "72:8",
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
         "id": "72:9",
         "name": "Text",
         "style": {
          "width": 81.43,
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
         "text": "Email Settings"
        }
       ]
      },
      {
       "id": "72:10",
       "name": "Container",
       "style": {
        "width": 90.0,
        "height": 36.0,
        "left": 1078.0,
        "top": 15.5
       },
       "children": [
        {
         "id": "72:11",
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
         "context": "DS",
         "href": "http://localhost:3000/security/notifications/",
         "children": [
          {
           "id": "72:12",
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
             "id": "72:13",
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
         "id": "72:14",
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
         "context": "DS",
         "children": [
          {
           "id": "72:15",
           "name": "Text",
           "style": {
            "width": 15.22,
            "height": 20.0,
            "left": 10.39,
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
           "text": "DS"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "id": "72:16",
     "name": "Main",
     "style": {
      "width": 1228.8,
      "height": 1015.9,
      "left": 0,
      "top": 82.4
     },
     "kind": "main",
     "children": [
      {
       "id": "72:17",
       "name": "Container",
       "style": {
        "width": 1188.8,
        "height": 947.9,
        "left": 14.0,
        "top": 30.0
       },
       "children": [
        {
         "id": "72:18",
         "name": "Container",
         "style": {
          "width": 1188.8,
          "height": 106.6,
          "left": 0,
          "top": 0
         },
         "children": [
          {
           "id": "72:19",
           "name": "Container",
           "style": {
            "width": 417.35,
            "height": 106.6,
            "left": 0,
            "top": 0
           },
           "children": [
            {
             "id": "72:20",
             "name": "Container",
             "style": {
              "width": 417.35,
              "height": 19.7,
              "left": 0,
              "top": -0.7
             },
             "children": [
              {
               "id": "72:21",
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
             "id": "72:22",
             "name": "Heading 1",
             "style": {
              "width": 417.35,
              "height": 48.0,
              "left": 0,
              "top": 25.0
             },
             "kind": "heading",
             "level": 1,
             "children": [
              {
               "id": "72:23",
               "name": "Text",
               "style": {
                "width": 201.3,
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
               "text": "Email Settings"
              }
             ]
            },
            {
             "id": "72:24",
             "name": "Container",
             "style": {
              "width": 417.35,
              "height": 27.0,
              "left": 0,
              "top": 79.3
             },
             "children": [
              {
               "id": "72:25",
               "name": "Text",
               "style": {
                "width": 417.35,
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
               "text": "Configure email sending, mailbox access, and training reminders."
              }
             ]
            }
           ]
          },
          {
           "id": "72:26",
           "name": "Button",
           "style": {
            "width": 119.45,
            "height": 41.6,
            "left": 1069.35,
            "top": 32.5,
            "background": "rgba(255,255,255,0.016)",
            "borderRadius": "22.0px 22.0px 22.0px 22.0px",
            "border": "1.0px solid rgba(255,255,255,0.133)"
           },
           "kind": "action",
           "label": "Refresh status",
           "context": "HOOK BLOCKER WORKSPACE Email Settings Configure email sending, mailbox access, and training reminders. Refresh status",
           "children": [
            {
             "id": "72:27",
             "name": "Text",
             "style": {
              "width": 85.85,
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
             "text": "Refresh status"
            }
           ]
          }
         ]
        },
        {
         "id": "72:28",
         "name": "Container",
         "style": {
          "width": 1188.8,
          "height": 144.0,
          "left": 0,
          "top": 128.6
         },
         "children": [
          {
           "id": "72:29",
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
             "id": "72:30",
             "name": "Container",
             "style": {
              "width": 247.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "72:31",
               "name": "Application",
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
               "text": "Application"
              }
             ]
            },
            {
             "id": "72:32",
             "name": "Strong",
             "style": {
              "width": 247.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "72:33",
               "name": "Server connected",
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
               "text": "Server connected"
              }
             ]
            },
            {
             "id": "72:34",
             "name": "Small",
             "style": {
              "width": 247.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "72:35",
               "name": "Current data mode",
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
               "text": "Current data mode"
              }
             ]
            }
           ]
          },
          {
           "id": "72:36",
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
             "id": "72:37",
             "name": "Container",
             "style": {
              "width": 247.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "72:38",
               "name": "Email sending",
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
               "text": "Email sending"
              }
             ]
            },
            {
             "id": "72:39",
             "name": "Strong",
             "style": {
              "width": 247.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "72:40",
               "name": "Not configured",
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
               "text": "Not configured"
              }
             ]
            },
            {
             "id": "72:41",
             "name": "Small",
             "style": {
              "width": 247.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "72:42",
               "name": "Provider credentials",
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
               "text": "Provider credentials"
              }
             ]
            }
           ]
          },
          {
           "id": "72:43",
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
             "id": "72:44",
             "name": "Container",
             "style": {
              "width": 247.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "72:45",
               "name": "Sender domain",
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
               "text": "Sender domain"
              }
             ]
            },
            {
             "id": "72:46",
             "name": "Strong",
             "style": {
              "width": 247.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "72:47",
               "name": "Not verified",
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
               "text": "Not verified"
              }
             ]
            },
            {
             "id": "72:48",
             "name": "Small",
             "style": {
              "width": 247.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "72:49",
               "name": "Verified provider domain",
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
               "text": "Verified provider domain"
              }
             ]
            }
           ]
          },
          {
           "id": "72:50",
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
             "id": "72:51",
             "name": "Container",
             "style": {
              "width": 247.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "72:52",
               "name": "Gmail API",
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
               "text": "Gmail API"
              }
             ]
            },
            {
             "id": "72:53",
             "name": "Strong",
             "style": {
              "width": 247.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "72:54",
               "name": "Not configured",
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
               "text": "Not configured"
              }
             ]
            },
            {
             "id": "72:55",
             "name": "Small",
             "style": {
              "width": 247.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "72:56",
               "name": "OAuth credentials",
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
               "text": "OAuth credentials"
              }
             ]
            }
           ]
          }
         ]
        },
        {
         "id": "72:57",
         "name": "Container",
         "style": {
          "width": 1188.8,
          "height": 571.7,
          "left": 0,
          "top": 294.6
         },
         "children": [
          {
           "id": "72:58",
           "name": "Section",
           "style": {
            "width": 583.4,
            "height": 548.9,
            "left": 0,
            "top": 0,
            "background": "linear-gradient(143.157deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "72:59",
             "name": "Container",
             "style": {
              "width": 533.8,
              "height": 25.5,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "72:60",
               "name": "Heading 2",
               "style": {
                "width": 533.8,
                "height": 26.0,
                "left": 0,
                "top": -0.55
               },
               "kind": "heading",
               "level": 2,
               "children": [
                {
                 "id": "72:61",
                 "name": "Sender & delivery settings",
                 "style": {
                  "width": 533.8,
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
                 "text": "Sender & delivery settings"
                }
               ]
              }
             ]
            },
            {
             "id": "72:62",
             "name": "Form",
             "style": {
              "width": 533.8,
              "height": 390.2,
              "left": 24.8,
              "top": 71.3
             },
             "kind": "form",
             "children": [
              {
               "id": "72:63",
               "name": "Label",
               "style": {
                "width": 533.8,
                "height": 77.6,
                "left": 0,
                "top": 0
               },
               "children": [
                {
                 "id": "72:64",
                 "name": "Container",
                 "style": {
                  "width": 533.8,
                  "height": 23.0,
                  "left": 0,
                  "top": 0
                 },
                 "children": [
                  {
                   "id": "72:65",
                   "name": "Sender display name",
                   "style": {
                    "width": 533.8,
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
                   "text": "Sender display name"
                  }
                 ]
                },
                {
                 "id": "72:66",
                 "name": "Input",
                 "style": {
                  "width": 533.8,
                  "height": 46.6,
                  "left": 0,
                  "top": 31.0,
                  "background": "rgba(16,11,16,0.66)",
                  "borderRadius": "11.0px 11.0px 11.0px 11.0px",
                  "border": "1.0px solid rgba(255,255,255,0.15)",
                  "overflow": "hidden"
                 },
                 "kind": "input",
                 "label": "Sender display name",
                 "value": "",
                 "inputType": "text"
                }
               ]
              },
              {
               "id": "72:67",
               "name": "Label",
               "style": {
                "width": 533.8,
                "height": 96.0,
                "left": 0,
                "top": 77.6
               },
               "children": [
                {
                 "id": "72:68",
                 "name": "Container",
                 "style": {
                  "width": 533.8,
                  "height": 23.0,
                  "left": 0,
                  "top": 18.0
                 },
                 "children": [
                  {
                   "id": "72:69",
                   "name": "Verified sender address",
                   "style": {
                    "width": 533.8,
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
                   "text": "Verified sender address"
                  }
                 ]
                },
                {
                 "id": "72:70",
                 "name": "Input",
                 "style": {
                  "width": 533.8,
                  "height": 47.0,
                  "left": 0,
                  "top": 49.0,
                  "background": "rgba(16,11,16,0.66)",
                  "borderRadius": "11.0px 11.0px 11.0px 11.0px",
                  "border": "1.0px solid rgba(255,255,255,0.15)",
                  "overflow": "hidden"
                 },
                 "kind": "input",
                 "label": "Verified sender address",
                 "value": "security@your-domain.com",
                 "inputType": "text"
                }
               ]
              },
              {
               "id": "72:73",
               "name": "Label",
               "style": {
                "width": 533.8,
                "height": 59.8,
                "left": 0,
                "top": 173.6
               },
               "children": [
                {
                 "id": "72:74",
                 "name": "Input",
                 "style": {
                  "width": 17.6,
                  "height": 17.6,
                  "left": 4.0,
                  "top": 28.6,
                  "background": "rgba(255,255,255,1.0)",
                  "borderRadius": "2.5px 2.5px 2.5px 2.5px",
                  "border": "1.0px solid rgba(118,118,118,1.0)"
                 },
                 "kind": "input",
                 "label": "Automatic training reminders",
                 "value": "",
                 "inputType": "checkbox"
                },
                {
                 "id": "72:75",
                 "name": "Text",
                 "style": {
                  "width": 194.94,
                  "height": 24.0,
                  "left": 35.8,
                  "top": 25.4,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 14.4,
                  "fontWeight": 400,
                  "lineHeight": "23.0px",
                  "letterSpacing": 0,
                  "color": "rgba(243,234,240,1.0)"
                 },
                 "kind": "text",
                 "text": "Automatic training reminders"
                }
               ]
              },
              {
               "id": "72:76",
               "name": "Container",
               "style": {
                "width": 533.8,
                "height": 110.6,
                "left": 0,
                "top": 233.4
               },
               "children": [
                {
                 "id": "72:77",
                 "name": "Label:margin",
                 "style": {
                  "width": 258.9,
                  "height": 110.6,
                  "left": 0,
                  "top": 0
                 },
                 "children": [
                  {
                   "id": "72:78",
                   "name": "Label",
                   "style": {
                    "width": 258.9,
                    "height": 77.6,
                    "left": 0,
                    "top": 18.0
                   },
                   "children": [
                    {
                     "id": "72:79",
                     "name": "Container",
                     "style": {
                      "width": 258.9,
                      "height": 23.0,
                      "left": 0,
                      "top": 0
                     },
                     "children": [
                      {
                       "id": "72:80",
                       "name": "Reminder interval (days)",
                       "style": {
                        "width": 258.9,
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
                       "text": "Reminder interval (days)"
                      }
                     ]
                    },
                    {
                     "id": "72:81",
                     "name": "Input",
                     "style": {
                      "width": 258.9,
                      "height": 46.6,
                      "left": 0,
                      "top": 31.0,
                      "background": "rgba(16,11,16,0.66)",
                      "borderRadius": "11.0px 11.0px 11.0px 11.0px",
                      "border": "1.0px solid rgba(255,255,255,0.15)",
                      "overflow": "hidden"
                     },
                     "kind": "input",
                     "label": "Reminder interval (days)",
                     "value": "3",
                     "inputType": "text"
                    }
                   ]
                  }
                 ]
                },
                {
                 "id": "72:88",
                 "name": "Label:margin",
                 "style": {
                  "width": 258.9,
                  "height": 110.6,
                  "left": 274.9,
                  "top": 0
                 },
                 "children": [
                  {
                   "id": "72:89",
                   "name": "Label",
                   "style": {
                    "width": 258.9,
                    "height": 77.6,
                    "left": 0,
                    "top": 18.0
                   },
                   "children": [
                    {
                     "id": "72:90",
                     "name": "Container",
                     "style": {
                      "width": 258.9,
                      "height": 23.0,
                      "left": 0,
                      "top": 0
                     },
                     "children": [
                      {
                       "id": "72:91",
                       "name": "Message & chat retention (days)",
                       "style": {
                        "width": 258.9,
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
                       "text": "Message & chat retention (days)"
                      }
                     ]
                    },
                    {
                     "id": "72:92",
                     "name": "Input",
                     "style": {
                      "width": 258.9,
                      "height": 46.6,
                      "left": 0,
                      "top": 31.0,
                      "background": "rgba(16,11,16,0.66)",
                      "borderRadius": "11.0px 11.0px 11.0px 11.0px",
                      "border": "1.0px solid rgba(255,255,255,0.15)",
                      "overflow": "hidden"
                     },
                     "kind": "input",
                     "label": "Message & chat retention (days)",
                     "value": "90",
                     "inputType": "text"
                    }
                   ]
                  }
                 ]
                }
               ]
              },
              {
               "id": "72:99",
               "name": "Button",
               "style": {
                "width": 113.59,
                "height": 41.6,
                "left": 0,
                "top": 344.0,
                "background": "linear-gradient(116.735deg, rgba(150,51,81,1.0) 0%, rgba(94,20,46,1.0) 100.0%)",
                "borderRadius": "22.0px 22.0px 22.0px 22.0px",
                "border": "1.0px solid rgba(207,123,155,0.4)",
                "boxShadow": "inset 0px 1.0px 0px 1.0px rgba(237,187,212,0.13)"
               },
               "kind": "action",
               "label": "Save settings",
               "context": "Sender display name Verified sender address security@your-domain.com Automatic training reminders Reminder interval (days) 3 Message & chat retention (days) 90 Save settings",
               "children": [
                {
                 "id": "72:100",
                 "name": "Text",
                 "style": {
                  "width": 79.99,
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
                 "text": "Save settings"
                }
               ]
              }
             ]
            },
            {
             "id": "72:101",
             "name": "Button",
             "style": {
              "width": 164.9,
              "height": 41.6,
              "left": 24.8,
              "top": 482.5,
              "background": "rgba(255,255,255,0.016)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(255,255,255,0.133)"
             },
             "kind": "action",
             "label": "Send test to my email",
             "context": "Sender & delivery settings Sender display name Verified sender address security@your-domain.com Automatic training reminders Reminder interval (days) 3 Message & chat retention (days) 90 Save settings Send test to my email",
             "children": [
              {
               "id": "72:102",
               "name": "Text",
               "style": {
                "width": 131.3,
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
               "text": "Send test to my email"
              }
             ]
            }
           ]
          },
          {
           "id": "72:103",
           "name": "Section",
           "style": {
            "width": 583.4,
            "height": 545.3,
            "left": 605.4,
            "top": 0,
            "background": "linear-gradient(143.157deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "72:104",
             "name": "Container",
             "style": {
              "width": 533.8,
              "height": 25.5,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "72:105",
               "name": "Heading 2",
               "style": {
                "width": 117.11,
                "height": 26.0,
                "left": 0,
                "top": -0.55
               },
               "kind": "heading",
               "level": 2,
               "children": [
                {
                 "id": "72:106",
                 "name": "Text",
                 "style": {
                  "width": 117.11,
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
                 "text": "Mailbox access"
                }
               ]
              }
             ]
            },
            {
             "id": "72:107",
             "name": "Container",
             "style": {
              "width": 533.8,
              "height": 35.0,
              "left": 24.8,
              "top": 65.3
             },
             "children": [
              {
               "id": "72:108",
               "name": "Text",
               "style": {
                "width": 403.56,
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
               "text": "Mailbox connections are managed in Employees & access."
              }
             ]
            },
            {
             "id": "72:109",
             "name": "Link",
             "style": {
              "width": 206.35,
              "height": 41.6,
              "left": 24.8,
              "top": 114.8,
              "background": "rgba(255,255,255,0.016)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(255,255,255,0.133)"
             },
             "kind": "action",
             "label": "Manage employee mailboxes",
             "context": "Mailbox access Mailbox connections are managed in Employees & access. Manage employee mailboxes Credentials are read from the server environment.",
             "children": [
              {
               "id": "72:110",
               "name": "Text",
               "style": {
                "width": 172.75,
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
               "text": "Manage employee mailboxes"
              }
             ]
            },
            {
             "id": "72:111",
             "name": "Overlay+Border",
             "style": {
              "width": 533.8,
              "height": 58.6,
              "left": 24.8,
              "top": 201.5,
              "background": "rgba(57,20,39,0.4)",
              "borderRadius": "13.0px 13.0px 13.0px 13.0px",
              "border": "1.0px solid rgba(138,71,103,0.25)"
             },
             "children": [
              {
               "id": "72:112",
               "name": "Text",
               "style": {
                "width": 300.11,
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
               "text": "Credentials are read from the server environment."
              }
             ]
            }
           ]
          }
         ]
        },
        {
         "id": "72:113",
         "name": "Details",
         "style": {
          "width": 1188.8,
          "height": 59.6,
          "left": 0,
          "top": 888.3,
          "borderRadius": "12.0px 12.0px 12.0px 12.0px",
          "border": "1.0px solid rgba(255,255,255,0.11)"
         },
         "children": [
          {
           "id": "72:114",
           "name": "Slot → Summary",
           "style": {
            "width": 1155.2,
            "height": 26.0,
            "left": 16.8,
            "top": 16.8
           },
           "kind": "action",
           "label": "Connection diagnostics & non-campaign emails",
           "context": "Connection diagnostics & non-campaign emails",
           "children": [
            {
             "id": "72:115",
             "name": "Text",
             "style": {
              "width": 10.55,
              "height": 26.0,
              "left": 0,
              "top": 0,
              "fontFamily": "DM Sans, Arial, sans-serif",
              "fontSize": 16.0,
              "fontWeight": 600,
              "lineHeight": "25.6px",
              "letterSpacing": 0,
              "color": "rgba(245,219,230,1.0)"
             },
             "kind": "text",
             "text": " ",
             "parts": [
              {
               "text": " ",
               "weight": 600
              }
             ]
            },
            {
             "id": "72:116",
             "name": "Text",
             "style": {
              "width": 371.77,
              "height": 26.0,
              "left": 15.66,
              "top": 0,
              "fontFamily": "DM Sans, Arial, sans-serif",
              "fontSize": 16.0,
              "fontWeight": 600,
              "lineHeight": "25.6px",
              "letterSpacing": 0,
              "color": "rgba(245,219,230,1.0)"
             },
             "kind": "text",
             "text": "Connection diagnostics & non-campaign emails"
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
     "id": "72:117",
     "name": "Footer",
     "style": {
      "width": 1203.8,
      "height": 50.8,
      "left": 0,
      "top": 1095.7,
      "borderTop": "0.8px solid rgba(255,255,255,0.094)"
     },
     "kind": "footer",
     "children": [
      {
       "id": "72:118",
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
       "id": "72:119",
       "name": "Container",
       "style": {
        "width": 244.58,
        "height": 18.0,
        "left": 959.21,
        "top": 16.8
       },
       "children": [
        {
         "id": "72:120",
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
   "id": "72:121",
   "name": "Aside",
   "style": {
    "width": 250.0,
    "height": 669.4,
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
     "id": "72:122",
     "name": "Link:margin",
     "style": {
      "width": 212.4,
      "height": 72.0,
      "left": 18.8,
      "top": 25.8
     },
     "children": [
      {
       "id": "72:123",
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
         "id": "72:124",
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
         "id": "72:125",
         "name": "Strong",
         "style": {
          "width": 122.44,
          "height": 37.0,
          "left": 53.0,
          "top": 3.5
         },
         "children": [
          {
           "id": "72:126",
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
     "id": "72:127",
     "name": "Margin",
     "style": {
      "width": 212.4,
      "height": 34.0,
      "left": 18.8,
      "top": 97.8
     },
     "children": [
      {
       "id": "72:128",
       "name": "Container",
       "style": {
        "width": 188.4,
        "height": 16.0,
        "left": 12.0,
        "top": 0
       },
       "children": [
        {
         "id": "72:129",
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
     "id": "72:130",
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
       "id": "72:131",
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
         "id": "72:132",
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
       "id": "72:133",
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
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 0 Sender investigation AI Comparison Email Settings",
       "children": [
        {
         "id": "72:134",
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
       "id": "72:135",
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
         "id": "72:136",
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
       "id": "72:137",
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
         "id": "72:138",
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
       "id": "72:139",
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
         "id": "72:140",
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
       "id": "72:141",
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
         "id": "72:142",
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
         "id": "72:143",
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
           "id": "72:144",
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
       "id": "72:145",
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
         "id": "72:146",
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
       "id": "72:147",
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
         "id": "72:148",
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
       "id": "72:149",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 427.2,
        "background": "linear-gradient(97.189deg, rgba(120,25,57,1.0) 0%, rgba(77,20,40,1.0) 100.0%)",
        "borderRadius": "24.0px 24.0px 24.0px 24.0px",
        "boxShadow": "inset 0px 1.0px 0px 0px rgba(234,196,210,0.1)"
       },
       "kind": "action",
       "label": "Email Settings",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 0 Sender investigation AI Comparison Email Settings",
       "children": [
        {
         "id": "72:150",
         "name": "Text",
         "style": {
          "width": 91.26,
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
         "text": "Email Settings"
        }
       ]
      }
     ]
    },
    {
     "id": "72:151",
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
       "id": "72:152",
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
 "id": 13,
 "name": "Email Settings",
 "path": "/security/email-settings",
 "dialog": false,
 "width": 1512.8,
 "height": 1146.1
};
export default function EmailSettings(props) {
  return <DesignScreen design={design} meta={meta} {...props} />;
}
