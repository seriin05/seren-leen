import React from "react";
import { DesignScreen } from "../components/DesignScreen.jsx";

// Original Figma geometry, text and styling for this screen.
export const design = {
 "id": "73:2089",
 "name": "Training Templetes",
 "style": {
  "width": 1512.8,
  "height": 2762.9,
  "background": "linear-gradient(rgba(9,9,9,1.0), rgba(9,9,9,1.0)), rgba(255,255,255,1.0)"
 },
 "children": [
  {
   "id": "73:2090",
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
   "id": "73:2091",
   "name": "Container",
   "style": {
    "width": 1228.8,
    "height": 2762.9,
    "left": 284.0,
    "top": 0
   },
   "children": [
    {
     "id": "73:2092",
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
       "id": "73:2093",
       "name": "Paragraph",
       "style": {
        "width": 184.16,
        "height": 20.0,
        "left": 23.8,
        "top": 23.5
       },
       "children": [
        {
         "id": "73:2094",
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
         "id": "73:2095",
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
         "id": "73:2096",
         "name": "Text",
         "style": {
          "width": 96.25,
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
         "text": "Template Library"
        }
       ]
      },
      {
       "id": "73:2097",
       "name": "Container",
       "style": {
        "width": 90.0,
        "height": 36.0,
        "left": 1078.0,
        "top": 15.5
       },
       "children": [
        {
         "id": "73:2098",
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
           "id": "73:2099",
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
             "id": "73:2100",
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
         "id": "73:2101",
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
           "id": "73:2102",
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
     "id": "73:2103",
     "name": "Main",
     "style": {
      "width": 1228.8,
      "height": 2634.0,
      "left": 0,
      "top": 81.75
     },
     "kind": "main",
     "children": [
      {
       "id": "73:2104",
       "name": "Container",
       "style": {
        "width": 1188.8,
        "height": 2566.0,
        "left": 14.0,
        "top": 30.0
       },
       "children": [
        {
         "id": "73:2105",
         "name": "Container",
         "style": {
          "width": 1188.8,
          "height": 106.6,
          "left": 0,
          "top": 0
         },
         "children": [
          {
           "id": "73:2106",
           "name": "Container",
           "style": {
            "width": 500.77,
            "height": 106.6,
            "left": 0,
            "top": 0
           },
           "children": [
            {
             "id": "73:2107",
             "name": "Container",
             "style": {
              "width": 500.77,
              "height": 19.7,
              "left": 0,
              "top": -0.7
             },
             "children": [
              {
               "id": "73:2108",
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
             "id": "73:2109",
             "name": "Heading 1",
             "style": {
              "width": 500.77,
              "height": 48.0,
              "left": 0,
              "top": 25.0
             },
             "kind": "heading",
             "level": 1,
             "children": [
              {
               "id": "73:2110",
               "name": "Text",
               "style": {
                "width": 223.03,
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
               "text": "Template library"
              }
             ]
            },
            {
             "id": "73:2111",
             "name": "Container",
             "style": {
              "width": 500.77,
              "height": 27.0,
              "left": 0,
              "top": 79.3
             },
             "children": [
              {
               "id": "73:2112",
               "name": "Text",
               "style": {
                "width": 500.78,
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
               "text": "Reusable campaign emails and training lessons. Preview before you use them."
              }
             ]
            }
           ]
          },
          {
           "id": "73:2113",
           "name": "Button",
           "style": {
            "width": 115.75,
            "height": 41.6,
            "left": 1073.05,
            "top": 32.5,
            "background": "linear-gradient(116.298deg, rgba(150,51,81,1.0) 0%, rgba(94,20,46,1.0) 100.0%)",
            "borderRadius": "22.0px 22.0px 22.0px 22.0px",
            "border": "1.0px solid rgba(207,123,155,0.4)",
            "boxShadow": "inset 0px 1.0px 0px 1.0px rgba(237,187,212,0.13)"
           },
           "kind": "action",
           "label": "Add template",
           "context": "HOOK BLOCKER WORKSPACE Template library Reusable campaign emails and training lessons. Preview before you use them. Add template",
           "children": [
            {
             "id": "73:2114",
             "name": "Text",
             "style": {
              "width": 82.15,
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
             "text": "Add template"
            }
           ]
          }
         ]
        },
        {
         "id": "73:2115",
         "name": "Container",
         "style": {
          "width": 1188.8,
          "height": 43.0,
          "left": 0,
          "top": 132.2
         },
         "children": [
          {
           "id": "73:2116",
           "name": "Button",
           "style": {
            "width": 112.12,
            "height": 41.6,
            "left": 0,
            "top": 1.4,
            "background": "rgba(255,255,255,0.016)",
            "borderRadius": "22.0px 22.0px 22.0px 22.0px",
            "border": "1.0px solid rgba(255,255,255,0.133)"
           },
           "kind": "action",
           "label": "All templates",
           "context": "All templates Campaign templates Training templates",
           "children": [
            {
             "id": "73:2117",
             "name": "Text",
             "style": {
              "width": 78.52,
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
             "text": "All templates"
            }
           ]
          },
          {
           "id": "73:2118",
           "name": "Button",
           "style": {
            "width": 158.71,
            "height": 41.6,
            "left": 122.12,
            "top": 1.4,
            "background": "rgba(255,255,255,0.016)",
            "borderRadius": "22.0px 22.0px 22.0px 22.0px",
            "border": "1.0px solid rgba(255,255,255,0.133)"
           },
           "kind": "action",
           "label": "Campaign templates",
           "context": "All templates Campaign templates Training templates",
           "children": [
            {
             "id": "73:2119",
             "name": "Text",
             "style": {
              "width": 125.11,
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
             "text": "Campaign templates"
            }
           ]
          },
          {
           "id": "73:2120",
           "name": "Button",
           "style": {
            "width": 144.55,
            "height": 41.6,
            "left": 290.83,
            "top": 1.4,
            "background": "linear-gradient(111.536deg, rgba(150,51,81,1.0) 0%, rgba(94,20,46,1.0) 100.0%)",
            "borderRadius": "22.0px 22.0px 22.0px 22.0px",
            "border": "1.0px solid rgba(207,123,155,0.4)",
            "boxShadow": "inset 0px 1.0px 0px 1.0px rgba(237,187,212,0.13)"
           },
           "kind": "action",
           "label": "Training templates",
           "context": "All templates Campaign templates Training templates",
           "children": [
            {
             "id": "73:2121",
             "name": "Text",
             "style": {
              "width": 110.95,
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
             "text": "Training templates"
            }
           ]
          }
         ]
        },
        {
         "id": "73:2122",
         "name": "Container",
         "style": {
          "width": 1188.8,
          "height": 2365.2,
          "left": 0,
          "top": 200.8
         },
         "children": [
          {
           "id": "73:2123",
           "name": "Section",
           "style": {
            "width": 1188.8,
            "height": 394.2,
            "left": 0,
            "top": 0,
            "background": "linear-gradient(115.224deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:2124",
             "name": "Margin",
             "style": {
              "width": 32.91,
              "height": 130.0,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "73:2125",
               "name": "Background+Border",
               "style": {
                "width": 32.91,
                "height": 110.0,
                "left": 0,
                "top": 0,
                "background": "linear-gradient(164.085deg, rgba(120,25,57,0.533) 0%, rgba(41,19,41,1.0) 100.0%)",
                "borderRadius": "12.0px 12.0px 12.0px 12.0px",
                "border": "1.0px solid rgba(172,92,127,0.18)"
               },
               "children": [
                {
                 "id": "73:2126",
                 "name": "Text",
                 "style": {
                  "width": 30.91,
                  "height": 60.0,
                  "left": 1.0,
                  "top": 25.0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 37.0,
                  "fontWeight": 400,
                  "lineHeight": "59.2px",
                  "letterSpacing": 0,
                  "textAlign": "center",
                  "color": "rgba(227,182,209,1.0)"
                 },
                 "kind": "text",
                 "text": "▤"
                }
               ]
              }
             ]
            },
            {
             "id": "73:2127",
             "name": "Background+Border",
             "style": {
              "width": 57.25,
              "height": 27.0,
              "left": 24.8,
              "top": 154.6,
              "background": "rgba(52,35,50,1.0)",
              "borderRadius": "13.0px 13.0px 13.0px 13.0px",
              "border": "1.0px solid rgba(255,255,255,0.047)"
             },
             "children": [
              {
               "id": "73:2128",
               "name": "Text",
               "style": {
                "width": 39.65,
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
               "text": "Training"
              }
             ]
            },
            {
             "id": "73:2129",
             "name": "Heading 2 → Spot the red flags",
             "style": {
              "width": 158.5,
              "height": 29.0,
              "left": 24.8,
              "top": 181.4,
              "fontFamily": "Manrope, Arial, sans-serif",
              "fontSize": 19.0,
              "fontWeight": 500,
              "lineHeight": "28.5px",
              "letterSpacing": 0,
              "color": "rgba(243,234,240,1.0)"
             },
             "kind": "text",
             "text": "Spot the red flags"
            },
            {
             "id": "73:2130",
             "name": "Margin",
             "style": {
              "width": 156.94,
              "height": 59.0,
              "left": 24.8,
              "top": 210.2
             },
             "children": [
              {
               "id": "73:2131",
               "name": "Text",
               "style": {
                "width": 156.94,
                "height": 29.0,
                "left": 0,
                "top": 15.0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 15.0,
                "fontWeight": 400,
                "lineHeight": "28.5px",
                "letterSpacing": 0,
                "color": "rgba(186,163,178,1.0)"
               },
               "kind": "text",
               "text": "Phishing fundamentals"
              }
             ]
            },
            {
             "id": "73:2132",
             "name": "Margin",
             "style": {
              "width": 123.26,
              "height": 59.0,
              "left": 24.8,
              "top": 269.0
             },
             "children": [
              {
               "id": "73:2133",
               "name": "Text",
               "style": {
                "width": 123.26,
                "height": 29.0,
                "left": 0,
                "top": 15.0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 15.0,
                "fontWeight": 400,
                "lineHeight": "28.5px",
                "letterSpacing": 0,
                "color": "rgba(186,163,178,1.0)"
               },
               "kind": "text",
               "text": "Spot the red flags"
              }
             ]
            },
            {
             "id": "73:2134",
             "name": "Button",
             "style": {
              "width": 120.02,
              "height": 41.6,
              "left": 24.8,
              "top": 327.8,
              "background": "rgba(255,255,255,0.016)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(255,255,255,0.133)"
             },
             "kind": "action",
             "label": "View template",
             "context": "▤ Training Spot the red flags Phishing fundamentals Spot the red flags View template",
             "children": [
              {
               "id": "73:2135",
               "name": "Text",
               "style": {
                "width": 86.42,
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
               "text": "View template"
              }
             ]
            }
           ]
          },
          {
           "id": "73:2136",
           "name": "Section",
           "style": {
            "width": 1188.8,
            "height": 394.2,
            "left": 0,
            "top": 394.2,
            "background": "linear-gradient(115.224deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:2137",
             "name": "Margin",
             "style": {
              "width": 32.91,
              "height": 130.0,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "73:2138",
               "name": "Background+Border",
               "style": {
                "width": 32.91,
                "height": 110.0,
                "left": 0,
                "top": 0,
                "background": "linear-gradient(164.085deg, rgba(120,25,57,0.533) 0%, rgba(41,19,41,1.0) 100.0%)",
                "borderRadius": "12.0px 12.0px 12.0px 12.0px",
                "border": "1.0px solid rgba(172,92,127,0.18)"
               },
               "children": [
                {
                 "id": "73:2139",
                 "name": "Text",
                 "style": {
                  "width": 30.91,
                  "height": 60.0,
                  "left": 1.0,
                  "top": 25.0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 37.0,
                  "fontWeight": 400,
                  "lineHeight": "59.2px",
                  "letterSpacing": 0,
                  "textAlign": "center",
                  "color": "rgba(227,182,209,1.0)"
                 },
                 "kind": "text",
                 "text": "▤"
                }
               ]
              }
             ]
            },
            {
             "id": "73:2140",
             "name": "Background+Border",
             "style": {
              "width": 57.25,
              "height": 27.0,
              "left": 24.8,
              "top": 154.6,
              "background": "rgba(52,35,50,1.0)",
              "borderRadius": "13.0px 13.0px 13.0px 13.0px",
              "border": "1.0px solid rgba(255,255,255,0.047)"
             },
             "children": [
              {
               "id": "73:2141",
               "name": "Text",
               "style": {
                "width": 39.65,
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
               "text": "Training"
              }
             ]
            },
            {
             "id": "73:2142",
             "name": "Heading 2 → Look beyond the sender",
             "style": {
              "width": 212.89,
              "height": 29.0,
              "left": 24.8,
              "top": 181.4,
              "fontFamily": "Manrope, Arial, sans-serif",
              "fontSize": 19.0,
              "fontWeight": 500,
              "lineHeight": "28.5px",
              "letterSpacing": 0,
              "color": "rgba(243,234,240,1.0)"
             },
             "kind": "text",
             "text": "Look beyond the sender"
            },
            {
             "id": "73:2143",
             "name": "Margin",
             "style": {
              "width": 130.46,
              "height": 59.0,
              "left": 24.8,
              "top": 210.2
             },
             "children": [
              {
               "id": "73:2144",
               "name": "Text",
               "style": {
                "width": 130.46,
                "height": 29.0,
                "left": 0,
                "top": 15.0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 15.0,
                "fontWeight": 400,
                "lineHeight": "28.5px",
                "letterSpacing": 0,
                "color": "rgba(186,163,178,1.0)"
               },
               "kind": "text",
               "text": "Sender verification"
              }
             ]
            },
            {
             "id": "73:2145",
             "name": "Margin",
             "style": {
              "width": 168.22,
              "height": 59.0,
              "left": 24.8,
              "top": 269.0
             },
             "children": [
              {
               "id": "73:2146",
               "name": "Text",
               "style": {
                "width": 168.22,
                "height": 29.0,
                "left": 0,
                "top": 15.0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 15.0,
                "fontWeight": 400,
                "lineHeight": "28.5px",
                "letterSpacing": 0,
                "color": "rgba(186,163,178,1.0)"
               },
               "kind": "text",
               "text": "Look beyond the sender"
              }
             ]
            },
            {
             "id": "73:2147",
             "name": "Button",
             "style": {
              "width": 120.02,
              "height": 41.6,
              "left": 24.8,
              "top": 327.8,
              "background": "rgba(255,255,255,0.016)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(255,255,255,0.133)"
             },
             "kind": "action",
             "label": "View template",
             "context": "▤ Training Look beyond the sender Sender verification Look beyond the sender View template",
             "children": [
              {
               "id": "73:2148",
               "name": "Text",
               "style": {
                "width": 86.42,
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
               "text": "View template"
              }
             ]
            }
           ]
          },
          {
           "id": "73:2149",
           "name": "Section",
           "style": {
            "width": 1188.8,
            "height": 394.2,
            "left": 0,
            "top": 788.4,
            "background": "linear-gradient(115.224deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:2150",
             "name": "Margin",
             "style": {
              "width": 32.91,
              "height": 130.0,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "73:2151",
               "name": "Background+Border",
               "style": {
                "width": 32.91,
                "height": 110.0,
                "left": 0,
                "top": 0,
                "background": "linear-gradient(164.085deg, rgba(120,25,57,0.533) 0%, rgba(41,19,41,1.0) 100.0%)",
                "borderRadius": "12.0px 12.0px 12.0px 12.0px",
                "border": "1.0px solid rgba(172,92,127,0.18)"
               },
               "children": [
                {
                 "id": "73:2152",
                 "name": "Text",
                 "style": {
                  "width": 30.91,
                  "height": 60.0,
                  "left": 1.0,
                  "top": 25.0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 37.0,
                  "fontWeight": 400,
                  "lineHeight": "59.2px",
                  "letterSpacing": 0,
                  "textAlign": "center",
                  "color": "rgba(227,182,209,1.0)"
                 },
                 "kind": "text",
                 "text": "▤"
                }
               ]
              }
             ]
            },
            {
             "id": "73:2153",
             "name": "Background+Border",
             "style": {
              "width": 57.25,
              "height": 27.0,
              "left": 24.8,
              "top": 154.6,
              "background": "rgba(52,35,50,1.0)",
              "borderRadius": "13.0px 13.0px 13.0px 13.0px",
              "border": "1.0px solid rgba(255,255,255,0.047)"
             },
             "children": [
              {
               "id": "73:2154",
               "name": "Text",
               "style": {
                "width": 39.65,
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
               "text": "Training"
              }
             ]
            },
            {
             "id": "73:2155",
             "name": "Heading 2 → Safer links, smarter clicks",
             "style": {
              "width": 224.77,
              "height": 29.0,
              "left": 24.8,
              "top": 181.4,
              "fontFamily": "Manrope, Arial, sans-serif",
              "fontSize": 19.0,
              "fontWeight": 500,
              "lineHeight": "28.5px",
              "letterSpacing": 0,
              "color": "rgba(243,234,240,1.0)"
             },
             "kind": "text",
             "text": "Safer links, smarter clicks"
            },
            {
             "id": "73:2156",
             "name": "Margin",
             "style": {
              "width": 74.65,
              "height": 59.0,
              "left": 24.8,
              "top": 210.2
             },
             "children": [
              {
               "id": "73:2157",
               "name": "Text",
               "style": {
                "width": 74.65,
                "height": 29.0,
                "left": 0,
                "top": 15.0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 15.0,
                "fontWeight": 400,
                "lineHeight": "28.5px",
                "letterSpacing": 0,
                "color": "rgba(186,163,178,1.0)"
               },
               "kind": "text",
               "text": "Link safety"
              }
             ]
            },
            {
             "id": "73:2158",
             "name": "Margin",
             "style": {
              "width": 173.75,
              "height": 59.0,
              "left": 24.8,
              "top": 269.0
             },
             "children": [
              {
               "id": "73:2159",
               "name": "Text",
               "style": {
                "width": 173.75,
                "height": 29.0,
                "left": 0,
                "top": 15.0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 15.0,
                "fontWeight": 400,
                "lineHeight": "28.5px",
                "letterSpacing": 0,
                "color": "rgba(186,163,178,1.0)"
               },
               "kind": "text",
               "text": "Safer links, smarter clicks"
              }
             ]
            },
            {
             "id": "73:2160",
             "name": "Button",
             "style": {
              "width": 120.02,
              "height": 41.6,
              "left": 24.8,
              "top": 327.8,
              "background": "rgba(255,255,255,0.016)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(255,255,255,0.133)"
             },
             "kind": "action",
             "label": "View template",
             "context": "▤ Training Safer links, smarter clicks Link safety Safer links, smarter clicks View template",
             "children": [
              {
               "id": "73:2161",
               "name": "Text",
               "style": {
                "width": 86.42,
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
               "text": "View template"
              }
             ]
            }
           ]
          },
          {
           "id": "73:2162",
           "name": "Section",
           "style": {
            "width": 1188.8,
            "height": 394.2,
            "left": 0,
            "top": 1182.6,
            "background": "linear-gradient(115.224deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:2163",
             "name": "Margin",
             "style": {
              "width": 32.91,
              "height": 130.0,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "73:2164",
               "name": "Background+Border",
               "style": {
                "width": 32.91,
                "height": 110.0,
                "left": 0,
                "top": 0,
                "background": "linear-gradient(164.085deg, rgba(120,25,57,0.533) 0%, rgba(41,19,41,1.0) 100.0%)",
                "borderRadius": "12.0px 12.0px 12.0px 12.0px",
                "border": "1.0px solid rgba(172,92,127,0.18)"
               },
               "children": [
                {
                 "id": "73:2165",
                 "name": "Text",
                 "style": {
                  "width": 30.91,
                  "height": 60.0,
                  "left": 1.0,
                  "top": 25.0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 37.0,
                  "fontWeight": 400,
                  "lineHeight": "59.2px",
                  "letterSpacing": 0,
                  "textAlign": "center",
                  "color": "rgba(227,182,209,1.0)"
                 },
                 "kind": "text",
                 "text": "▤"
                }
               ]
              }
             ]
            },
            {
             "id": "73:2166",
             "name": "Background+Border",
             "style": {
              "width": 57.25,
              "height": 27.0,
              "left": 24.8,
              "top": 154.6,
              "background": "rgba(52,35,50,1.0)",
              "borderRadius": "13.0px 13.0px 13.0px 13.0px",
              "border": "1.0px solid rgba(255,255,255,0.047)"
             },
             "children": [
              {
               "id": "73:2167",
               "name": "Text",
               "style": {
                "width": 39.65,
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
               "text": "Training"
              }
             ]
            },
            {
             "id": "73:2168",
             "name": "Heading 2 → Protect your credentials",
             "style": {
              "width": 215.2,
              "height": 29.0,
              "left": 24.8,
              "top": 181.4,
              "fontFamily": "Manrope, Arial, sans-serif",
              "fontSize": 19.0,
              "fontWeight": 500,
              "lineHeight": "28.5px",
              "letterSpacing": 0,
              "color": "rgba(243,234,240,1.0)"
             },
             "kind": "text",
             "text": "Protect your credentials"
            },
            {
             "id": "73:2169",
             "name": "Margin",
             "style": {
              "width": 119.29,
              "height": 59.0,
              "left": 24.8,
              "top": 210.2
             },
             "children": [
              {
               "id": "73:2170",
               "name": "Text",
               "style": {
                "width": 119.29,
                "height": 29.0,
                "left": 0,
                "top": 15.0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 15.0,
                "fontWeight": 400,
                "lineHeight": "28.5px",
                "letterSpacing": 0,
                "color": "rgba(186,163,178,1.0)"
               },
               "kind": "text",
               "text": "Account security"
              }
             ]
            },
            {
             "id": "73:2171",
             "name": "Margin",
             "style": {
              "width": 167.07,
              "height": 59.0,
              "left": 24.8,
              "top": 269.0
             },
             "children": [
              {
               "id": "73:2172",
               "name": "Text",
               "style": {
                "width": 167.07,
                "height": 29.0,
                "left": 0,
                "top": 15.0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 15.0,
                "fontWeight": 400,
                "lineHeight": "28.5px",
                "letterSpacing": 0,
                "color": "rgba(186,163,178,1.0)"
               },
               "kind": "text",
               "text": "Protect your credentials"
              }
             ]
            },
            {
             "id": "73:2173",
             "name": "Button",
             "style": {
              "width": 120.02,
              "height": 41.6,
              "left": 24.8,
              "top": 327.8,
              "background": "rgba(255,255,255,0.016)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(255,255,255,0.133)"
             },
             "kind": "action",
             "label": "View template",
             "context": "▤ Training Protect your credentials Account security Protect your credentials View template",
             "children": [
              {
               "id": "73:2174",
               "name": "Text",
               "style": {
                "width": 86.42,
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
               "text": "View template"
              }
             ]
            }
           ]
          },
          {
           "id": "73:2175",
           "name": "Section",
           "style": {
            "width": 1188.8,
            "height": 394.2,
            "left": 0,
            "top": 1576.8,
            "background": "linear-gradient(115.224deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:2176",
             "name": "Margin",
             "style": {
              "width": 32.91,
              "height": 130.0,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "73:2177",
               "name": "Background+Border",
               "style": {
                "width": 32.91,
                "height": 110.0,
                "left": 0,
                "top": 0,
                "background": "linear-gradient(164.085deg, rgba(120,25,57,0.533) 0%, rgba(41,19,41,1.0) 100.0%)",
                "borderRadius": "12.0px 12.0px 12.0px 12.0px",
                "border": "1.0px solid rgba(172,92,127,0.18)"
               },
               "children": [
                {
                 "id": "73:2178",
                 "name": "Text",
                 "style": {
                  "width": 30.91,
                  "height": 60.0,
                  "left": 1.0,
                  "top": 25.0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 37.0,
                  "fontWeight": 400,
                  "lineHeight": "59.2px",
                  "letterSpacing": 0,
                  "textAlign": "center",
                  "color": "rgba(227,182,209,1.0)"
                 },
                 "kind": "text",
                 "text": "▤"
                }
               ]
              }
             ]
            },
            {
             "id": "73:2179",
             "name": "Background+Border",
             "style": {
              "width": 57.25,
              "height": 27.0,
              "left": 24.8,
              "top": 154.6,
              "background": "rgba(52,35,50,1.0)",
              "borderRadius": "13.0px 13.0px 13.0px 13.0px",
              "border": "1.0px solid rgba(255,255,255,0.047)"
             },
             "children": [
              {
               "id": "73:2180",
               "name": "Text",
               "style": {
                "width": 39.65,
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
               "text": "Training"
              }
             ]
            },
            {
             "id": "73:2181",
             "name": "Heading 2 → Invoice fraud essentials",
             "style": {
              "width": 210.19,
              "height": 29.0,
              "left": 24.8,
              "top": 181.4,
              "fontFamily": "Manrope, Arial, sans-serif",
              "fontSize": 19.0,
              "fontWeight": 500,
              "lineHeight": "28.5px",
              "letterSpacing": 0,
              "color": "rgba(243,234,240,1.0)"
             },
             "kind": "text",
             "text": "Invoice fraud essentials"
            },
            {
             "id": "73:2182",
             "name": "Margin",
             "style": {
              "width": 101.5,
              "height": 59.0,
              "left": 24.8,
              "top": 210.2
             },
             "children": [
              {
               "id": "73:2183",
               "name": "Text",
               "style": {
                "width": 101.5,
                "height": 29.0,
                "left": 0,
                "top": 15.0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 15.0,
                "fontWeight": 400,
                "lineHeight": "28.5px",
                "letterSpacing": 0,
                "color": "rgba(186,163,178,1.0)"
               },
               "kind": "text",
               "text": "Financial fraud"
              }
             ]
            },
            {
             "id": "73:2184",
             "name": "Margin",
             "style": {
              "width": 163.11,
              "height": 59.0,
              "left": 24.8,
              "top": 269.0
             },
             "children": [
              {
               "id": "73:2185",
               "name": "Text",
               "style": {
                "width": 163.11,
                "height": 29.0,
                "left": 0,
                "top": 15.0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 15.0,
                "fontWeight": 400,
                "lineHeight": "28.5px",
                "letterSpacing": 0,
                "color": "rgba(186,163,178,1.0)"
               },
               "kind": "text",
               "text": "Invoice fraud essentials"
              }
             ]
            },
            {
             "id": "73:2186",
             "name": "Button",
             "style": {
              "width": 120.02,
              "height": 41.6,
              "left": 24.8,
              "top": 327.8,
              "background": "rgba(255,255,255,0.016)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(255,255,255,0.133)"
             },
             "kind": "action",
             "label": "View template",
             "context": "▤ Training Invoice fraud essentials Financial fraud Invoice fraud essentials View template",
             "children": [
              {
               "id": "73:2187",
               "name": "Text",
               "style": {
                "width": 86.42,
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
               "text": "View template"
              }
             ]
            }
           ]
          },
          {
           "id": "73:2188",
           "name": "Section",
           "style": {
            "width": 1188.8,
            "height": 394.2,
            "left": 0,
            "top": 1971.0,
            "background": "linear-gradient(115.224deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:2189",
             "name": "Margin",
             "style": {
              "width": 32.91,
              "height": 130.0,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "73:2190",
               "name": "Background+Border",
               "style": {
                "width": 32.91,
                "height": 110.0,
                "left": 0,
                "top": 0,
                "background": "linear-gradient(164.085deg, rgba(120,25,57,0.533) 0%, rgba(41,19,41,1.0) 100.0%)",
                "borderRadius": "12.0px 12.0px 12.0px 12.0px",
                "border": "1.0px solid rgba(172,92,127,0.18)"
               },
               "children": [
                {
                 "id": "73:2191",
                 "name": "Text",
                 "style": {
                  "width": 30.91,
                  "height": 60.0,
                  "left": 1.0,
                  "top": 25.0,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 37.0,
                  "fontWeight": 400,
                  "lineHeight": "59.2px",
                  "letterSpacing": 0,
                  "textAlign": "center",
                  "color": "rgba(227,182,209,1.0)"
                 },
                 "kind": "text",
                 "text": "▤"
                }
               ]
              }
             ]
            },
            {
             "id": "73:2192",
             "name": "Background+Border",
             "style": {
              "width": 57.25,
              "height": 27.0,
              "left": 24.8,
              "top": 154.6,
              "background": "rgba(52,35,50,1.0)",
              "borderRadius": "13.0px 13.0px 13.0px 13.0px",
              "border": "1.0px solid rgba(255,255,255,0.047)"
             },
             "children": [
              {
               "id": "73:2193",
               "name": "Text",
               "style": {
                "width": 39.65,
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
               "text": "Training"
              }
             ]
            },
            {
             "id": "73:2194",
             "name": "Heading 2 → Report with confidence",
             "style": {
              "width": 207.77,
              "height": 29.0,
              "left": 24.8,
              "top": 181.4,
              "fontFamily": "Manrope, Arial, sans-serif",
              "fontSize": 19.0,
              "fontWeight": 500,
              "lineHeight": "28.5px",
              "letterSpacing": 0,
              "color": "rgba(243,234,240,1.0)"
             },
             "kind": "text",
             "text": "Report with confidence"
            },
            {
             "id": "73:2195",
             "name": "Margin",
             "style": {
              "width": 114.45,
              "height": 59.0,
              "left": 24.8,
              "top": 210.2
             },
             "children": [
              {
               "id": "73:2196",
               "name": "Text",
               "style": {
                "width": 114.45,
                "height": 29.0,
                "left": 0,
                "top": 15.0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 15.0,
                "fontWeight": 400,
                "lineHeight": "28.5px",
                "letterSpacing": 0,
                "color": "rgba(186,163,178,1.0)"
               },
               "kind": "text",
               "text": "Reporting habits"
              }
             ]
            },
            {
             "id": "73:2197",
             "name": "Margin",
             "style": {
              "width": 162.4,
              "height": 59.0,
              "left": 24.8,
              "top": 269.0
             },
             "children": [
              {
               "id": "73:2198",
               "name": "Text",
               "style": {
                "width": 162.4,
                "height": 29.0,
                "left": 0,
                "top": 15.0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 15.0,
                "fontWeight": 400,
                "lineHeight": "28.5px",
                "letterSpacing": 0,
                "color": "rgba(186,163,178,1.0)"
               },
               "kind": "text",
               "text": "Report with confidence"
              }
             ]
            },
            {
             "id": "73:2199",
             "name": "Button",
             "style": {
              "width": 120.02,
              "height": 41.6,
              "left": 24.8,
              "top": 327.8,
              "background": "rgba(255,255,255,0.016)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(255,255,255,0.133)"
             },
             "kind": "action",
             "label": "View template",
             "context": "▤ Training Report with confidence Reporting habits Report with confidence View template",
             "children": [
              {
               "id": "73:2200",
               "name": "Text",
               "style": {
                "width": 86.42,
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
               "text": "View template"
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
     "id": "73:2201",
     "name": "Footer",
     "style": {
      "width": 1203.8,
      "height": 50.8,
      "left": 0,
      "top": 2712.5,
      "borderTop": "0.8px solid rgba(255,255,255,0.094)"
     },
     "kind": "footer",
     "children": [
      {
       "id": "73:2202",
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
       "id": "73:2203",
       "name": "Container",
       "style": {
        "width": 244.58,
        "height": 18.0,
        "left": 959.21,
        "top": 16.8
       },
       "children": [
        {
         "id": "73:2204",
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
   "id": "73:2205",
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
     "id": "73:2206",
     "name": "Link:margin",
     "style": {
      "width": 212.4,
      "height": 72.0,
      "left": 18.8,
      "top": 25.8
     },
     "children": [
      {
       "id": "73:2207",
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
         "id": "73:2208",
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
         "id": "73:2209",
         "name": "Strong",
         "style": {
          "width": 122.44,
          "height": 37.0,
          "left": 53.0,
          "top": 3.5
         },
         "children": [
          {
           "id": "73:2210",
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
     "id": "73:2211",
     "name": "Margin",
     "style": {
      "width": 212.4,
      "height": 34.0,
      "left": 18.8,
      "top": 97.8
     },
     "children": [
      {
       "id": "73:2212",
       "name": "Container",
       "style": {
        "width": 188.4,
        "height": 16.0,
        "left": 12.0,
        "top": 0
       },
       "children": [
        {
         "id": "73:2213",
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
     "id": "73:2214",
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
       "id": "73:2215",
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
         "id": "73:2216",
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
       "id": "73:2217",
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
         "id": "73:2218",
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
       "id": "73:2219",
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
         "id": "73:2220",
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
       "id": "73:2221",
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
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 4 AI Evaluation Email & Integrations",
       "children": [
        {
         "id": "73:2222",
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
       "id": "73:2223",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 213.6,
        "background": "linear-gradient(97.189deg, rgba(120,25,57,1.0) 0%, rgba(77,20,40,1.0) 100.0%)",
        "borderRadius": "24.0px 24.0px 24.0px 24.0px",
        "boxShadow": "inset 0px 1.0px 0px 0px rgba(234,196,210,0.1)"
       },
       "kind": "action",
       "label": "Template library",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 4 AI Evaluation Email & Integrations",
       "children": [
        {
         "id": "73:2224",
         "name": "Text",
         "style": {
          "width": 104.3,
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
         "text": "Template library"
        }
       ]
      },
      {
       "id": "73:2225",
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
         "id": "73:2226",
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
         "id": "73:2227",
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
           "id": "73:2228",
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
       "id": "73:2229",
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
         "id": "73:2230",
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
       "id": "73:2231",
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
         "id": "73:2232",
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
     "id": "73:2233",
     "name": "Button:margin",
     "style": {
      "width": 212.4,
      "height": 71.8,
      "left": 18.8,
      "top": 552.0
     },
     "children": [
      {
       "id": "73:2234",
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
         "id": "73:2235",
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
 "id": 25,
 "name": "Training Templetes",
 "path": "/security/templates/training",
 "dialog": false,
 "width": 1512.8,
 "height": 2762.9
};
export default function TrainingTemplates(props) {
  return <DesignScreen design={design} meta={meta} {...props} />;
}
