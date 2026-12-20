import React from "react";
import { DesignScreen } from "../components/DesignScreen.jsx";

// Original Figma geometry, text and styling for this screen.
export const design = {
 "id": "69:2",
 "name": "Training Dashboard",
 "style": {
  "width": 1520.8,
  "height": 1259.2,
  "background": "linear-gradient(rgba(9,9,9,1.0), rgba(9,9,9,1.0)), rgba(255,255,255,1.0)"
 },
 "children": [
  {
   "id": "69:3",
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
   "id": "69:4",
   "name": "Container",
   "style": {
    "width": 1236.8,
    "height": 1259.2,
    "left": 284.0,
    "top": 0
   },
   "children": [
    {
     "id": "69:5",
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
       "id": "69:6",
       "name": "Paragraph",
       "style": {
        "width": 198.16,
        "height": 20.0,
        "left": 23.8,
        "top": 23.5
       },
       "children": [
        {
         "id": "69:7",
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
         "id": "69:8",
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
         "id": "69:9",
         "name": "Text",
         "style": {
          "width": 110.25,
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
         "text": "Training Dashboard"
        }
       ]
      },
      {
       "id": "69:10",
       "name": "Container",
       "style": {
        "width": 90.0,
        "height": 36.0,
        "left": 1086.0,
        "top": 15.5
       },
       "children": [
        {
         "id": "69:11",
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
           "id": "69:12",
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
             "id": "69:13",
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
         "id": "69:14",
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
           "id": "69:15",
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
     "id": "69:16",
     "name": "Main",
     "style": {
      "width": 1236.8,
      "height": 1125.0,
      "left": 0,
      "top": 84.4
     },
     "kind": "main",
     "children": [
      {
       "id": "69:17",
       "name": "Container",
       "style": {
        "width": 1196.8,
        "height": 1057.0,
        "left": 14.0,
        "top": 30.0
       },
       "children": [
        {
         "id": "69:18",
         "name": "Container",
         "style": {
          "width": 1196.8,
          "height": 106.6,
          "left": 0,
          "top": 0
         },
         "children": [
          {
           "id": "69:19",
           "name": "Container",
           "style": {
            "width": 484.4,
            "height": 106.6,
            "left": 0,
            "top": 0
           },
           "children": [
            {
             "id": "69:20",
             "name": "Container",
             "style": {
              "width": 484.4,
              "height": 19.7,
              "left": 0,
              "top": -0.7
             },
             "children": [
              {
               "id": "69:21",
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
             "id": "69:22",
             "name": "Heading 1",
             "style": {
              "width": 484.4,
              "height": 48.0,
              "left": 0,
              "top": 25.0
             },
             "kind": "heading",
             "level": 1,
             "children": [
              {
               "id": "69:23",
               "name": "Text",
               "style": {
                "width": 270.03,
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
               "text": "Training dashboard"
              }
             ]
            },
            {
             "id": "69:24",
             "name": "Container",
             "style": {
              "width": 484.4,
              "height": 27.0,
              "left": 0,
              "top": 79.3
             },
             "children": [
              {
               "id": "69:25",
               "name": "Text",
               "style": {
                "width": 484.4,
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
               "text": "Welcome back, Security. Awareness, learning, and safer habits in one place."
              }
             ]
            }
           ]
          },
          {
           "id": "69:26",
           "name": "Link",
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
           "context": "HOOK BLOCKER WORKSPACE Training dashboard Welcome back, Security. Awareness, learning, and safer habits in one place. Create campaign",
           "children": [
            {
             "id": "69:27",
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
         "id": "69:28",
         "name": "Container",
         "style": {
          "width": 1196.8,
          "height": 144.0,
          "left": 0,
          "top": 128.6
         },
         "children": [
          {
           "id": "69:29",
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
             "id": "69:30",
             "name": "Container",
             "style": {
              "width": 249.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "69:31",
               "name": "Employees",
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
               "text": "Employees"
              }
             ]
            },
            {
             "id": "69:32",
             "name": "Strong",
             "style": {
              "width": 249.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "69:33",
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
             "id": "69:34",
             "name": "Small",
             "style": {
              "width": 249.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "69:35",
               "name": "Registered employees",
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
               "text": "Registered employees"
              }
             ]
            }
           ]
          },
          {
           "id": "69:36",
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
             "id": "69:37",
             "name": "Container",
             "style": {
              "width": 249.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "69:38",
               "name": "Training assignments",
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
               "text": "Training assignments"
              }
             ]
            },
            {
             "id": "69:39",
             "name": "Strong",
             "style": {
              "width": 249.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "69:40",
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
             "id": "69:41",
             "name": "Small",
             "style": {
              "width": 249.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "69:42",
               "name": "Across your organization",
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
               "text": "Across your organization"
              }
             ]
            }
           ]
          },
          {
           "id": "69:43",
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
             "id": "69:44",
             "name": "Container",
             "style": {
              "width": 249.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "69:45",
               "name": "Completed modules",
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
               "text": "Completed modules"
              }
             ]
            },
            {
             "id": "69:46",
             "name": "Strong",
             "style": {
              "width": 249.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "69:47",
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
             "id": "69:48",
             "name": "Small",
             "style": {
              "width": 249.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "69:49",
               "name": "Finished assignments",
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
               "text": "Finished assignments"
              }
             ]
            }
           ]
          },
          {
           "id": "69:50",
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
             "id": "69:51",
             "name": "Container",
             "style": {
              "width": 249.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "69:52",
               "name": "Active campaigns",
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
               "text": "Active campaigns"
              }
             ]
            },
            {
             "id": "69:53",
             "name": "Strong",
             "style": {
              "width": 249.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "69:54",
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
             "id": "69:55",
             "name": "Small",
             "style": {
              "width": 249.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "69:56",
               "name": "Current simulations",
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
               "text": "Current simulations"
              }
             ]
            }
           ]
          }
         ]
        },
        {
         "id": "69:57",
         "name": "Background+Border+Shadow",
         "style": {
          "width": 1196.8,
          "height": 762.4,
          "left": 0,
          "top": 294.6,
          "background": "linear-gradient(122.479deg, rgba(38,18,30,0.5) 0%, rgba(7,7,8,0.663) 100.0%)",
          "borderRadius": "25.0px 25.0px 25.0px 25.0px",
          "border": "1.0px solid rgba(255,255,255,0.1)",
          "boxShadow": "inset 0px 1.0px 0px 1.0px rgba(242,181,221,0.075), 0px 18.0px 65.0px 0px rgba(0,0,0,0.2)"
         },
         "children": [
          {
           "id": "69:58",
           "name": "Section",
           "style": {
            "width": 680.533,
            "height": 342.6,
            "left": 10.8,
            "top": 10.8,
            "background": "linear-gradient(125.898deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "17.0px 17.0px 17.0px 17.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "69:59",
             "name": "Container",
             "style": {
              "width": 636.933,
              "height": 29.6,
              "left": 21.8,
              "top": 21.8
             },
             "children": [
              {
               "id": "69:60",
               "name": "Heading 2",
               "style": {
                "width": 186.69,
                "height": 25.5,
                "left": 0,
                "top": 2.05
               },
               "kind": "heading",
               "level": 2,
               "children": [
                {
                 "id": "69:61",
                 "name": "Text",
                 "style": {
                  "width": 186.69,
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
                 "text": "Awareness performance"
                }
               ]
              },
              {
               "id": "69:62",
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
                 "id": "69:63",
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
             "id": "69:64",
             "name": "Container",
             "style": {
              "width": 636.933,
              "height": 94.4,
              "left": 21.8,
              "top": 67.4
             },
             "children": [
              {
               "id": "69:65",
               "name": "Container",
               "style": {
                "width": 132.96,
                "height": 89.4,
                "left": 0,
                "top": 5.0
               },
               "children": [
                {
                 "id": "69:66",
                 "name": "Strong",
                 "style": {
                  "width": 132.96,
                  "height": 64.0,
                  "left": 0,
                  "top": 0
                 },
                 "children": [
                  {
                   "id": "69:67",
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
                   "id": "69:68",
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
                 "id": "69:69",
                 "name": "Small",
                 "style": {
                  "width": 132.96,
                  "height": 22.0,
                  "left": 0,
                  "top": 67.4
                 },
                 "children": [
                  {
                   "id": "69:70",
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
               "id": "69:71",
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
                 "id": "69:72",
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
             "id": "69:73",
             "name": "Container",
             "style": {
              "width": 636.933,
              "height": 107.0,
              "left": 21.8,
              "top": 177.8
             },
             "children": [
              {
               "id": "69:74",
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
             "id": "69:75",
             "name": "Container",
             "style": {
              "width": 636.933,
              "height": 20.0,
              "left": 21.8,
              "top": 300.8
             },
             "children": [
              {
               "id": "69:76",
               "name": "Container",
               "style": {
                "width": 137.7,
                "height": 20.0,
                "left": 0,
                "top": 0
               },
               "children": [
                {
                 "id": "69:77",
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
               "id": "69:78",
               "name": "Small:margin",
               "style": {
                "width": 174.09,
                "height": 20.0,
                "left": 462.844,
                "top": 0
               },
               "children": [
                {
                 "id": "69:79",
                 "name": "Small",
                 "style": {
                  "width": 174.09,
                  "height": 16.0,
                  "left": 0,
                  "top": 4.0
                 },
                 "children": [
                  {
                   "id": "69:80",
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
           "id": "69:81",
           "name": "Section",
           "style": {
            "width": 482.667,
            "height": 346.2,
            "left": 703.333,
            "top": 10.8,
            "background": "linear-gradient(135.611deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "17.0px 17.0px 17.0px 17.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "69:82",
             "name": "Container",
             "style": {
              "width": 439.067,
              "height": 31.6,
              "left": 21.8,
              "top": 21.8
             },
             "children": [
              {
               "id": "69:83",
               "name": "Heading 2",
               "style": {
                "width": 161.41,
                "height": 25.5,
                "left": 0,
                "top": 3.05
               },
               "kind": "heading",
               "level": 2,
               "children": [
                {
                 "id": "69:84",
                 "name": "Text",
                 "style": {
                  "width": 161.41,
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
                 "text": "Employee awareness"
                }
               ]
              },
              {
               "id": "69:85",
               "name": "Link",
               "style": {
                "width": 63.31,
                "height": 31.6,
                "left": 375.757,
                "top": 0,
                "background": "rgba(255,255,255,0.016)",
                "borderRadius": "22.0px 22.0px 22.0px 22.0px",
                "border": "1.0px solid rgba(255,255,255,0.133)"
               },
               "kind": "action",
               "label": "View all",
               "context": "Employee awareness View all",
               "children": [
                {
                 "id": "69:86",
                 "name": "Text",
                 "style": {
                  "width": 41.71,
                  "height": 18.0,
                  "left": 10.8,
                  "top": 6.8,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 12.0,
                  "fontWeight": 400,
                  "lineHeight": "18.0px",
                  "letterSpacing": 0,
                  "textAlign": "center",
                  "color": "rgba(238,216,230,1.0)"
                 },
                 "kind": "text",
                 "text": "View all"
                }
               ]
              }
             ]
            },
            {
             "id": "69:87",
             "name": "Container",
             "style": {
              "width": 439.067,
              "height": 29.0,
              "left": 21.8,
              "top": 89.4
             },
             "children": [
              {
               "id": "69:88",
               "name": "No records yet.",
               "style": {
                "width": 439.067,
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
               "text": "No records yet."
              }
             ]
            }
           ]
          },
          {
           "id": "69:89",
           "name": "Section",
           "style": {
            "width": 482.667,
            "height": 383.6,
            "left": 10.8,
            "top": 368.5,
            "background": "linear-gradient(138.557deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "17.0px 17.0px 17.0px 17.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "69:90",
             "name": "Container",
             "style": {
              "width": 439.067,
              "height": 31.6,
              "left": 21.8,
              "top": 21.8
             },
             "children": [
              {
               "id": "69:91",
               "name": "Heading 2",
               "style": {
                "width": 159.32,
                "height": 25.5,
                "left": 0,
                "top": 3.05
               },
               "kind": "heading",
               "level": 2,
               "children": [
                {
                 "id": "69:92",
                 "name": "Text",
                 "style": {
                  "width": 159.33,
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
                 "text": "Recent email reports"
                }
               ]
              },
              {
               "id": "69:93",
               "name": "Link",
               "style": {
                "width": 63.31,
                "height": 31.6,
                "left": 375.757,
                "top": 0,
                "background": "rgba(255,255,255,0.016)",
                "borderRadius": "22.0px 22.0px 22.0px 22.0px",
                "border": "1.0px solid rgba(255,255,255,0.133)"
               },
               "kind": "action",
               "label": "View all",
               "context": "Recent email reports View all",
               "children": [
                {
                 "id": "69:94",
                 "name": "Text",
                 "style": {
                  "width": 41.71,
                  "height": 18.0,
                  "left": 10.8,
                  "top": 6.8,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 12.0,
                  "fontWeight": 400,
                  "lineHeight": "18.0px",
                  "letterSpacing": 0,
                  "textAlign": "center",
                  "color": "rgba(238,216,230,1.0)"
                 },
                 "kind": "text",
                 "text": "View all"
                }
               ]
              }
             ]
            },
            {
             "id": "69:95",
             "name": "Container",
             "style": {
              "width": 439.067,
              "height": 29.0,
              "left": 21.8,
              "top": 74.4
             },
             "children": [
              {
               "id": "69:96",
               "name": "No reports yet. Submitted messages will appear here.",
               "style": {
                "width": 439.067,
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
               "text": "No reports yet. Submitted messages will appear here."
              }
             ]
            }
           ]
          },
          {
           "id": "69:97",
           "name": "Section",
           "style": {
            "width": 284.8,
            "height": 383.9,
            "left": 505.467,
            "top": 368.5,
            "background": "linear-gradient(152.535deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "17.0px 17.0px 17.0px 17.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "69:98",
             "name": "Container",
             "style": {
              "width": 241.2,
              "height": 70.1,
              "left": 21.8,
              "top": 21.8
             },
             "children": [
              {
               "id": "69:99",
               "name": "Heading 2",
               "style": {
                "width": 152.28,
                "height": 25.5,
                "left": 0,
                "top": 0
               },
               "kind": "heading",
               "level": 2,
               "children": [
                {
                 "id": "69:100",
                 "name": "Text",
                 "style": {
                  "width": 152.28,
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
                 "text": "Training completion"
                }
               ]
              },
              {
               "id": "69:101",
               "name": "Overlay+Border",
               "style": {
                "width": 75.33,
                "height": 29.6,
                "left": 0,
                "top": 40.5,
                "background": "rgba(255,255,255,0.01)",
                "borderRadius": "18.0px 18.0px 18.0px 18.0px",
                "border": "1.0px solid rgba(255,255,255,0.082)"
               },
               "children": [
                {
                 "id": "69:102",
                 "name": "Text",
                 "style": {
                  "width": 55.73,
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
                 "text": "0 assigned"
                }
               ]
              }
             ]
            },
            {
             "id": "69:103",
             "name": "Container",
             "style": {
              "width": 156.0,
              "height": 164.0,
              "left": 64.4,
              "top": 104.9
             },
             "children": [
              {
               "id": "69:104",
               "name": "Img - 0% completed",
               "style": {
                "width": 156.0,
                "height": 156.0,
                "left": 0,
                "top": 8.0,
                "boxShadow": "0px 0px 20.0px 0px rgba(120,25,57,0.125)"
               },
               "children": [
                {
                 "id": "69:105",
                 "name": "SVG",
                 "style": {
                  "width": 156.0,
                  "height": 156.0,
                  "left": 0,
                  "top": 0
                 },
                 "children": [
                  {
                   "id": "69:106",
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
               "id": "69:107",
               "name": "Container",
               "style": {
                "width": 156.0,
                "height": 156.0,
                "left": 0,
                "top": 8.0
               },
               "children": [
                {
                 "id": "69:108",
                 "name": "Strong",
                 "style": {
                  "width": 43.37,
                  "height": 48.0,
                  "left": 56.315,
                  "top": 44.0
                 },
                 "children": [
                  {
                   "id": "69:109",
                   "name": "Text",
                   "style": {
                    "width": 43.37,
                    "height": 48.0,
                    "left": 0,
                    "top": 0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 30.0,
                    "fontWeight": 500,
                    "lineHeight": "48.0px",
                    "letterSpacing": -1.0,
                    "textAlign": "center",
                    "color": "rgba(226,179,208,1.0)"
                   },
                   "kind": "text",
                   "text": "0%"
                  }
                 ]
                },
                {
                 "id": "69:110",
                 "name": "Small",
                 "style": {
                  "width": 55.33,
                  "height": 20.0,
                  "left": 50.335,
                  "top": 92.0
                 },
                 "children": [
                  {
                   "id": "69:111",
                   "name": "Text",
                   "style": {
                    "width": 55.33,
                    "height": 20.0,
                    "left": 0,
                    "top": 0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 11.0,
                    "fontWeight": 400,
                    "lineHeight": "19.8px",
                    "letterSpacing": 0,
                    "textAlign": "center",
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
             "id": "69:112",
             "name": "Container",
             "style": {
              "width": 241.2,
              "height": 25.6,
              "left": 21.8,
              "top": 281.9
             },
             "children": [
              {
               "id": "69:113",
               "name": "Text",
               "style": {
                "width": 177.01,
                "height": 25.0,
                "left": 32.095,
                "top": 0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 13.0,
                "fontWeight": 400,
                "lineHeight": "24.7px",
                "letterSpacing": 0,
                "textAlign": "center",
                "color": "rgba(186,163,178,1.0)"
               },
               "kind": "text",
               "text": "0 of 0 assignments complete"
              }
             ]
            },
            {
             "id": "69:114",
             "name": "Link",
             "style": {
              "width": 111.33,
              "height": 41.6,
              "left": 86.735,
              "top": 320.5,
              "background": "rgba(255,255,255,0.016)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(255,255,255,0.133)"
             },
             "kind": "action",
             "label": "View training",
             "context": "Training completion 0 assigned 0% completed 0 of 0 assignments complete View training",
             "children": [
              {
               "id": "69:115",
               "name": "Text",
               "style": {
                "width": 77.73,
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
               "text": "View training"
              }
             ]
            }
           ]
          },
          {
           "id": "69:116",
           "name": "Section",
           "style": {
            "width": 383.733,
            "height": 383.6,
            "left": 802.267,
            "top": 368.5,
            "background": "linear-gradient(144.956deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "17.0px 17.0px 17.0px 17.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "69:117",
             "name": "Container",
             "style": {
              "width": 340.133,
              "height": 25.5,
              "left": 21.8,
              "top": 21.8
             },
             "children": [
              {
               "id": "69:118",
               "name": "Heading 2",
               "style": {
                "width": 340.133,
                "height": 26.0,
                "left": 0,
                "top": -0.55
               },
               "kind": "heading",
               "level": 2,
               "children": [
                {
                 "id": "69:119",
                 "name": "Campaign overview",
                 "style": {
                  "width": 340.133,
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
                 "text": "Campaign overview"
                }
               ]
              }
             ]
            },
            {
             "id": "69:120",
             "name": "Link",
             "style": {
              "width": 117.16,
              "height": 41.6,
              "left": 21.8,
              "top": 88.3,
              "background": "rgba(255,255,255,0.016)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(255,255,255,0.133)"
             },
             "kind": "action",
             "label": "All campaigns",
             "context": "Campaign overview All campaigns",
             "children": [
              {
               "id": "69:121",
               "name": "Text",
               "style": {
                "width": 83.56,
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
               "text": "All campaigns"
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
     "id": "69:122",
     "name": "Footer",
     "style": {
      "width": 1211.8,
      "height": 50.8,
      "left": 0,
      "top": 1208.8,
      "borderTop": "0.8px solid rgba(255,255,255,0.094)"
     },
     "kind": "footer",
     "children": [
      {
       "id": "69:123",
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
       "id": "69:124",
       "name": "Container",
       "style": {
        "width": 244.58,
        "height": 18.0,
        "left": 967.21,
        "top": 16.8
       },
       "children": [
        {
         "id": "69:125",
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
   "id": "69:126",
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
     "id": "69:127",
     "name": "Link:margin",
     "style": {
      "width": 212.4,
      "height": 72.0,
      "left": 18.8,
      "top": 25.8
     },
     "children": [
      {
       "id": "69:128",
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
         "id": "69:129",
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
         "id": "69:130",
         "name": "Strong",
         "style": {
          "width": 122.44,
          "height": 37.0,
          "left": 53.0,
          "top": 3.5
         },
         "children": [
          {
           "id": "69:131",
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
     "id": "69:132",
     "name": "Margin",
     "style": {
      "width": 212.4,
      "height": 34.0,
      "left": 18.8,
      "top": 97.8
     },
     "children": [
      {
       "id": "69:133",
       "name": "Container",
       "style": {
        "width": 188.4,
        "height": 16.0,
        "left": 12.0,
        "top": 0
       },
       "children": [
        {
         "id": "69:134",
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
     "id": "69:135",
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
       "id": "69:136",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 0,
        "background": "linear-gradient(97.189deg, rgba(120,25,57,1.0) 0%, rgba(77,20,40,1.0) 100.0%)",
        "borderRadius": "24.0px 24.0px 24.0px 24.0px",
        "boxShadow": "inset 0px 1.0px 0px 0px rgba(234,196,210,0.1)"
       },
       "kind": "action",
       "label": "Training dashboard",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 0 Sender investigation AI Comparison Email Settings",
       "children": [
        {
         "id": "69:137",
         "name": "Text",
         "style": {
          "width": 124.04,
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
         "text": "Training dashboard"
        }
       ]
      },
      {
       "id": "69:138",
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
         "id": "69:139",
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
       "id": "69:140",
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
         "id": "69:141",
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
       "id": "69:142",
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
         "id": "69:143",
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
       "id": "69:144",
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
         "id": "69:145",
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
       "id": "69:146",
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
         "id": "69:147",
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
         "id": "69:148",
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
           "id": "69:149",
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
       "id": "69:150",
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
         "id": "69:151",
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
       "id": "69:152",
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
         "id": "69:153",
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
       "id": "69:154",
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
         "id": "69:155",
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
     "id": "69:156",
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
       "id": "69:157",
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
 "id": 5,
 "name": "Training Dashboard",
 "path": "/security/dashboard",
 "dialog": false,
 "width": 1520.8,
 "height": 1259.2
};
export default function TrainingDashboard(props) {
  return <DesignScreen design={design} meta={meta} {...props} />;
}
