import React from "react";
import { DesignScreen } from "../components/DesignScreen.jsx";

// Original Figma geometry, text and styling for this screen.
export const design = {
 "id": "73:924",
 "name": "Campaigns - board - scheduled - details",
 "style": {
  "width": 1528.0,
  "height": 1275.3,
  "background": "linear-gradient(rgba(9,9,9,1.0), rgba(9,9,9,1.0)), rgba(255,255,255,1.0)"
 },
 "children": [
  {
   "id": "73:925",
   "name": "Gradient",
   "style": {
    "width": 1528.0,
    "height": 685.6,
    "left": 0,
    "top": 0,
    "background": "radial-gradient(ellipse 20.942% 13.127% at 58.0% -2.625%, rgba(244,208,223,0.5) 0%, rgba(120,25,57,0.19) 40.0%, rgba(120,25,57,0.0) 78.0%), radial-gradient(ellipse 49.738% 48.133% at 58.0% -6.564%, rgba(120,25,57,0.376) 0%, rgba(120,25,57,0.0) 72.0%)"
   },
   "children": []
  },
  {
   "id": "73:926",
   "name": "Container",
   "style": {
    "width": 1244.0,
    "height": 1275.3,
    "left": 284.0,
    "top": 0
   },
   "children": [
    {
     "id": "73:927",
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
       "id": "73:928",
       "name": "Paragraph",
       "style": {
        "width": 147.45,
        "height": 20.0,
        "left": 23.8,
        "top": 23.5
       },
       "children": [
        {
         "id": "73:929",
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
         "id": "73:930",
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
         "id": "73:931",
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
       "id": "73:932",
       "name": "Container",
       "style": {
        "width": 90.0,
        "height": 36.0,
        "left": 1093.2,
        "top": 15.5
       },
       "children": [
        {
         "id": "73:933",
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
           "id": "73:934",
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
             "id": "73:935",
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
         "id": "73:936",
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
           "id": "73:937",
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
     "id": "73:938",
     "name": "Main",
     "style": {
      "width": 1244.0,
      "height": 1141.6,
      "left": 0,
      "top": 84.15
     },
     "kind": "main",
     "children": [
      {
       "id": "73:939",
       "name": "Container",
       "style": {
        "width": 1204.0,
        "height": 1073.6,
        "left": 14.0,
        "top": 30.0
       },
       "children": [
        {
         "id": "73:940",
         "name": "Container",
         "style": {
          "width": 1204.0,
          "height": 106.6,
          "left": 0,
          "top": 0
         },
         "children": [
          {
           "id": "73:941",
           "name": "Container",
           "style": {
            "width": 300.0,
            "height": 106.6,
            "left": 0,
            "top": 0
           },
           "children": [
            {
             "id": "73:942",
             "name": "Container",
             "style": {
              "width": 300.0,
              "height": 19.7,
              "left": 0,
              "top": -0.7
             },
             "children": [
              {
               "id": "73:943",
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
             "id": "73:944",
             "name": "Heading 1",
             "style": {
              "width": 300.0,
              "height": 48.0,
              "left": 0,
              "top": 25.0
             },
             "kind": "heading",
             "level": 1,
             "children": [
              {
               "id": "73:945",
               "name": "Text",
               "style": {
                "width": 246.79,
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
               "text": "Your next delivery"
              }
             ]
            },
            {
             "id": "73:946",
             "name": "Container",
             "style": {
              "width": 300.0,
              "height": 27.0,
              "left": 0,
              "top": 79.3
             },
             "children": [
              {
               "id": "73:947",
               "name": "Text",
               "style": {
                "width": 300.0,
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
               "text": "Employee-by-employee progress · Operations"
              }
             ]
            }
           ]
          },
          {
           "id": "73:948",
           "name": "Container",
           "style": {
            "width": 489.43,
            "height": 41.6,
            "left": 714.57,
            "top": 32.5
           },
           "children": [
            {
             "id": "73:949",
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
             "context": "Campaigns Edit Activate campaign Complete campaign",
             "children": [
              {
               "id": "73:950",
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
             "id": "73:951",
             "name": "Button",
             "style": {
              "width": 57.31,
              "height": 41.6,
              "left": 111.15,
              "top": 0,
              "background": "rgba(255,255,255,0.016)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(255,255,255,0.133)"
             },
             "kind": "action",
             "label": "Edit",
             "context": "Campaigns Edit Activate campaign Complete campaign",
             "children": [
              {
               "id": "73:952",
               "name": "Text",
               "style": {
                "width": 23.71,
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
               "text": "Edit"
              }
             ]
            },
            {
             "id": "73:953",
             "name": "Button",
             "style": {
              "width": 145.66,
              "height": 41.6,
              "left": 178.46,
              "top": 0,
              "background": "linear-gradient(111.385deg, rgba(150,51,81,1.0) 0%, rgba(94,20,46,1.0) 100.0%)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(207,123,155,0.4)",
              "boxShadow": "inset 0px 1.0px 0px 1.0px rgba(237,187,212,0.13)"
             },
             "kind": "action",
             "label": "Activate campaign",
             "context": "Campaigns Edit Activate campaign Complete campaign",
             "children": [
              {
               "id": "73:954",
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
             "id": "73:955",
             "name": "Button",
             "style": {
              "width": 155.31,
              "height": 41.6,
              "left": 334.12,
              "top": 0,
              "background": "rgba(255,255,255,0.016)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(255,255,255,0.133)"
             },
             "kind": "action",
             "label": "Complete campaign",
             "context": "Campaigns Edit Activate campaign Complete campaign",
             "children": [
              {
               "id": "73:956",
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
         "id": "73:957",
         "name": "Container",
         "style": {
          "width": 1204.0,
          "height": 144.0,
          "left": 0,
          "top": 128.6
         },
         "children": [
          {
           "id": "73:958",
           "name": "Section",
           "style": {
            "width": 291.25,
            "height": 139.0,
            "left": 0,
            "top": 5.0,
            "background": "linear-gradient(123.883deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:959",
             "name": "Container",
             "style": {
              "width": 251.65,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "73:960",
               "name": "Employees",
               "style": {
                "width": 251.65,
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
             "id": "73:961",
             "name": "Strong",
             "style": {
              "width": 251.65,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "73:962",
               "name": "1",
               "style": {
                "width": 251.65,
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
             "id": "73:963",
             "name": "Small",
             "style": {
              "width": 251.65,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "73:964",
               "name": "Campaign target audience",
               "style": {
                "width": 251.65,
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
           "id": "73:965",
           "name": "Section",
           "style": {
            "width": 291.25,
            "height": 139.0,
            "left": 304.25,
            "top": 5.0,
            "background": "linear-gradient(123.883deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:966",
             "name": "Container",
             "style": {
              "width": 251.65,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "73:967",
               "name": "Reported safely",
               "style": {
                "width": 251.65,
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
             "id": "73:968",
             "name": "Strong",
             "style": {
              "width": 251.65,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "73:969",
               "name": "0",
               "style": {
                "width": 251.65,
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
             "id": "73:970",
             "name": "Small",
             "style": {
              "width": 251.65,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "73:971",
               "name": "0% of delivered",
               "style": {
                "width": 251.65,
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
           "id": "73:972",
           "name": "Section",
           "style": {
            "width": 291.25,
            "height": 139.0,
            "left": 608.5,
            "top": 5.0,
            "background": "linear-gradient(123.883deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:973",
             "name": "Container",
             "style": {
              "width": 251.65,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "73:974",
               "name": "Clicked link",
               "style": {
                "width": 251.65,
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
             "id": "73:975",
             "name": "Strong",
             "style": {
              "width": 251.65,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "73:976",
               "name": "0",
               "style": {
                "width": 251.65,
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
             "id": "73:977",
             "name": "Small",
             "style": {
              "width": 251.65,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "73:978",
               "name": "Follow-up learning required",
               "style": {
                "width": 251.65,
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
           "id": "73:979",
           "name": "Section",
           "style": {
            "width": 291.25,
            "height": 139.0,
            "left": 912.75,
            "top": 5.0,
            "background": "linear-gradient(123.883deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "73:980",
             "name": "Container",
             "style": {
              "width": 251.65,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "73:981",
               "name": "Follow-up complete",
               "style": {
                "width": 251.65,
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
             "id": "73:982",
             "name": "Strong",
             "style": {
              "width": 251.65,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "73:983",
               "name": "0 / 0",
               "style": {
                "width": 251.65,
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
               "text": "0 / 0"
              }
             ]
            },
            {
             "id": "73:984",
             "name": "Small",
             "style": {
              "width": 251.65,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "73:985",
               "name": "Of employees who clicked",
               "style": {
                "width": 251.65,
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
         "id": "73:986",
         "name": "Section",
         "style": {
          "width": 1204.0,
          "height": 332.7,
          "left": 0,
          "top": 294.6,
          "background": "linear-gradient(111.438deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
          "borderRadius": "18.0px 18.0px 18.0px 18.0px",
          "border": "1.0px solid rgba(255,255,255,0.094)",
          "backdropFilter": "blur(18.0px)",
          "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
         },
         "kind": "section",
         "children": [
          {
           "id": "73:987",
           "name": "Container",
           "style": {
            "width": 1154.4,
            "height": 25.5,
            "left": 24.8,
            "top": 24.8
           },
           "children": [
            {
             "id": "73:988",
             "name": "Heading 2",
             "style": {
              "width": 1154.4,
              "height": 26.0,
              "left": 0,
              "top": -0.55
             },
             "kind": "heading",
             "level": 2,
             "children": [
              {
               "id": "73:989",
               "name": "Individual campaign progress",
               "style": {
                "width": 1154.4,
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
           "id": "73:990",
           "name": "Container",
           "style": {
            "width": 1154.4,
            "height": 35.0,
            "left": 24.8,
            "top": 65.3
           },
           "children": [
            {
             "id": "73:991",
             "name": "Opening, clicking, and reporting are separate events. Progress shows the linked follow-up training. Click events may include automated link scanners.",
             "style": {
              "width": 1154.4,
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
           "id": "73:992",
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
           "id": "73:995",
           "name": "Table",
           "style": {
            "width": 1154.4,
            "height": 130.6,
            "left": 24.8,
            "top": 177.3,
            "overflow": "hidden"
           },
           "children": [
            {
             "id": "73:996",
             "name": "Header → Row",
             "style": {
              "width": 1154.4,
              "height": 45.2,
              "left": 0,
              "top": 7.0
             },
             "children": [
              {
               "id": "73:997",
               "name": "Cell",
               "style": {
                "width": 223.94,
                "height": 45.2,
                "left": -0.005,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:998",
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
               "id": "73:999",
               "name": "Cell",
               "style": {
                "width": 114.69,
                "height": 45.2,
                "left": 223.935,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:1000",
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
               "id": "73:1001",
               "name": "Cell",
               "style": {
                "width": 103.72,
                "height": 45.2,
                "left": 338.625,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:1002",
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
               "id": "73:1003",
               "name": "Cell",
               "style": {
                "width": 97.55,
                "height": 45.2,
                "left": 442.345,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:1004",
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
               "id": "73:1005",
               "name": "Cell",
               "style": {
                "width": 114.43,
                "height": 45.2,
                "left": 539.895,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:1006",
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
               "id": "73:1007",
               "name": "Cell",
               "style": {
                "width": 162.49,
                "height": 45.2,
                "left": 654.325,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:1008",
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
               "id": "73:1009",
               "name": "Cell",
               "style": {
                "width": 207.53,
                "height": 45.2,
                "left": 816.815,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:1010",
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
               "id": "73:1011",
               "name": "Cell",
               "style": {
                "width": 130.06,
                "height": 45.2,
                "left": 1024.345,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": []
              }
             ]
            },
            {
             "id": "73:1012",
             "name": "Body → Row",
             "style": {
              "width": 1154.4,
              "height": 78.4,
              "left": 0,
              "top": 52.2
             },
             "rowText": "Omar Khalil omar@nova.example Pending No No No Not required Awaiting delivery Details",
             "children": [
              {
               "id": "73:1013",
               "name": "Data",
               "style": {
                "width": 223.94,
                "height": 78.2,
                "left": -0.005,
                "top": 0,
                "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
               },
               "children": [
                {
                 "id": "73:1014",
                 "name": "Text",
                 "style": {
                  "width": 77.09,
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
                 "text": "Omar Khalil"
                },
                {
                 "id": "73:1015",
                 "name": "Small",
                 "style": {
                  "width": 203.94,
                  "height": 22.0,
                  "left": 10.0,
                  "top": 40.8
                 },
                 "children": [
                  {
                   "id": "73:1016",
                   "name": "omar@nova.example",
                   "style": {
                    "width": 203.94,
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
                   "text": "omar@nova.example"
                  }
                 ]
                }
               ]
              },
              {
               "id": "73:1017",
               "name": "Data",
               "style": {
                "width": 114.69,
                "height": 78.4,
                "left": 223.935,
                "top": 0,
                "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
               },
               "children": [
                {
                 "id": "73:1018",
                 "name": "Text",
                 "style": {
                  "width": 51.7,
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
                 "text": "Pending"
                }
               ]
              },
              {
               "id": "73:1019",
               "name": "Data",
               "style": {
                "width": 103.72,
                "height": 78.4,
                "left": 338.625,
                "top": 0,
                "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
               },
               "children": [
                {
                 "id": "73:1020",
                 "name": "Text",
                 "style": {
                  "width": 17.99,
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
                 "text": "No"
                }
               ]
              },
              {
               "id": "73:1021",
               "name": "Data",
               "style": {
                "width": 97.55,
                "height": 78.4,
                "left": 442.345,
                "top": 0,
                "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
               },
               "children": [
                {
                 "id": "73:1022",
                 "name": "Text",
                 "style": {
                  "width": 17.99,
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
                 "text": "No"
                }
               ]
              },
              {
               "id": "73:1023",
               "name": "Data",
               "style": {
                "width": 114.43,
                "height": 78.4,
                "left": 539.895,
                "top": 0,
                "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
               },
               "children": [
                {
                 "id": "73:1024",
                 "name": "Text",
                 "style": {
                  "width": 17.99,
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
                 "text": "No"
                }
               ]
              },
              {
               "id": "73:1025",
               "name": "Data",
               "style": {
                "width": 162.49,
                "height": 78.4,
                "left": 654.325,
                "top": 0,
                "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
               },
               "children": [
                {
                 "id": "73:1026",
                 "name": "Text",
                 "style": {
                  "width": 81.59,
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
                 "text": "Not required"
                }
               ]
              },
              {
               "id": "73:1027",
               "name": "Data",
               "style": {
                "width": 207.53,
                "height": 78.4,
                "left": 816.815,
                "top": 0,
                "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
               },
               "children": [
                {
                 "id": "73:1028",
                 "name": "Text",
                 "style": {
                  "width": 109.74,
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
                 "text": "Awaiting delivery"
                }
               ]
              },
              {
               "id": "73:1029",
               "name": "Data",
               "style": {
                "width": 130.06,
                "height": 78.4,
                "left": 1024.345,
                "top": 0,
                "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
               },
               "children": [
                {
                 "id": "73:1030",
                 "name": "Button",
                 "style": {
                  "width": 61.29,
                  "height": 33.6,
                  "left": 10.0,
                  "top": 22.2,
                  "background": "rgba(255,255,255,0.016)",
                  "borderRadius": "22.0px 22.0px 22.0px 22.0px",
                  "border": "1.0px solid rgba(255,255,255,0.133)"
                 },
                 "kind": "action",
                 "label": "Details",
                 "context": "Details",
                 "children": [
                  {
                   "id": "73:1031",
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
         "id": "73:1032",
         "name": "Section",
         "style": {
          "width": 1204.0,
          "height": 424.3,
          "left": 0,
          "top": 649.3,
          "background": "linear-gradient(116.463deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
          "borderRadius": "18.0px 18.0px 18.0px 18.0px",
          "border": "1.0px solid rgba(255,255,255,0.094)",
          "backdropFilter": "blur(18.0px)",
          "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
         },
         "kind": "section",
         "children": [
          {
           "id": "73:1033",
           "name": "Container",
           "style": {
            "width": 1154.4,
            "height": 25.5,
            "left": 24.8,
            "top": 28.4
           },
           "children": [
            {
             "id": "73:1034",
             "name": "Heading 2",
             "style": {
              "width": 1154.4,
              "height": 26.0,
              "left": 0,
              "top": -0.55
             },
             "kind": "heading",
             "level": 2,
             "children": [
              {
               "id": "73:1035",
               "name": "Campaign setup",
               "style": {
                "width": 1154.4,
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
           "id": "73:1036",
           "name": "Container",
           "style": {
            "width": 1154.4,
            "height": 164.0,
            "left": 24.8,
            "top": 69.9
           },
           "children": [
            {
             "id": "73:1037",
             "name": "Container",
             "style": {
              "width": 566.2,
              "height": 159.0,
              "left": 0,
              "top": 5.0
             },
             "children": [
              {
               "id": "73:1038",
               "name": "Container",
               "style": {
                "width": 566.2,
                "height": 57.0,
                "left": 0,
                "top": 15.0
               },
               "children": [
                {
                 "id": "73:1039",
                 "name": "Scenario Delivery notification",
                 "style": {
                  "width": 566.2,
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
                 "text": "Scenario\nDelivery notification",
                 "lines": [
                  {
                   "text": "Scenario",
                   "x": 0,
                   "y": -0.0,
                   "h": 28.5
                  },
                  {
                   "text": "Delivery notification",
                   "x": 0,
                   "y": 28.5,
                   "h": 28.5
                  }
                 ]
                }
               ]
              },
              {
               "id": "73:1040",
               "name": "Container",
               "style": {
                "width": 566.2,
                "height": 57.0,
                "left": 0,
                "top": 87.0
               },
               "children": [
                {
                 "id": "73:1041",
                 "name": "Target group Operations",
                 "style": {
                  "width": 566.2,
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
                 "text": "Target group\nOperations",
                 "lines": [
                  {
                   "text": "Target group",
                   "x": 0,
                   "y": -0.0,
                   "h": 28.5
                  },
                  {
                   "text": "Operations",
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
             "id": "73:1042",
             "name": "Container",
             "style": {
              "width": 566.2,
              "height": 159.0,
              "left": 588.2,
              "top": 5.0
             },
             "children": [
              {
               "id": "73:1043",
               "name": "Container",
               "style": {
                "width": 566.2,
                "height": 57.0,
                "left": 0,
                "top": 15.0
               },
               "children": [
                {
                 "id": "73:1044",
                 "name": "Sending window 25 Nov 2026 — 30 Nov 2026",
                 "style": {
                  "width": 566.2,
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
                 "text": "Sending window\n25 Nov 2026 — 30 Nov 2026",
                 "lines": [
                  {
                   "text": "Sending window",
                   "x": 0,
                   "y": -0.0,
                   "h": 28.5
                  },
                  {
                   "text": "25 Nov 2026 — 30 Nov 2026",
                   "x": 0,
                   "y": 28.5,
                   "h": 28.5
                  }
                 ]
                }
               ]
              },
              {
               "id": "73:1045",
               "name": "Container",
               "style": {
                "width": 566.2,
                "height": 57.0,
                "left": 0,
                "top": 87.0
               },
               "children": [
                {
                 "id": "73:1046",
                 "name": "Follow-up module Safer links, smarter clicks",
                 "style": {
                  "width": 566.2,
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
                 "text": "Follow-up module\nSafer links, smarter clicks",
                 "lines": [
                  {
                   "text": "Follow-up module",
                   "x": 0,
                   "y": -0.0,
                   "h": 28.5
                  },
                  {
                   "text": "Safer links, smarter clicks",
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
           "id": "73:1047",
           "name": "Background",
           "style": {
            "width": 1154.4,
            "height": 133.6,
            "left": 24.8,
            "top": 249.9,
            "background": "rgba(249,246,248,1.0)",
            "borderRadius": "16.0px 16.0px 16.0px 16.0px"
           },
           "children": [
            {
             "id": "73:1048",
             "name": "Border",
             "style": {
              "width": 1106.4,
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
     "id": "73:1049",
     "name": "Footer",
     "style": {
      "width": 1219.0,
      "height": 50.8,
      "left": 0,
      "top": 1224.9,
      "borderTop": "0.8px solid rgba(255,255,255,0.094)"
     },
     "kind": "footer",
     "children": [
      {
       "id": "73:1050",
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
       "id": "73:1051",
       "name": "Container",
       "style": {
        "width": 244.57,
        "height": 18.0,
        "left": 974.43,
        "top": 16.8
       },
       "children": [
        {
         "id": "73:1052",
         "name": "Text",
         "style": {
          "width": 244.57,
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
   "id": "73:1053",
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
     "id": "73:1054",
     "name": "Link:margin",
     "style": {
      "width": 212.4,
      "height": 72.0,
      "left": 18.8,
      "top": 25.8
     },
     "children": [
      {
       "id": "73:1055",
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
         "id": "73:1056",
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
         "id": "73:1057",
         "name": "Strong",
         "style": {
          "width": 122.44,
          "height": 37.0,
          "left": 53.0,
          "top": 3.5
         },
         "children": [
          {
           "id": "73:1058",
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
     "id": "73:1059",
     "name": "Margin",
     "style": {
      "width": 212.4,
      "height": 34.0,
      "left": 18.8,
      "top": 97.8
     },
     "children": [
      {
       "id": "73:1060",
       "name": "Container",
       "style": {
        "width": 188.4,
        "height": 16.0,
        "left": 12.0,
        "top": 0
       },
       "children": [
        {
         "id": "73:1061",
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
     "id": "73:1062",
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
       "id": "73:1063",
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
         "id": "73:1064",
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
       "id": "73:1065",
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
         "id": "73:1066",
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
       "id": "73:1067",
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
         "id": "73:1068",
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
       "id": "73:1069",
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
         "id": "73:1070",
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
       "id": "73:1071",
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
         "id": "73:1072",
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
       "id": "73:1073",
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
         "id": "73:1074",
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
         "id": "73:1075",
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
           "id": "73:1076",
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
       "id": "73:1077",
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
         "id": "73:1078",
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
       "id": "73:1079",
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
         "id": "73:1080",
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
     "id": "73:1081",
     "name": "Button:margin",
     "style": {
      "width": 212.4,
      "height": 71.8,
      "left": 18.8,
      "top": 552.0
     },
     "children": [
      {
       "id": "73:1082",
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
         "id": "73:1083",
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
 "id": 18,
 "name": "Campaigns - board - scheduled - details",
 "path": "/security/campaigns/scheduled/details",
 "dialog": false,
 "width": 1528.0,
 "height": 1275.3,
 "overlay": {
  "id": "73:1085",
  "name": "Dialog - Campaign progress · Omar Khalil",
  "style": {
   "width": 570.0,
   "height": 555.2,
   "background": "linear-gradient(139.146deg, rgba(42,21,37,0.97) 0%, rgba(16,11,16,0.99) 100.0%)",
   "borderRadius": "23.0px 23.0px 23.0px 23.0px",
   "border": "1.0px solid rgba(213,148,191,0.19)",
   "boxShadow": "0px 30.0px 100.0px 0px rgba(0,0,0,0.533)",
   "overflow": "hidden"
  },
  "children": [
   {
    "id": "73:1086",
    "name": "Container",
    "style": {
     "width": 512.4,
     "height": 33.0,
     "left": 28.8,
     "top": 28.8
    },
    "children": [
     {
      "id": "73:1087",
      "name": "Heading 2",
      "style": {
       "width": 330.98,
       "height": 33.0,
       "left": 0,
       "top": 0
      },
      "kind": "heading",
      "level": 2,
      "children": [
       {
        "id": "73:1088",
        "name": "Text",
        "style": {
         "width": 330.98,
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
        "text": "Campaign progress · Omar Khalil"
       }
      ]
     },
     {
      "id": "73:1089",
      "name": "Button - Close dialog",
      "style": {
       "width": 15.4,
       "height": 28.0,
       "left": 497.0,
       "top": 2.5
      },
      "kind": "action",
      "label": "Close dialog",
      "context": "Campaign progress · Omar Khalil ×",
      "children": [
       {
        "id": "73:1090",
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
    "id": "73:1091",
    "name": "Container",
    "style": {
     "width": 512.4,
     "height": 95.4,
     "left": 28.8,
     "top": 61.8
    },
    "children": [
     {
      "id": "73:1092",
      "name": "Your next delivery omar@nova.example",
      "style": {
       "width": 512.4,
       "height": 57.0,
       "left": 0,
       "top": 22.0,
       "fontFamily": "DM Sans, Arial, sans-serif",
       "fontSize": 15.0,
       "fontWeight": 400,
       "lineHeight": "28.5px",
       "letterSpacing": 0,
       "color": "rgba(186,163,178,1.0)"
      },
      "kind": "text",
      "text": "Your next delivery\nomar@nova.example",
      "lines": [
       {
        "text": "Your next delivery",
        "x": 0,
        "y": -0.0,
        "h": 28.5
       },
       {
        "text": "omar@nova.example",
        "x": 0,
        "y": 28.5,
        "h": 28.5
       }
      ]
     }
    ]
   },
   {
    "id": "73:1093",
    "name": "Background+Border",
    "style": {
     "width": 103.82,
     "height": 27.0,
     "left": 28.8,
     "top": 157.2,
     "background": "rgba(52,35,50,1.0)",
     "borderRadius": "13.0px 13.0px 13.0px 13.0px",
     "border": "1.0px solid rgba(255,255,255,0.047)"
    },
    "children": [
     {
      "id": "73:1094",
      "name": "Text",
      "style": {
       "width": 86.22,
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
      "text": "Awaiting delivery"
     }
    ]
   },
   {
    "id": "73:1095",
    "name": "Container",
    "style": {
     "width": 512.4,
     "height": 283.2,
     "left": 28.8,
     "top": 184.2
    },
    "children": [
     {
      "id": "73:1096",
      "name": "HorizontalBorder",
      "style": {
       "width": 512.4,
       "height": 70.8,
       "left": 0,
       "top": 0,
       "borderBottom": "0.8px solid rgba(255,255,255,0.063)"
      },
      "children": [
       {
        "id": "73:1097",
        "name": "Container",
        "style": {
         "width": 52.01,
         "height": 23.0,
         "left": 0,
         "top": 23.5
        },
        "children": [
         {
          "id": "73:1098",
          "name": "Text",
          "style": {
           "width": 52.01,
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
          "text": "Delivery"
         }
        ]
       },
       {
        "id": "73:1099",
        "name": "Container",
        "style": {
         "width": 79.29,
         "height": 34.0,
         "left": 433.11,
         "top": 18.0
        },
        "children": [
         {
          "id": "73:1100",
          "name": "Text",
          "style": {
           "width": 79.29,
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
          "text": "Pending"
         }
        ]
       }
      ]
     },
     {
      "id": "73:1101",
      "name": "HorizontalBorder",
      "style": {
       "width": 512.4,
       "height": 70.8,
       "left": 0,
       "top": 70.8,
       "borderBottom": "0.8px solid rgba(255,255,255,0.063)"
      },
      "children": [
       {
        "id": "73:1102",
        "name": "Container",
        "style": {
         "width": 52.32,
         "height": 23.0,
         "left": 0,
         "top": 23.5
        },
        "children": [
         {
          "id": "73:1103",
          "name": "Text",
          "style": {
           "width": 52.32,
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
          "text": "Opened"
         }
        ]
       },
       {
        "id": "73:1104",
        "name": "Container",
        "style": {
         "width": 27.33,
         "height": 34.0,
         "left": 485.07,
         "top": 18.0
        },
        "children": [
         {
          "id": "73:1105",
          "name": "Text",
          "style": {
           "width": 27.33,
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
          "text": "No"
         }
        ]
       }
      ]
     },
     {
      "id": "73:1106",
      "name": "HorizontalBorder",
      "style": {
       "width": 512.4,
       "height": 70.8,
       "left": 0,
       "top": 141.6,
       "borderBottom": "0.8px solid rgba(255,255,255,0.063)"
      },
      "children": [
       {
        "id": "73:1107",
        "name": "Container",
        "style": {
         "width": 47.81,
         "height": 23.0,
         "left": 0,
         "top": 23.5
        },
        "children": [
         {
          "id": "73:1108",
          "name": "Text",
          "style": {
           "width": 47.81,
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
          "text": "Clicked"
         }
        ]
       },
       {
        "id": "73:1109",
        "name": "Container",
        "style": {
         "width": 27.33,
         "height": 34.0,
         "left": 485.07,
         "top": 18.0
        },
        "children": [
         {
          "id": "73:1110",
          "name": "Text",
          "style": {
           "width": 27.33,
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
          "text": "No"
         }
        ]
       }
      ]
     },
     {
      "id": "73:1111",
      "name": "HorizontalBorder",
      "style": {
       "width": 512.4,
       "height": 70.8,
       "left": 0,
       "top": 212.4,
       "borderBottom": "0.8px solid rgba(255,255,255,0.063)"
      },
      "children": [
       {
        "id": "73:1112",
        "name": "Container",
        "style": {
         "width": 60.12,
         "height": 23.0,
         "left": 0,
         "top": 23.5
        },
        "children": [
         {
          "id": "73:1113",
          "name": "Text",
          "style": {
           "width": 60.12,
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
          "text": "Reported"
         }
        ]
       },
       {
        "id": "73:1114",
        "name": "Container",
        "style": {
         "width": 27.33,
         "height": 34.0,
         "left": 485.07,
         "top": 18.0
        },
        "children": [
         {
          "id": "73:1115",
          "name": "Text",
          "style": {
           "width": 27.33,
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
          "text": "No"
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "id": "73:1116",
    "name": "Container",
    "style": {
     "width": 512.4,
     "height": 44.0,
     "left": 28.8,
     "top": 467.4
    },
    "children": [
     {
      "id": "73:1117",
      "name": "No follow-up was triggered by a click.",
      "style": {
       "width": 512.4,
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
      "text": "No follow-up was triggered by a click."
     }
    ]
   }
  ]
 }
};
export default function ScheduledCampaignDetails(props) {
  return <DesignScreen design={design} meta={meta} {...props} />;
}
