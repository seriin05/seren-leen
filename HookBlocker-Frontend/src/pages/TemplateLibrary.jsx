import React from "react";
import { DesignScreen } from "../components/DesignScreen.jsx";

// Original Figma geometry, text and styling for this screen.
export const design = {
 "id": "73:1684",
 "name": "Template library + view templete",
 "style": {
  "width": 1528.0,
  "height": 4335.7,
  "background": "linear-gradient(rgba(9,9,9,1.0), rgba(9,9,9,1.0)), rgba(255,255,255,1.0)"
 },
 "children": [
  {
   "id": "73:1685",
   "name": "Gradient",
   "style": {
    "width": 1528.0,
    "height": 673.6,
    "left": 0,
    "top": 0,
    "background": "radial-gradient(ellipse 20.833% 13.361% at 58.0% -2.672%, rgba(244,208,223,0.5) 0%, rgba(120,25,57,0.19) 40.0%, rgba(120,25,57,0.0) 78.0%), radial-gradient(ellipse 49.479% 48.99% at 58.0% -6.681%, rgba(120,25,57,0.376) 0%, rgba(120,25,57,0.0) 72.0%)"
   },
   "children": []
  },
  {
   "id": "73:1686",
   "name": "Container",
   "style": {
    "width": 1244.0,
    "height": 4335.7,
    "left": 284.0,
    "top": 0
   },
   "children": [
    {
     "id": "73:1687",
     "name": "Header",
     "style": {
      "width": 1207.0,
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
       "id": "73:1688",
       "name": "Paragraph",
       "style": {
        "width": 184.16,
        "height": 20.0,
        "left": 23.8,
        "top": 23.5
       },
       "children": [
        {
         "id": "73:1689",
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
         "id": "73:1690",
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
         "id": "73:1691",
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
       "id": "73:1692",
       "name": "Container",
       "style": {
        "width": 90.0,
        "height": 36.0,
        "left": 1093.2,
        "top": 15.5
       },
       "children": [
        {
         "id": "73:1693",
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
         "href": "http://localhost:3001/security/notifications/",
         "children": [
          {
           "id": "73:1694",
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
             "id": "73:1695",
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
         "id": "73:1696",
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
           "id": "73:1697",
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
     "id": "73:1698",
     "name": "Main",
     "style": {
      "width": 1244.0,
      "height": 4210.8,
      "left": 0,
      "top": 79.75
     },
     "kind": "main",
     "children": [
      {
       "id": "73:1699",
       "name": "Container",
       "style": {
        "width": 1204.0,
        "height": 4142.8,
        "left": 14.0,
        "top": 30.0
       },
       "children": [
        {
         "id": "73:1700",
         "name": "Container",
         "style": {
          "width": 1204.0,
          "height": 106.6,
          "left": 0,
          "top": 0
         },
         "children": [
          {
           "id": "73:1701",
           "name": "Container",
           "style": {
            "width": 500.77,
            "height": 106.6,
            "left": 0,
            "top": 0
           },
           "children": [
            {
             "id": "73:1702",
             "name": "Container",
             "style": {
              "width": 500.77,
              "height": 19.7,
              "left": 0,
              "top": -0.7
             },
             "children": [
              {
               "id": "73:1703",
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
             "id": "73:1704",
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
               "id": "73:1705",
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
             "id": "73:1706",
             "name": "Container",
             "style": {
              "width": 500.77,
              "height": 27.0,
              "left": 0,
              "top": 79.3
             },
             "children": [
              {
               "id": "73:1707",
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
           "id": "73:1708",
           "name": "Button",
           "style": {
            "width": 115.75,
            "height": 41.6,
            "left": 1088.25,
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
             "id": "73:1709",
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
         "id": "73:1710",
         "name": "Container",
         "style": {
          "width": 1204.0,
          "height": 43.0,
          "left": 0,
          "top": 132.2
         },
         "children": [
          {
           "id": "73:1711",
           "name": "Button",
           "style": {
            "width": 112.12,
            "height": 41.6,
            "left": 0,
            "top": 1.4,
            "background": "linear-gradient(117.039deg, rgba(150,51,81,1.0) 0%, rgba(94,20,46,1.0) 100.0%)",
            "borderRadius": "22.0px 22.0px 22.0px 22.0px",
            "border": "1.0px solid rgba(207,123,155,0.4)",
            "boxShadow": "inset 0px 1.0px 0px 1.0px rgba(237,187,212,0.13)"
           },
           "kind": "action",
           "label": "All templates",
           "context": "All templates Campaign templates Training templates",
           "children": [
            {
             "id": "73:1712",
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
              "color": "rgba(255,255,255,1.0)"
             },
             "kind": "text",
             "text": "All templates"
            }
           ]
          },
          {
           "id": "73:1713",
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
             "id": "73:1714",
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
           "id": "73:1715",
           "name": "Button",
           "style": {
            "width": 144.55,
            "height": 41.6,
            "left": 290.83,
            "top": 1.4,
            "background": "rgba(255,255,255,0.016)",
            "borderRadius": "22.0px 22.0px 22.0px 22.0px",
            "border": "1.0px solid rgba(255,255,255,0.133)"
           },
           "kind": "action",
           "label": "Training templates",
           "context": "All templates Campaign templates Training templates",
           "children": [
            {
             "id": "73:1716",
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
              "color": "rgba(238,216,230,1.0)"
             },
             "kind": "text",
             "text": "Training templates"
            }
           ]
          }
         ]
        },
        {
         "id": "73:1717",
         "name": "Container",
         "style": {
          "width": 1204.0,
          "height": 3942.0,
          "left": 0,
          "top": 200.8
         },
         "children": [
          {
           "id": "73:1718",
           "name": "Section",
           "style": {
            "width": 1204.0,
            "height": 394.2,
            "left": 0,
            "top": 0,
            "background": "linear-gradient(114.799deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:1719",
             "name": "Margin",
             "style": {
              "width": 38.71,
              "height": 130.0,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "73:1720",
               "name": "Background+Border",
               "style": {
                "width": 38.71,
                "height": 110.0,
                "left": 0,
                "top": 0,
                "background": "linear-gradient(161.291deg, rgba(120,25,57,0.533) 0%, rgba(41,19,41,1.0) 100.0%)",
                "borderRadius": "12.0px 12.0px 12.0px 12.0px",
                "border": "1.0px solid rgba(172,92,127,0.18)"
               },
               "children": [
                {
                 "id": "73:1721",
                 "name": "Text",
                 "style": {
                  "width": 36.71,
                  "height": 60.0,
                  "left": 1.0,
                  "top": 25.0,
                  "fontFamily": "Segoe UI Symbol, Arial, sans-serif",
                  "fontSize": 37.0,
                  "fontWeight": 400,
                  "lineHeight": "59.2px",
                  "letterSpacing": 0,
                  "textAlign": "center",
                  "color": "rgba(227,182,209,1.0)"
                 },
                 "kind": "text",
                 "text": "✉"
                }
               ]
              }
             ]
            },
            {
             "id": "73:1722",
             "name": "Background+Border",
             "style": {
              "width": 69.24,
              "height": 27.0,
              "left": 24.8,
              "top": 154.6,
              "background": "rgba(52,35,50,1.0)",
              "borderRadius": "13.0px 13.0px 13.0px 13.0px",
              "border": "1.0px solid rgba(255,255,255,0.047)"
             },
             "children": [
              {
               "id": "73:1723",
               "name": "Text",
               "style": {
                "width": 51.64,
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
               "text": "Campaign"
              }
             ]
            },
            {
             "id": "73:1724",
             "name": "Heading 2 → Password reset alert",
             "style": {
              "width": 182.32,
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
             "text": "Password reset alert"
            },
            {
             "id": "73:1725",
             "name": "Margin",
             "style": {
              "width": 110.06,
              "height": 59.0,
              "left": 24.8,
              "top": 210.2
             },
             "children": [
              {
               "id": "73:1726",
               "name": "Text",
               "style": {
                "width": 110.06,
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
               "text": "Credential theft"
              }
             ]
            },
            {
             "id": "73:1727",
             "name": "Margin",
             "style": {
              "width": 258.25,
              "height": 59.0,
              "left": 24.8,
              "top": 269.0
             },
             "children": [
              {
               "id": "73:1728",
               "name": "Text",
               "style": {
                "width": 258.25,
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
               "text": "Urgent: verify your Microsoft account"
              }
             ]
            },
            {
             "id": "73:1729",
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
             "context": "✉ Campaign Password reset alert Credential theft Urgent: verify your Microsoft account View template",
             "children": [
              {
               "id": "73:1730",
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
           "id": "73:1731",
           "name": "Section",
           "style": {
            "width": 1204.0,
            "height": 394.2,
            "left": 0,
            "top": 394.2,
            "background": "linear-gradient(114.799deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:1732",
             "name": "Margin",
             "style": {
              "width": 38.71,
              "height": 130.0,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "73:1733",
               "name": "Background+Border",
               "style": {
                "width": 38.71,
                "height": 110.0,
                "left": 0,
                "top": 0,
                "background": "linear-gradient(161.291deg, rgba(120,25,57,0.533) 0%, rgba(41,19,41,1.0) 100.0%)",
                "borderRadius": "12.0px 12.0px 12.0px 12.0px",
                "border": "1.0px solid rgba(172,92,127,0.18)"
               },
               "children": [
                {
                 "id": "73:1734",
                 "name": "Text",
                 "style": {
                  "width": 36.71,
                  "height": 60.0,
                  "left": 1.0,
                  "top": 25.0,
                  "fontFamily": "Segoe UI Symbol, Arial, sans-serif",
                  "fontSize": 37.0,
                  "fontWeight": 400,
                  "lineHeight": "59.2px",
                  "letterSpacing": 0,
                  "textAlign": "center",
                  "color": "rgba(227,182,209,1.0)"
                 },
                 "kind": "text",
                 "text": "✉"
                }
               ]
              }
             ]
            },
            {
             "id": "73:1735",
             "name": "Background+Border",
             "style": {
              "width": 69.24,
              "height": 27.0,
              "left": 24.8,
              "top": 154.6,
              "background": "rgba(52,35,50,1.0)",
              "borderRadius": "13.0px 13.0px 13.0px 13.0px",
              "border": "1.0px solid rgba(255,255,255,0.047)"
             },
             "children": [
              {
               "id": "73:1736",
               "name": "Text",
               "style": {
                "width": 51.64,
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
               "text": "Campaign"
              }
             ]
            },
            {
             "id": "73:1737",
             "name": "Heading 2 → Delivery notification",
             "style": {
              "width": 179.27,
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
             "text": "Delivery notification"
            },
            {
             "id": "73:1738",
             "name": "Margin",
             "style": {
              "width": 125.75,
              "height": 59.0,
              "left": 24.8,
              "top": 210.2
             },
             "children": [
              {
               "id": "73:1739",
               "name": "Text",
               "style": {
                "width": 125.75,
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
               "text": "Promotional spam"
              }
             ]
            },
            {
             "id": "73:1740",
             "name": "Margin",
             "style": {
              "width": 181.82,
              "height": 59.0,
              "left": 24.8,
              "top": 269.0
             },
             "children": [
              {
               "id": "73:1741",
               "name": "Text",
               "style": {
                "width": 181.82,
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
               "text": "Exclusive offer just for you"
              }
             ]
            },
            {
             "id": "73:1742",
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
             "context": "✉ Campaign Delivery notification Promotional spam Exclusive offer just for you View template",
             "children": [
              {
               "id": "73:1743",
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
           "id": "73:1744",
           "name": "Section",
           "style": {
            "width": 1204.0,
            "height": 394.2,
            "left": 0,
            "top": 788.4,
            "background": "linear-gradient(114.799deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:1745",
             "name": "Margin",
             "style": {
              "width": 38.71,
              "height": 130.0,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "73:1746",
               "name": "Background+Border",
               "style": {
                "width": 38.71,
                "height": 110.0,
                "left": 0,
                "top": 0,
                "background": "linear-gradient(161.291deg, rgba(120,25,57,0.533) 0%, rgba(41,19,41,1.0) 100.0%)",
                "borderRadius": "12.0px 12.0px 12.0px 12.0px",
                "border": "1.0px solid rgba(172,92,127,0.18)"
               },
               "children": [
                {
                 "id": "73:1747",
                 "name": "Text",
                 "style": {
                  "width": 36.71,
                  "height": 60.0,
                  "left": 1.0,
                  "top": 25.0,
                  "fontFamily": "Segoe UI Symbol, Arial, sans-serif",
                  "fontSize": 37.0,
                  "fontWeight": 400,
                  "lineHeight": "59.2px",
                  "letterSpacing": 0,
                  "textAlign": "center",
                  "color": "rgba(227,182,209,1.0)"
                 },
                 "kind": "text",
                 "text": "✉"
                }
               ]
              }
             ]
            },
            {
             "id": "73:1748",
             "name": "Background+Border",
             "style": {
              "width": 69.24,
              "height": 27.0,
              "left": 24.8,
              "top": 154.6,
              "background": "rgba(52,35,50,1.0)",
              "borderRadius": "13.0px 13.0px 13.0px 13.0px",
              "border": "1.0px solid rgba(255,255,255,0.047)"
             },
             "children": [
              {
               "id": "73:1749",
               "name": "Text",
               "style": {
                "width": 51.64,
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
               "text": "Campaign"
              }
             ]
            },
            {
             "id": "73:1750",
             "name": "Heading 2 → Shared document",
             "style": {
              "width": 159.02,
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
             "text": "Shared document"
            },
            {
             "id": "73:1751",
             "name": "Margin",
             "style": {
              "width": 80.51,
              "height": 59.0,
              "left": 24.8,
              "top": 210.2
             },
             "children": [
              {
               "id": "73:1752",
               "name": "Text",
               "style": {
                "width": 80.51,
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
               "text": "Shared files"
              }
             ]
            },
            {
             "id": "73:1753",
             "name": "Margin",
             "style": {
              "width": 157.52,
              "height": 59.0,
              "left": 24.8,
              "top": 269.0
             },
             "children": [
              {
               "id": "73:1754",
               "name": "Text",
               "style": {
                "width": 157.52,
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
               "text": "Weekly project update"
              }
             ]
            },
            {
             "id": "73:1755",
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
             "context": "✉ Campaign Shared document Shared files Weekly project update View template",
             "children": [
              {
               "id": "73:1756",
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
           "id": "73:1757",
           "name": "Section",
           "style": {
            "width": 1204.0,
            "height": 394.2,
            "left": 0,
            "top": 1182.6,
            "background": "linear-gradient(114.799deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:1758",
             "name": "Margin",
             "style": {
              "width": 38.71,
              "height": 130.0,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "73:1759",
               "name": "Background+Border",
               "style": {
                "width": 38.71,
                "height": 110.0,
                "left": 0,
                "top": 0,
                "background": "linear-gradient(161.291deg, rgba(120,25,57,0.533) 0%, rgba(41,19,41,1.0) 100.0%)",
                "borderRadius": "12.0px 12.0px 12.0px 12.0px",
                "border": "1.0px solid rgba(172,92,127,0.18)"
               },
               "children": [
                {
                 "id": "73:1760",
                 "name": "Text",
                 "style": {
                  "width": 36.71,
                  "height": 60.0,
                  "left": 1.0,
                  "top": 25.0,
                  "fontFamily": "Segoe UI Symbol, Arial, sans-serif",
                  "fontSize": 37.0,
                  "fontWeight": 400,
                  "lineHeight": "59.2px",
                  "letterSpacing": 0,
                  "textAlign": "center",
                  "color": "rgba(227,182,209,1.0)"
                 },
                 "kind": "text",
                 "text": "✉"
                }
               ]
              }
             ]
            },
            {
             "id": "73:1761",
             "name": "Background+Border",
             "style": {
              "width": 69.24,
              "height": 27.0,
              "left": 24.8,
              "top": 154.6,
              "background": "rgba(52,35,50,1.0)",
              "borderRadius": "13.0px 13.0px 13.0px 13.0px",
              "border": "1.0px solid rgba(255,255,255,0.047)"
             },
             "children": [
              {
               "id": "73:1762",
               "name": "Text",
               "style": {
                "width": 51.64,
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
               "text": "Campaign"
              }
             ]
            },
            {
             "id": "73:1763",
             "name": "Heading 2 → Invoice payment request",
             "style": {
              "width": 219.57,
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
             "text": "Invoice payment request"
            },
            {
             "id": "73:1764",
             "name": "Margin",
             "style": {
              "width": 101.5,
              "height": 59.0,
              "left": 24.8,
              "top": 210.2
             },
             "children": [
              {
               "id": "73:1765",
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
             "id": "73:1766",
             "name": "Margin",
             "style": {
              "width": 231.68,
              "height": 59.0,
              "left": 24.8,
              "top": 269.0
             },
             "children": [
              {
               "id": "73:1767",
               "name": "Text",
               "style": {
                "width": 231.68,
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
               "text": "Your invoice is ready for payment"
              }
             ]
            },
            {
             "id": "73:1768",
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
             "context": "✉ Campaign Invoice payment request Financial fraud Your invoice is ready for payment View template",
             "children": [
              {
               "id": "73:1769",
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
           "id": "73:1770",
           "name": "Section",
           "style": {
            "width": 1204.0,
            "height": 394.2,
            "left": 0,
            "top": 1576.8,
            "background": "linear-gradient(114.799deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:1771",
             "name": "Margin",
             "style": {
              "width": 32.91,
              "height": 130.0,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "73:1772",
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
                 "id": "73:1773",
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
             "id": "73:1774",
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
               "id": "73:1775",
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
             "id": "73:1776",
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
             "id": "73:1777",
             "name": "Margin",
             "style": {
              "width": 156.94,
              "height": 59.0,
              "left": 24.8,
              "top": 210.2
             },
             "children": [
              {
               "id": "73:1778",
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
             "id": "73:1779",
             "name": "Margin",
             "style": {
              "width": 123.26,
              "height": 59.0,
              "left": 24.8,
              "top": 269.0
             },
             "children": [
              {
               "id": "73:1780",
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
             "id": "73:1781",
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
               "id": "73:1782",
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
           "id": "73:1783",
           "name": "Section",
           "style": {
            "width": 1204.0,
            "height": 394.2,
            "left": 0,
            "top": 1971.0,
            "background": "linear-gradient(114.799deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:1784",
             "name": "Margin",
             "style": {
              "width": 32.91,
              "height": 130.0,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "73:1785",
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
                 "id": "73:1786",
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
             "id": "73:1787",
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
               "id": "73:1788",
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
             "id": "73:1789",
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
             "id": "73:1790",
             "name": "Margin",
             "style": {
              "width": 130.46,
              "height": 59.0,
              "left": 24.8,
              "top": 210.2
             },
             "children": [
              {
               "id": "73:1791",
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
             "id": "73:1792",
             "name": "Margin",
             "style": {
              "width": 168.22,
              "height": 59.0,
              "left": 24.8,
              "top": 269.0
             },
             "children": [
              {
               "id": "73:1793",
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
             "id": "73:1794",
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
               "id": "73:1795",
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
           "id": "73:1796",
           "name": "Section",
           "style": {
            "width": 1204.0,
            "height": 394.2,
            "left": 0,
            "top": 2365.2,
            "background": "linear-gradient(114.799deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:1797",
             "name": "Margin",
             "style": {
              "width": 32.91,
              "height": 130.0,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "73:1798",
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
                 "id": "73:1799",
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
             "id": "73:1800",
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
               "id": "73:1801",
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
             "id": "73:1802",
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
             "id": "73:1803",
             "name": "Margin",
             "style": {
              "width": 74.65,
              "height": 59.0,
              "left": 24.8,
              "top": 210.2
             },
             "children": [
              {
               "id": "73:1804",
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
             "id": "73:1805",
             "name": "Margin",
             "style": {
              "width": 173.75,
              "height": 59.0,
              "left": 24.8,
              "top": 269.0
             },
             "children": [
              {
               "id": "73:1806",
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
             "id": "73:1807",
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
               "id": "73:1808",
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
           "id": "73:1809",
           "name": "Section",
           "style": {
            "width": 1204.0,
            "height": 394.2,
            "left": 0,
            "top": 2759.4,
            "background": "linear-gradient(114.799deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:1810",
             "name": "Margin",
             "style": {
              "width": 32.91,
              "height": 130.0,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "73:1811",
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
                 "id": "73:1812",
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
             "id": "73:1813",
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
               "id": "73:1814",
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
             "id": "73:1815",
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
             "id": "73:1816",
             "name": "Margin",
             "style": {
              "width": 119.29,
              "height": 59.0,
              "left": 24.8,
              "top": 210.2
             },
             "children": [
              {
               "id": "73:1817",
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
             "id": "73:1818",
             "name": "Margin",
             "style": {
              "width": 167.07,
              "height": 59.0,
              "left": 24.8,
              "top": 269.0
             },
             "children": [
              {
               "id": "73:1819",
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
             "id": "73:1820",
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
               "id": "73:1821",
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
           "id": "73:1822",
           "name": "Section",
           "style": {
            "width": 1204.0,
            "height": 394.2,
            "left": 0,
            "top": 3153.6,
            "background": "linear-gradient(114.799deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:1823",
             "name": "Margin",
             "style": {
              "width": 32.91,
              "height": 130.0,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "73:1824",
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
                 "id": "73:1825",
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
             "id": "73:1826",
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
               "id": "73:1827",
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
             "id": "73:1828",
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
             "id": "73:1829",
             "name": "Margin",
             "style": {
              "width": 101.5,
              "height": 59.0,
              "left": 24.8,
              "top": 210.2
             },
             "children": [
              {
               "id": "73:1830",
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
             "id": "73:1831",
             "name": "Margin",
             "style": {
              "width": 163.11,
              "height": 59.0,
              "left": 24.8,
              "top": 269.0
             },
             "children": [
              {
               "id": "73:1832",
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
             "id": "73:1833",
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
               "id": "73:1834",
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
           "id": "73:1835",
           "name": "Section",
           "style": {
            "width": 1204.0,
            "height": 394.2,
            "left": 0,
            "top": 3547.8,
            "background": "linear-gradient(114.799deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:1836",
             "name": "Margin",
             "style": {
              "width": 32.91,
              "height": 130.0,
              "left": 24.8,
              "top": 24.8
             },
             "children": [
              {
               "id": "73:1837",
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
                 "id": "73:1838",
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
             "id": "73:1839",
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
               "id": "73:1840",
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
             "id": "73:1841",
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
             "id": "73:1842",
             "name": "Margin",
             "style": {
              "width": 114.45,
              "height": 59.0,
              "left": 24.8,
              "top": 210.2
             },
             "children": [
              {
               "id": "73:1843",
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
             "id": "73:1844",
             "name": "Margin",
             "style": {
              "width": 162.4,
              "height": 59.0,
              "left": 24.8,
              "top": 269.0
             },
             "children": [
              {
               "id": "73:1845",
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
             "id": "73:1846",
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
               "id": "73:1847",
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
     "id": "73:1848",
     "name": "Footer",
     "style": {
      "width": 1219.0,
      "height": 50.8,
      "left": 0,
      "top": 4285.3,
      "borderTop": "0.8px solid rgba(255,255,255,0.094)"
     },
     "kind": "footer",
     "children": [
      {
       "id": "73:1849",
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
       "id": "73:1850",
       "name": "Container",
       "style": {
        "width": 223.21,
        "height": 18.0,
        "left": 995.79,
        "top": 16.8
       },
       "children": [
        {
         "id": "73:1851",
         "name": "Text",
         "style": {
          "width": 223.21,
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
         "text": "Preview · Sample data · No live email actions"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "73:1852",
   "name": "Aside",
   "style": {
    "width": 250.0,
    "height": 637.6,
    "left": 18.0,
    "top": 18,
    "background": "linear-gradient(169.678deg, rgba(36,21,29,0.91) 0%, rgba(14,11,14,0.93) 100.0%)",
    "borderRadius": "20.0px 20.0px 20.0px 20.0px",
    "border": "1.0px solid rgba(255,255,255,0.094)",
    "backdropFilter": "blur(24.0px)",
    "boxShadow": "0px 20.0px 60.0px 0px rgba(0,0,0,0.2)"
   },
   "kind": "sidebar",
   "children": [
    {
     "id": "73:1853",
     "name": "Link:margin",
     "style": {
      "width": 212.4,
      "height": 72.0,
      "left": 18.8,
      "top": 25.8
     },
     "children": [
      {
       "id": "73:1854",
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
       "href": "http://localhost:3001/security/dashboard/",
       "children": [
        {
         "id": "73:1855",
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
         "id": "73:1856",
         "name": "Strong",
         "style": {
          "width": 122.44,
          "height": 37.0,
          "left": 53.0,
          "top": 3.5
         },
         "children": [
          {
           "id": "73:1857",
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
     "id": "73:1858",
     "name": "Margin",
     "style": {
      "width": 212.4,
      "height": 34.0,
      "left": 18.8,
      "top": 97.8
     },
     "children": [
      {
       "id": "73:1859",
       "name": "Container",
       "style": {
        "width": 188.4,
        "height": 16.0,
        "left": 12.0,
        "top": 0
       },
       "children": [
        {
         "id": "73:1860",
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
     "id": "73:1861",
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
       "id": "73:1862",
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
         "id": "73:1863",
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
       "id": "73:1864",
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
         "id": "73:1865",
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
       "id": "73:1866",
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
         "id": "73:1867",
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
       "id": "73:1868",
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
         "id": "73:1869",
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
       "id": "73:1870",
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
         "id": "73:1871",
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
       "id": "73:1872",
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
       "href": "http://localhost:3001/security/ai/",
       "children": [
        {
         "id": "73:1873",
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
         "id": "73:1874",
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
           "id": "73:1875",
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
       "id": "73:1876",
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
         "id": "73:1877",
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
       "id": "73:1878",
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
         "id": "73:1879",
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
     "id": "73:1880",
     "name": "Button:margin",
     "style": {
      "width": 212.4,
      "height": 59.8,
      "left": 18.8,
      "top": 552.0
     },
     "children": [
      {
       "id": "73:1881",
       "name": "Button",
       "style": {
        "width": 212.4,
        "height": 46.0,
        "left": 0,
        "top": 13.8,
        "background": "rgba(255,255,255,0.016)",
        "borderRadius": "22.0px 22.0px 22.0px 22.0px",
        "border": "1.0px solid rgba(255,255,255,0.094)"
       },
       "kind": "action",
       "label": "Sign out",
       "context": "Sign out",
       "children": [
        {
         "id": "73:1882",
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
 "id": 22,
 "name": "Template library + view templete",
 "path": "/security/templates",
 "dialog": false,
 "width": 1528.0,
 "height": 4335.7,
 "overlay": {
  "id": "73:1884",
  "name": "Dialog - Report with confidence",
  "style": {
   "width": 570.0,
   "height": 606.24,
   "background": "linear-gradient(141.733deg, rgba(42,21,37,0.97) 0%, rgba(16,11,16,0.99) 100.0%)",
   "borderRadius": "23.0px 23.0px 23.0px 23.0px",
   "border": "1.0px solid rgba(213,148,191,0.19)",
   "boxShadow": "0px 30.0px 100.0px 0px rgba(0,0,0,0.533)",
   "overflow": "hidden"
  },
  "children": [
   {
    "id": "73:1885",
    "name": "Container",
    "style": {
     "width": 497.2,
     "height": 33.0,
     "left": 28.8,
     "top": 28.81
    },
    "children": [
     {
      "id": "73:1886",
      "name": "Heading 2",
      "style": {
       "width": 240.57,
       "height": 33.0,
       "left": 0,
       "top": 0
      },
      "kind": "heading",
      "level": 2,
      "children": [
       {
        "id": "73:1887",
        "name": "Text",
        "style": {
         "width": 240.57,
         "height": 33.0,
         "left": 0,
         "top": 0,
         "fontFamily": "Manrope, Arial, sans-serif",
         "fontSize": 22.0,
         "fontWeight": 500,
         "lineHeight": "33.0px",
         "letterSpacing": 0,
         "color": "rgba(243,234,240,1.0)"
        },
        "kind": "text",
        "text": "Report with confidence"
       }
      ]
     },
     {
      "id": "73:1888",
      "name": "Button - Close dialog",
      "style": {
       "width": 15.4,
       "height": 28.0,
       "left": 481.8,
       "top": 2.5
      },
      "kind": "action",
      "label": "Close dialog",
      "context": "Report with confidence ×",
      "children": [
       {
        "id": "73:1889",
        "name": "Text",
        "style": {
         "width": 15.4,
         "height": 28.0,
         "left": 0,
         "top": 0,
         "fontFamily": "DM Sans, Arial, sans-serif",
         "fontSize": 28.0,
         "fontWeight": 400,
         "lineHeight": "28.0px",
         "letterSpacing": 0,
         "textAlign": "center",
         "color": "rgba(184,143,169,1.0)"
        },
        "kind": "text",
        "text": "×"
       }
      ]
     }
    ]
   },
   {
    "id": "73:1890",
    "name": "Background+Border",
    "style": {
     "width": 57.25,
     "height": 27.0,
     "left": 28.8,
     "top": 85.21,
     "background": "rgba(52,35,50,1.0)",
     "borderRadius": "13.0px 13.0px 13.0px 13.0px",
     "border": "1.0px solid rgba(255,255,255,0.047)"
    },
    "children": [
     {
      "id": "73:1891",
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
    "id": "73:1892",
    "name": "Container",
    "style": {
     "width": 497.2,
     "height": 29.0,
     "left": 28.8,
     "top": 127.21
    },
    "children": [
     {
      "id": "73:1893",
      "name": "Text",
      "style": {
       "width": 194.39,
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
      "text": "Reporting habits · 4 minutes"
     }
    ]
   },
   {
    "id": "73:1894",
    "name": "Background",
    "style": {
     "width": 497.2,
     "height": 237.6,
     "left": 28.8,
     "top": 171.71,
     "background": "rgba(249,246,248,1.0)",
     "borderRadius": "16.0px 16.0px 16.0px 16.0px"
    },
    "children": [
     {
      "id": "73:1895",
      "name": "Heading 3",
      "style": {
       "width": 449.2,
       "height": 24.0,
       "left": 24.0,
       "top": 24.0
      },
      "kind": "heading",
      "level": 3,
      "children": [
       {
        "id": "73:1896",
        "name": "Report with confidence",
        "style": {
         "width": 449.2,
         "height": 24.0,
         "left": 0,
         "top": 0,
         "fontFamily": "Manrope, Arial, sans-serif",
         "fontSize": 16.0,
         "fontWeight": 500,
         "lineHeight": "24.0px",
         "letterSpacing": 0,
         "color": "rgba(33,20,27,1.0)"
        },
        "kind": "text",
        "text": "Report with confidence"
       }
      ]
     },
     {
      "id": "73:1897",
      "name": "Border",
      "style": {
       "width": 449.2,
       "height": 121.6,
       "left": 24.0,
       "top": 70.0,
       "borderRadius": "13.0px 13.0px 13.0px 13.0px",
       "border": "1.0px solid rgba(225,207,216,1.0)"
      },
      "children": [
       {
        "id": "73:1898",
        "name": "Text",
        "style": {
         "width": 369.11,
         "height": 80.0,
         "left": 20.8,
         "top": 20.8,
         "fontFamily": "DM Sans, Arial, sans-serif",
         "fontSize": 14.0,
         "fontWeight": 400,
         "lineHeight": "26.6px",
         "letterSpacing": 0,
         "color": "rgba(33,20,27,1.0)"
        },
        "kind": "text",
        "text": "Report suspicious messages even when uncertain. Avoid \nfurther clicks and ask security for help if you shared \ninformation.",
        "lines": [
         {
          "text": "Report suspicious messages even when uncertain. Avoid ",
          "x": 0,
          "y": 0,
          "h": 26.6
         },
         {
          "text": "further clicks and ask security for help if you shared ",
          "x": 0,
          "y": 0,
          "h": 26.6
         },
         {
          "text": "information.",
          "x": 0,
          "y": 0,
          "h": 26.6
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "id": "73:1899",
    "name": "HorizontalBorder",
    "style": {
     "width": 497.2,
     "height": 122.4,
     "left": 28.8,
     "top": 425.1,
     "borderBottom": "0.8px solid rgba(255,255,255,0.07)"
    },
    "children": [
     {
      "id": "73:1900",
      "name": "Heading 3",
      "style": {
       "width": 497.2,
       "height": 23.0,
       "left": 0,
       "top": 16.0
      },
      "kind": "heading",
      "level": 3,
      "children": [
       {
        "id": "73:1901",
        "name": "Security team notes — not sent to employees",
        "style": {
         "width": 497.2,
         "height": 23.0,
         "left": 0,
         "top": 0,
         "fontFamily": "Manrope, Arial, sans-serif",
         "fontSize": 15.0,
         "fontWeight": 500,
         "lineHeight": "22.5px",
         "letterSpacing": 0,
         "color": "rgba(243,234,240,1.0)"
        },
        "kind": "text",
        "text": "Security team notes — not sent to employees"
       }
      ]
     },
     {
      "id": "73:1902",
      "name": "Container",
      "style": {
       "width": 497.2,
       "height": 27.0,
       "left": 0,
       "top": 45.3
      },
      "children": [
       {
        "id": "73:1903",
        "name": "Learning goal: Reporting habits",
        "style": {
         "width": 497.2,
         "height": 27.0,
         "left": 0,
         "top": 0,
         "fontFamily": "DM Sans, Arial, sans-serif",
         "fontSize": 14.0,
         "fontWeight": 600,
         "lineHeight": "26.6px",
         "letterSpacing": 0,
         "color": "rgba(186,163,178,1.0)"
        },
        "kind": "text",
        "text": "Learning goal: Reporting habits",
        "parts": [
         {
          "text": "Learning goal:"
         },
         {
          "text": " ",
          "weight": 400
         },
         {
          "text": "Reporting habits",
          "weight": 400
         }
        ]
       }
      ]
     },
     {
      "id": "73:1904",
      "name": "Container",
      "style": {
       "width": 497.2,
       "height": 27.0,
       "left": 0,
       "top": 78.6
      },
      "children": [
       {
        "id": "73:1905",
        "name": "Warning signs: Unusual requests · Pressure to keep a secret",
        "style": {
         "width": 497.2,
         "height": 27.0,
         "left": 0,
         "top": 0,
         "fontFamily": "DM Sans, Arial, sans-serif",
         "fontSize": 14.0,
         "fontWeight": 600,
         "lineHeight": "26.6px",
         "letterSpacing": 0,
         "color": "rgba(186,163,178,1.0)"
        },
        "kind": "text",
        "text": "Warning signs: Unusual requests · Pressure to keep a secret",
        "parts": [
         {
          "text": "Warning signs:"
         },
         {
          "text": " ",
          "weight": 400
         },
         {
          "text": "Unusual requests · Pressure to keep a secret",
          "weight": 400
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "id": "73:1906",
    "name": "HorizontalBorder",
    "style": {
     "width": 497.2,
     "height": 215.2,
     "left": 28.8,
     "top": 547.61,
     "borderBottom": "0.8px solid rgba(255,255,255,0.07)"
    },
    "children": [
     {
      "id": "73:1907",
      "name": "Heading 3",
      "style": {
       "width": 497.2,
       "height": 23.0,
       "left": 0,
       "top": 16.0
      },
      "kind": "heading",
      "level": 3,
      "children": [
       {
        "id": "73:1908",
        "name": "Knowledge check",
        "style": {
         "width": 497.2,
         "height": 23.0,
         "left": 0,
         "top": 0,
         "fontFamily": "Manrope, Arial, sans-serif",
         "fontSize": 15.0,
         "fontWeight": 500,
         "lineHeight": "22.5px",
         "letterSpacing": 0,
         "color": "rgba(243,234,240,1.0)"
        },
        "kind": "text",
        "text": "Knowledge check"
       }
      ]
     },
     {
      "id": "73:1909",
      "name": "Container",
      "style": {
       "width": 497.2,
       "height": 27.0,
       "left": 0,
       "top": 45.1
      },
      "children": [
       {
        "id": "73:1910",
        "name": "An unexpected email asks you to act urgently. What is the safest next step?",
        "style": {
         "width": 497.2,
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
        "text": "An unexpected email asks you to act urgently. What is the safest next step?"
       }
      ]
     },
     {
      "id": "73:1911",
      "name": "Container",
      "style": {
       "width": 497.2,
       "height": 27.0,
       "left": 0,
       "top": 78.2
      },
      "children": [
       {
        "id": "73:1912",
        "name": "Follow the link immediately",
        "style": {
         "width": 497.2,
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
        "text": "Follow the link immediately"
       }
      ]
     },
     {
      "id": "73:1913",
      "name": "Container",
      "style": {
       "width": 497.2,
       "height": 54.0,
       "left": 0,
       "top": 111.3
      },
      "children": [
       {
        "id": "73:1914",
        "name": "Verify through a known official channel and report the message ✓ Correct answer",
        "style": {
         "width": 497.2,
         "height": 54.0,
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
        "text": "Verify through a known official channel and report the message ✓ Correct\nanswer",
        "lines": [
         {
          "text": "Verify through a known official channel and report the message ✓ Correct",
          "x": 0,
          "y": -0.0,
          "h": 26.6
         },
         {
          "text": "answer",
          "x": 0,
          "y": 26.6,
          "h": 26.6
         }
        ]
       }
      ]
     },
     {
      "id": "73:1915",
      "name": "Container",
      "style": {
       "width": 497.2,
       "height": 27.0,
       "left": 0,
       "top": 171.4
      },
      "children": [
       {
        "id": "73:1916",
        "name": "Reply with your password",
        "style": {
         "width": 497.2,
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
        "text": "Reply with your password"
       }
      ]
     }
    ]
   },
   {
    "id": "73:1917",
    "name": "Container",
    "style": {
     "width": 497.2,
     "height": 41.6,
     "left": 28.8,
     "top": 763.91
    },
    "children": [
     {
      "id": "73:1918",
      "name": "Button",
      "style": {
       "width": 158.94,
       "height": 41.6,
       "left": 0,
       "top": 0,
       "background": "rgba(255,255,255,0.016)",
       "borderRadius": "22.0px 22.0px 22.0px 22.0px",
       "border": "1.0px solid rgba(255,255,255,0.133)"
      },
      "kind": "action",
      "label": "Preview as employee",
      "context": "Preview as employee Edit template Assign training",
      "children": [
       {
        "id": "73:1919",
        "name": "Text",
        "style": {
         "width": 125.34,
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
        "text": "Preview as employee"
       }
      ]
     },
     {
      "id": "73:1920",
      "name": "Button",
      "style": {
       "width": 114.89,
       "height": 41.6,
       "left": 168.94,
       "top": 0,
       "background": "rgba(255,255,255,0.016)",
       "borderRadius": "22.0px 22.0px 22.0px 22.0px",
       "border": "1.0px solid rgba(255,255,255,0.133)"
      },
      "kind": "action",
      "label": "Edit template",
      "context": "Preview as employee Edit template Assign training",
      "children": [
       {
        "id": "73:1921",
        "name": "Text",
        "style": {
         "width": 81.29,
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
        "text": "Edit template"
       }
      ]
     },
     {
      "id": "73:1922",
      "name": "Button",
      "style": {
       "width": 121.98,
       "height": 41.6,
       "left": 293.83,
       "top": 0,
       "background": "linear-gradient(115.11deg, rgba(150,51,81,1.0) 0%, rgba(94,20,46,1.0) 100.0%)",
       "borderRadius": "22.0px 22.0px 22.0px 22.0px",
       "border": "1.0px solid rgba(207,123,155,0.4)",
       "boxShadow": "inset 0px 1.0px 0px 1.0px rgba(237,187,212,0.13)"
      },
      "kind": "action",
      "label": "Assign training",
      "context": "Preview as employee Edit template Assign training",
      "children": [
       {
        "id": "73:1923",
        "name": "Text",
        "style": {
         "width": 88.38,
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
        "text": "Assign training"
       }
      ]
     }
    ]
   }
  ]
 }
};
export default function TemplateLibrary(props) {
  return <DesignScreen design={design} meta={meta} {...props} />;
}
