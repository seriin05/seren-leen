import React from "react";
import { DesignScreen } from "../components/DesignScreen.jsx";

// Original Figma geometry, text and styling for this screen.
export const design = {
 "id": "73:501",
 "name": "Campaigns - board - active",
 "style": {
  "width": 1512.8,
  "height": 1682.1,
  "background": "linear-gradient(rgba(9,9,9,1.0), rgba(9,9,9,1.0)), rgba(255,255,255,1.0)"
 },
 "children": [
  {
   "id": "73:502",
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
   "id": "73:503",
   "name": "Container",
   "style": {
    "width": 1228.8,
    "height": 1682.1,
    "left": 284.0,
    "top": 0
   },
   "children": [
    {
     "id": "73:504",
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
       "id": "73:505",
       "name": "Paragraph",
       "style": {
        "width": 147.45,
        "height": 20.0,
        "left": 23.8,
        "top": 23.5
       },
       "children": [
        {
         "id": "73:506",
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
         "id": "73:507",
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
         "id": "73:508",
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
       "id": "73:509",
       "name": "Container",
       "style": {
        "width": 90.0,
        "height": 36.0,
        "left": 1078.0,
        "top": 15.5
       },
       "children": [
        {
         "id": "73:510",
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
           "id": "73:511",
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
             "id": "73:512",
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
         "id": "73:513",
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
           "id": "73:514",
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
     "id": "73:515",
     "name": "Main",
     "style": {
      "width": 1228.8,
      "height": 1548.7,
      "left": 0,
      "top": 84.0
     },
     "kind": "main",
     "children": [
      {
       "id": "73:516",
       "name": "Container",
       "style": {
        "width": 1188.8,
        "height": 1480.7,
        "left": 14.0,
        "top": 30.0
       },
       "children": [
        {
         "id": "73:517",
         "name": "Container",
         "style": {
          "width": 1188.8,
          "height": 106.6,
          "left": 0,
          "top": 0
         },
         "children": [
          {
           "id": "73:518",
           "name": "Container",
           "style": {
            "width": 404.74,
            "height": 106.6,
            "left": 0,
            "top": 0
           },
           "children": [
            {
             "id": "73:519",
             "name": "Container",
             "style": {
              "width": 404.74,
              "height": 19.7,
              "left": 0,
              "top": -0.7
             },
             "children": [
              {
               "id": "73:520",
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
             "id": "73:521",
             "name": "Heading 1",
             "style": {
              "width": 404.74,
              "height": 48.0,
              "left": 0,
              "top": 25.0
             },
             "kind": "heading",
             "level": 1,
             "children": [
              {
               "id": "73:522",
               "name": "Text",
               "style": {
                "width": 404.74,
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
               "text": "A password worth protecting"
              }
             ]
            },
            {
             "id": "73:523",
             "name": "Container",
             "style": {
              "width": 404.74,
              "height": 27.0,
              "left": 0,
              "top": 79.3
             },
             "children": [
              {
               "id": "73:524",
               "name": "Text",
               "style": {
                "width": 317.01,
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
               "text": "Employee-by-employee progress · All employees"
              }
             ]
            }
           ]
          },
          {
           "id": "73:525",
           "name": "Container",
           "style": {
            "width": 408.34,
            "height": 41.6,
            "left": 780.46,
            "top": 32.5
           },
           "children": [
            {
             "id": "73:526",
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
             "context": "Campaigns Pause campaign Complete campaign",
             "children": [
              {
               "id": "73:527",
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
             "id": "73:528",
             "name": "Button",
             "style": {
              "width": 131.88,
              "height": 41.6,
              "left": 111.15,
              "top": 0,
              "background": "linear-gradient(113.413deg, rgba(150,51,81,1.0) 0%, rgba(94,20,46,1.0) 100.0%)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(207,123,155,0.4)",
              "boxShadow": "inset 0px 1.0px 0px 1.0px rgba(237,187,212,0.13)"
             },
             "kind": "action",
             "label": "Pause campaign",
             "context": "Campaigns Pause campaign Complete campaign",
             "children": [
              {
               "id": "73:529",
               "name": "Text",
               "style": {
                "width": 98.28,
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
               "text": "Pause campaign"
              }
             ]
            },
            {
             "id": "73:530",
             "name": "Button",
             "style": {
              "width": 155.31,
              "height": 41.6,
              "left": 253.03,
              "top": 0,
              "background": "rgba(255,255,255,0.016)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(255,255,255,0.133)"
             },
             "kind": "action",
             "label": "Complete campaign",
             "context": "Campaigns Pause campaign Complete campaign",
             "children": [
              {
               "id": "73:531",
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
         "id": "73:532",
         "name": "Container",
         "style": {
          "width": 1188.8,
          "height": 144.0,
          "left": 0,
          "top": 128.6
         },
         "children": [
          {
           "id": "73:533",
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
             "id": "73:534",
             "name": "Container",
             "style": {
              "width": 247.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "73:535",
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
             "id": "73:536",
             "name": "Strong",
             "style": {
              "width": 247.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "73:537",
               "name": "6",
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
               "text": "6"
              }
             ]
            },
            {
             "id": "73:538",
             "name": "Small",
             "style": {
              "width": 247.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "73:539",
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
           "id": "73:540",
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
             "id": "73:541",
             "name": "Container",
             "style": {
              "width": 247.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "73:542",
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
             "id": "73:543",
             "name": "Strong",
             "style": {
              "width": 247.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "73:544",
               "name": "4",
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
               "text": "4"
              }
             ]
            },
            {
             "id": "73:545",
             "name": "Small",
             "style": {
              "width": 247.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "73:546",
               "name": "67% of delivered",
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
               "text": "67% of delivered"
              }
             ]
            }
           ]
          },
          {
           "id": "73:547",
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
             "id": "73:548",
             "name": "Container",
             "style": {
              "width": 247.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "73:549",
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
             "id": "73:550",
             "name": "Strong",
             "style": {
              "width": 247.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "73:551",
               "name": "2",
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
               "text": "2"
              }
             ]
            },
            {
             "id": "73:552",
             "name": "Small",
             "style": {
              "width": 247.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "73:553",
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
           "id": "73:554",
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
             "id": "73:555",
             "name": "Container",
             "style": {
              "width": 247.85,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "73:556",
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
             "id": "73:557",
             "name": "Strong",
             "style": {
              "width": 247.85,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "73:558",
               "name": "0 / 2",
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
               "text": "0 / 2"
              }
             ]
            },
            {
             "id": "73:559",
             "name": "Small",
             "style": {
              "width": 247.85,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "73:560",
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
         "id": "73:561",
         "name": "Section",
         "style": {
          "width": 1188.8,
          "height": 739.8,
          "left": 0,
          "top": 294.6,
          "background": "linear-gradient(131.575deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
          "borderRadius": "18.0px 18.0px 18.0px 18.0px",
          "border": "1.0px solid rgba(255,255,255,0.094)",
          "backdropFilter": "blur(18.0px)",
          "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
         },
         "kind": "section",
         "children": [
          {
           "id": "73:562",
           "name": "Container",
           "style": {
            "width": 1139.2,
            "height": 25.5,
            "left": 24.8,
            "top": 24.8
           },
           "children": [
            {
             "id": "73:563",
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
               "id": "73:564",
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
           "id": "73:565",
           "name": "Container",
           "style": {
            "width": 1139.2,
            "height": 35.0,
            "left": 24.8,
            "top": 65.3
           },
           "children": [
            {
             "id": "73:566",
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
           "id": "73:567",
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
           "id": "73:570",
           "name": "Table",
           "style": {
            "width": 1139.2,
            "height": 537.7,
            "left": 24.8,
            "top": 177.3,
            "overflow": "hidden"
           },
           "children": [
            {
             "id": "73:571",
             "name": "Header → Row",
             "style": {
              "width": 1139.2,
              "height": 45.2,
              "left": 0,
              "top": 7.0
             },
             "children": [
              {
               "id": "73:572",
               "name": "Cell",
               "style": {
                "width": 219.6,
                "height": 45.2,
                "left": 0,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:573",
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
               "id": "73:574",
               "name": "Cell",
               "style": {
                "width": 124.39,
                "height": 45.2,
                "left": 219.6,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:575",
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
               "id": "73:576",
               "name": "Cell",
               "style": {
                "width": 99.96,
                "height": 45.2,
                "left": 343.99,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:577",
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
               "id": "73:578",
               "name": "Cell",
               "style": {
                "width": 94.0,
                "height": 45.2,
                "left": 443.95,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:579",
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
               "id": "73:580",
               "name": "Cell",
               "style": {
                "width": 110.26,
                "height": 45.2,
                "left": 537.95,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:581",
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
               "id": "73:582",
               "name": "Cell",
               "style": {
                "width": 169.55,
                "height": 45.2,
                "left": 648.21,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:583",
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
               "id": "73:584",
               "name": "Cell",
               "style": {
                "width": 196.09,
                "height": 45.2,
                "left": 817.76,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": [
                {
                 "id": "73:585",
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
               "id": "73:586",
               "name": "Cell",
               "style": {
                "width": 125.35,
                "height": 45.2,
                "left": 1013.85,
                "top": 0,
                "background": "rgba(255,255,255,0.016)"
               },
               "children": []
              }
             ]
            },
            {
             "id": "73:587",
             "name": "Body",
             "style": {
              "width": 1139.2,
              "height": 485.5,
              "left": 0,
              "top": 52.2
             },
             "children": [
              {
               "id": "73:588",
               "name": "Row",
               "style": {
                "width": 1139.2,
                "height": 78.4,
                "left": 0,
                "top": 0
               },
               "rowText": "Raham Daradkeh raham@nova.example Delivered Yes No Yes Not required Reported safely Details",
               "children": [
                {
                 "id": "73:589",
                 "name": "Data",
                 "style": {
                  "width": 219.6,
                  "height": 78.2,
                  "left": 0,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:590",
                   "name": "Text",
                   "style": {
                    "width": 113.82,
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
                   "text": "Raham Daradkeh"
                  },
                  {
                   "id": "73:591",
                   "name": "Small",
                   "style": {
                    "width": 199.6,
                    "height": 22.0,
                    "left": 10.0,
                    "top": 40.8
                   },
                   "children": [
                    {
                     "id": "73:592",
                     "name": "raham@nova.example",
                     "style": {
                      "width": 199.6,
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
                     "text": "raham@nova.example"
                    }
                   ]
                  }
                 ]
                },
                {
                 "id": "73:593",
                 "name": "Data",
                 "style": {
                  "width": 124.39,
                  "height": 78.4,
                  "left": 219.6,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:594",
                   "name": "Text",
                   "style": {
                    "width": 60.7,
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
                   "text": "Delivered"
                  }
                 ]
                },
                {
                 "id": "73:595",
                 "name": "Data",
                 "style": {
                  "width": 99.96,
                  "height": 78.4,
                  "left": 343.99,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:596",
                   "name": "Text",
                   "style": {
                    "width": 21.89,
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
                   "text": "Yes"
                  }
                 ]
                },
                {
                 "id": "73:597",
                 "name": "Data",
                 "style": {
                  "width": 94.0,
                  "height": 78.4,
                  "left": 443.95,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:598",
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
                 "id": "73:599",
                 "name": "Data",
                 "style": {
                  "width": 110.26,
                  "height": 78.4,
                  "left": 537.95,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:600",
                   "name": "Text",
                   "style": {
                    "width": 21.89,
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
                   "text": "Yes"
                  }
                 ]
                },
                {
                 "id": "73:601",
                 "name": "Data",
                 "style": {
                  "width": 169.55,
                  "height": 78.4,
                  "left": 648.21,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:602",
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
                 "id": "73:603",
                 "name": "Data",
                 "style": {
                  "width": 196.09,
                  "height": 78.4,
                  "left": 817.76,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:604",
                   "name": "Text",
                   "style": {
                    "width": 101.83,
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
                   "text": "Reported safely"
                  }
                 ]
                },
                {
                 "id": "73:605",
                 "name": "Data",
                 "style": {
                  "width": 125.35,
                  "height": 78.4,
                  "left": 1013.85,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:606",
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
                     "id": "73:607",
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
              },
              {
               "id": "73:608",
               "name": "Row",
               "style": {
                "width": 1139.2,
                "height": 85.2,
                "left": 0,
                "top": 78.4
               },
               "rowText": "Sara Ahmad sara@nova.example Delivered Yes Yes No 50% Needs follow-up Details",
               "children": [
                {
                 "id": "73:609",
                 "name": "Data",
                 "style": {
                  "width": 219.6,
                  "height": 85.0,
                  "left": 0,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:610",
                   "name": "Text",
                   "style": {
                    "width": 81.64,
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
                   "text": "Sara Ahmad"
                  },
                  {
                   "id": "73:611",
                   "name": "Small",
                   "style": {
                    "width": 199.6,
                    "height": 22.0,
                    "left": 10.0,
                    "top": 44.4
                   },
                   "children": [
                    {
                     "id": "73:612",
                     "name": "sara@nova.example",
                     "style": {
                      "width": 199.6,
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
                 "id": "73:613",
                 "name": "Data",
                 "style": {
                  "width": 124.39,
                  "height": 85.2,
                  "left": 219.6,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:614",
                   "name": "Text",
                   "style": {
                    "width": 60.7,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 31.1,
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
                 "id": "73:615",
                 "name": "Data",
                 "style": {
                  "width": 99.96,
                  "height": 85.2,
                  "left": 343.99,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:616",
                   "name": "Text",
                   "style": {
                    "width": 21.89,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 31.1,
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
                 "id": "73:617",
                 "name": "Data",
                 "style": {
                  "width": 94.0,
                  "height": 85.2,
                  "left": 443.95,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:618",
                   "name": "Text",
                   "style": {
                    "width": 21.89,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 31.1,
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
                 "id": "73:619",
                 "name": "Data",
                 "style": {
                  "width": 110.26,
                  "height": 85.2,
                  "left": 537.95,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:620",
                   "name": "Text",
                   "style": {
                    "width": 17.99,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 31.1,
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
                 "id": "73:621",
                 "name": "Data",
                 "style": {
                  "width": 169.55,
                  "height": 85.2,
                  "left": 648.21,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:622",
                   "name": "Text",
                   "style": {
                    "width": 29.14,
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
                   "text": "50%"
                  },
                  {
                   "id": "73:623",
                   "name": "Progressbar - Progress",
                   "style": {
                    "width": 149.55,
                    "height": 6.0,
                    "left": 10.0,
                    "top": 47.8,
                    "background": "rgba(255,255,255,0.047)",
                    "borderRadius": "8.0px 8.0px 8.0px 8.0px",
                    "overflow": "hidden"
                   },
                   "children": [
                    {
                     "id": "73:624",
                     "name": "Gradient",
                     "style": {
                      "width": 74.78,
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
                 "id": "73:625",
                 "name": "Data",
                 "style": {
                  "width": 196.09,
                  "height": 85.2,
                  "left": 817.76,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:626",
                   "name": "Text",
                   "style": {
                    "width": 107.21,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 31.1,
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
                 "id": "73:627",
                 "name": "Data",
                 "style": {
                  "width": 125.35,
                  "height": 85.2,
                  "left": 1013.85,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:628",
                   "name": "Button",
                   "style": {
                    "width": 61.29,
                    "height": 33.6,
                    "left": 10.0,
                    "top": 25.8,
                    "background": "rgba(255,255,255,0.016)",
                    "borderRadius": "22.0px 22.0px 22.0px 22.0px",
                    "border": "1.0px solid rgba(255,255,255,0.133)"
                   },
                   "kind": "action",
                   "label": "Details",
                   "context": "Details",
                   "children": [
                    {
                     "id": "73:629",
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
              },
              {
               "id": "73:630",
               "name": "Row",
               "style": {
                "width": 1139.2,
                "height": 78.9,
                "left": 0,
                "top": 163.6
               },
               "rowText": "Omar Khalil omar@nova.example Delivered Yes No Yes Not required Reported safely Details",
               "children": [
                {
                 "id": "73:631",
                 "name": "Data",
                 "style": {
                  "width": 219.6,
                  "height": 78.9,
                  "left": 0,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:632",
                   "name": "Text",
                   "style": {
                    "width": 77.09,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 15.0,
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
                   "id": "73:633",
                   "name": "Small",
                   "style": {
                    "width": 199.6,
                    "height": 22.0,
                    "left": 10.0,
                    "top": 41.1
                   },
                   "children": [
                    {
                     "id": "73:634",
                     "name": "omar@nova.example",
                     "style": {
                      "width": 199.6,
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
                 "id": "73:635",
                 "name": "Data",
                 "style": {
                  "width": 124.39,
                  "height": 78.8,
                  "left": 219.6,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:636",
                   "name": "Text",
                   "style": {
                    "width": 60.7,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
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
                 "id": "73:637",
                 "name": "Data",
                 "style": {
                  "width": 99.96,
                  "height": 78.8,
                  "left": 343.99,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:638",
                   "name": "Text",
                   "style": {
                    "width": 21.89,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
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
                 "id": "73:639",
                 "name": "Data",
                 "style": {
                  "width": 94.0,
                  "height": 78.8,
                  "left": 443.95,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:640",
                   "name": "Text",
                   "style": {
                    "width": 17.99,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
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
                 "id": "73:641",
                 "name": "Data",
                 "style": {
                  "width": 110.26,
                  "height": 78.8,
                  "left": 537.95,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:642",
                   "name": "Text",
                   "style": {
                    "width": 21.89,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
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
                 "id": "73:643",
                 "name": "Data",
                 "style": {
                  "width": 169.55,
                  "height": 78.8,
                  "left": 648.21,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:644",
                   "name": "Text",
                   "style": {
                    "width": 81.59,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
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
                 "id": "73:645",
                 "name": "Data",
                 "style": {
                  "width": 196.09,
                  "height": 78.8,
                  "left": 817.76,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:646",
                   "name": "Text",
                   "style": {
                    "width": 101.83,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "Reported safely"
                  }
                 ]
                },
                {
                 "id": "73:647",
                 "name": "Data",
                 "style": {
                  "width": 125.35,
                  "height": 78.8,
                  "left": 1013.85,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:648",
                   "name": "Button",
                   "style": {
                    "width": 61.29,
                    "height": 33.6,
                    "left": 10.0,
                    "top": 22.6,
                    "background": "rgba(255,255,255,0.016)",
                    "borderRadius": "22.0px 22.0px 22.0px 22.0px",
                    "border": "1.0px solid rgba(255,255,255,0.133)"
                   },
                   "kind": "action",
                   "label": "Details",
                   "context": "Details",
                   "children": [
                    {
                     "id": "73:649",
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
              },
              {
               "id": "73:650",
               "name": "Row",
               "style": {
                "width": 1139.2,
                "height": 78.9,
                "left": 0,
                "top": 242.5
               },
               "rowText": "Lina Haddad lina@nova.example Delivered Yes No Yes Not required Reported safely Details",
               "children": [
                {
                 "id": "73:651",
                 "name": "Data",
                 "style": {
                  "width": 219.6,
                  "height": 78.9,
                  "left": 0,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:652",
                   "name": "Text",
                   "style": {
                    "width": 84.35,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 15.0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 600,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "Lina Haddad"
                  },
                  {
                   "id": "73:653",
                   "name": "Small",
                   "style": {
                    "width": 199.6,
                    "height": 22.0,
                    "left": 10.0,
                    "top": 41.1
                   },
                   "children": [
                    {
                     "id": "73:654",
                     "name": "lina@nova.example",
                     "style": {
                      "width": 199.6,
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
                     "text": "lina@nova.example"
                    }
                   ]
                  }
                 ]
                },
                {
                 "id": "73:655",
                 "name": "Data",
                 "style": {
                  "width": 124.39,
                  "height": 78.8,
                  "left": 219.6,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:656",
                   "name": "Text",
                   "style": {
                    "width": 60.7,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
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
                 "id": "73:657",
                 "name": "Data",
                 "style": {
                  "width": 99.96,
                  "height": 78.8,
                  "left": 343.99,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:658",
                   "name": "Text",
                   "style": {
                    "width": 21.89,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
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
                 "id": "73:659",
                 "name": "Data",
                 "style": {
                  "width": 94.0,
                  "height": 78.8,
                  "left": 443.95,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:660",
                   "name": "Text",
                   "style": {
                    "width": 17.99,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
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
                 "id": "73:661",
                 "name": "Data",
                 "style": {
                  "width": 110.26,
                  "height": 78.8,
                  "left": 537.95,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:662",
                   "name": "Text",
                   "style": {
                    "width": 21.89,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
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
                 "id": "73:663",
                 "name": "Data",
                 "style": {
                  "width": 169.55,
                  "height": 78.8,
                  "left": 648.21,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:664",
                   "name": "Text",
                   "style": {
                    "width": 81.59,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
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
                 "id": "73:665",
                 "name": "Data",
                 "style": {
                  "width": 196.09,
                  "height": 78.8,
                  "left": 817.76,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:666",
                   "name": "Text",
                   "style": {
                    "width": 101.83,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "Reported safely"
                  }
                 ]
                },
                {
                 "id": "73:667",
                 "name": "Data",
                 "style": {
                  "width": 125.35,
                  "height": 78.8,
                  "left": 1013.85,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:668",
                   "name": "Button",
                   "style": {
                    "width": 61.29,
                    "height": 33.6,
                    "left": 10.0,
                    "top": 22.6,
                    "background": "rgba(255,255,255,0.016)",
                    "borderRadius": "22.0px 22.0px 22.0px 22.0px",
                    "border": "1.0px solid rgba(255,255,255,0.133)"
                   },
                   "kind": "action",
                   "label": "Details",
                   "context": "Details",
                   "children": [
                    {
                     "id": "73:669",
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
              },
              {
               "id": "73:670",
               "name": "Row",
               "style": {
                "width": 1139.2,
                "height": 78.9,
                "left": 0,
                "top": 321.4
               },
               "rowText": "Adam Nasser adam@nova.example Delivered Yes No Yes Not required Reported safely Details",
               "children": [
                {
                 "id": "73:671",
                 "name": "Data",
                 "style": {
                  "width": 219.6,
                  "height": 78.9,
                  "left": 0,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:672",
                   "name": "Text",
                   "style": {
                    "width": 89.44,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 15.0,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 600,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "Adam Nasser"
                  },
                  {
                   "id": "73:673",
                   "name": "Small",
                   "style": {
                    "width": 199.6,
                    "height": 22.0,
                    "left": 10.0,
                    "top": 41.1
                   },
                   "children": [
                    {
                     "id": "73:674",
                     "name": "adam@nova.example",
                     "style": {
                      "width": 199.6,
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
                     "text": "adam@nova.example"
                    }
                   ]
                  }
                 ]
                },
                {
                 "id": "73:675",
                 "name": "Data",
                 "style": {
                  "width": 124.39,
                  "height": 78.8,
                  "left": 219.6,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:676",
                   "name": "Text",
                   "style": {
                    "width": 60.7,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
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
                 "id": "73:677",
                 "name": "Data",
                 "style": {
                  "width": 99.96,
                  "height": 78.8,
                  "left": 343.99,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:678",
                   "name": "Text",
                   "style": {
                    "width": 21.89,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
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
                 "id": "73:679",
                 "name": "Data",
                 "style": {
                  "width": 94.0,
                  "height": 78.8,
                  "left": 443.95,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:680",
                   "name": "Text",
                   "style": {
                    "width": 17.99,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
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
                 "id": "73:681",
                 "name": "Data",
                 "style": {
                  "width": 110.26,
                  "height": 78.8,
                  "left": 537.95,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:682",
                   "name": "Text",
                   "style": {
                    "width": 21.89,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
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
                 "id": "73:683",
                 "name": "Data",
                 "style": {
                  "width": 169.55,
                  "height": 78.8,
                  "left": 648.21,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:684",
                   "name": "Text",
                   "style": {
                    "width": 81.59,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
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
                 "id": "73:685",
                 "name": "Data",
                 "style": {
                  "width": 196.09,
                  "height": 78.8,
                  "left": 817.76,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:686",
                   "name": "Text",
                   "style": {
                    "width": 101.83,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 27.9,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.0,
                    "fontWeight": 400,
                    "lineHeight": "22.4px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "Reported safely"
                  }
                 ]
                },
                {
                 "id": "73:687",
                 "name": "Data",
                 "style": {
                  "width": 125.35,
                  "height": 78.8,
                  "left": 1013.85,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:688",
                   "name": "Button",
                   "style": {
                    "width": 61.29,
                    "height": 33.6,
                    "left": 10.0,
                    "top": 22.6,
                    "background": "rgba(255,255,255,0.016)",
                    "borderRadius": "22.0px 22.0px 22.0px 22.0px",
                    "border": "1.0px solid rgba(255,255,255,0.133)"
                   },
                   "kind": "action",
                   "label": "Details",
                   "context": "Details",
                   "children": [
                    {
                     "id": "73:689",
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
              },
              {
               "id": "73:690",
               "name": "Row",
               "style": {
                "width": 1139.2,
                "height": 85.2,
                "left": 0,
                "top": 400.3
               },
               "rowText": "Noor Mansour noor@nova.example Delivered Yes Yes No 50% Needs follow-up Details",
               "children": [
                {
                 "id": "73:691",
                 "name": "Data",
                 "style": {
                  "width": 219.6,
                  "height": 85.0,
                  "left": 0,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:692",
                   "name": "Text",
                   "style": {
                    "width": 94.52,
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
                   "text": "Noor Mansour"
                  },
                  {
                   "id": "73:693",
                   "name": "Small",
                   "style": {
                    "width": 199.6,
                    "height": 22.0,
                    "left": 10.0,
                    "top": 44.4
                   },
                   "children": [
                    {
                     "id": "73:694",
                     "name": "noor@nova.example",
                     "style": {
                      "width": 199.6,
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
                     "text": "noor@nova.example"
                    }
                   ]
                  }
                 ]
                },
                {
                 "id": "73:695",
                 "name": "Data",
                 "style": {
                  "width": 124.39,
                  "height": 85.2,
                  "left": 219.6,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:696",
                   "name": "Text",
                   "style": {
                    "width": 60.7,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 31.1,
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
                 "id": "73:697",
                 "name": "Data",
                 "style": {
                  "width": 99.96,
                  "height": 85.2,
                  "left": 343.99,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:698",
                   "name": "Text",
                   "style": {
                    "width": 21.89,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 31.1,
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
                 "id": "73:699",
                 "name": "Data",
                 "style": {
                  "width": 94.0,
                  "height": 85.2,
                  "left": 443.95,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:700",
                   "name": "Text",
                   "style": {
                    "width": 21.89,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 31.1,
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
                 "id": "73:701",
                 "name": "Data",
                 "style": {
                  "width": 110.26,
                  "height": 85.2,
                  "left": 537.95,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:702",
                   "name": "Text",
                   "style": {
                    "width": 17.99,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 31.1,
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
                 "id": "73:703",
                 "name": "Data",
                 "style": {
                  "width": 169.55,
                  "height": 85.2,
                  "left": 648.21,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:704",
                   "name": "Text",
                   "style": {
                    "width": 29.14,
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
                   "text": "50%"
                  },
                  {
                   "id": "73:705",
                   "name": "Progressbar - Progress",
                   "style": {
                    "width": 149.55,
                    "height": 6.0,
                    "left": 10.0,
                    "top": 47.8,
                    "background": "rgba(255,255,255,0.047)",
                    "borderRadius": "8.0px 8.0px 8.0px 8.0px",
                    "overflow": "hidden"
                   },
                   "children": [
                    {
                     "id": "73:706",
                     "name": "Gradient",
                     "style": {
                      "width": 74.78,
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
                 "id": "73:707",
                 "name": "Data",
                 "style": {
                  "width": 196.09,
                  "height": 85.2,
                  "left": 817.76,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:708",
                   "name": "Text",
                   "style": {
                    "width": 107.21,
                    "height": 23.0,
                    "left": 10.0,
                    "top": 31.1,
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
                 "id": "73:709",
                 "name": "Data",
                 "style": {
                  "width": 125.35,
                  "height": 85.2,
                  "left": 1013.85,
                  "top": 0,
                  "borderBottom": "0.8px solid rgba(255,255,255,0.055)"
                 },
                 "children": [
                  {
                   "id": "73:710",
                   "name": "Button",
                   "style": {
                    "width": 61.29,
                    "height": 33.6,
                    "left": 10.0,
                    "top": 25.8,
                    "background": "rgba(255,255,255,0.016)",
                    "borderRadius": "22.0px 22.0px 22.0px 22.0px",
                    "border": "1.0px solid rgba(255,255,255,0.133)"
                   },
                   "kind": "action",
                   "label": "Details",
                   "context": "Details",
                   "children": [
                    {
                     "id": "73:711",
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
          }
         ]
        },
        {
         "id": "73:712",
         "name": "Section",
         "style": {
          "width": 1188.8,
          "height": 424.3,
          "left": 0,
          "top": 1056.4,
          "background": "linear-gradient(116.755deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
          "borderRadius": "18.0px 18.0px 18.0px 18.0px",
          "border": "1.0px solid rgba(255,255,255,0.094)",
          "backdropFilter": "blur(18.0px)",
          "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
         },
         "kind": "section",
         "children": [
          {
           "id": "73:713",
           "name": "Container",
           "style": {
            "width": 1139.2,
            "height": 25.5,
            "left": 24.8,
            "top": 28.4
           },
           "children": [
            {
             "id": "73:714",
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
               "id": "73:715",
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
           "id": "73:716",
           "name": "Container",
           "style": {
            "width": 1139.2,
            "height": 164.0,
            "left": 24.8,
            "top": 69.9
           },
           "children": [
            {
             "id": "73:717",
             "name": "Container",
             "style": {
              "width": 558.6,
              "height": 159.0,
              "left": 0,
              "top": 5.0
             },
             "children": [
              {
               "id": "73:718",
               "name": "Container",
               "style": {
                "width": 558.6,
                "height": 57.0,
                "left": 0,
                "top": 15.0
               },
               "children": [
                {
                 "id": "73:719",
                 "name": "Scenario Password reset alert",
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
                 "text": "Scenario\nPassword reset alert",
                 "lines": [
                  {
                   "text": "Scenario",
                   "x": 0,
                   "y": -0.0,
                   "h": 28.5
                  },
                  {
                   "text": "Password reset alert",
                   "x": 0,
                   "y": 28.5,
                   "h": 28.5
                  }
                 ]
                }
               ]
              },
              {
               "id": "73:720",
               "name": "Container",
               "style": {
                "width": 558.6,
                "height": 57.0,
                "left": 0,
                "top": 87.0
               },
               "children": [
                {
                 "id": "73:721",
                 "name": "Target group All employees",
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
                 "text": "Target group\nAll employees",
                 "lines": [
                  {
                   "text": "Target group",
                   "x": 0,
                   "y": -0.0,
                   "h": 28.5
                  },
                  {
                   "text": "All employees",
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
             "id": "73:722",
             "name": "Container",
             "style": {
              "width": 558.6,
              "height": 159.0,
              "left": 580.6,
              "top": 5.0
             },
             "children": [
              {
               "id": "73:723",
               "name": "Container",
               "style": {
                "width": 558.6,
                "height": 57.0,
                "left": 0,
                "top": 15.0
               },
               "children": [
                {
                 "id": "73:724",
                 "name": "Sending window 10 Nov 2026 — 27 Nov 2026",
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
                 "text": "Sending window\n10 Nov 2026 — 27 Nov 2026",
                 "lines": [
                  {
                   "text": "Sending window",
                   "x": 0,
                   "y": -0.0,
                   "h": 28.5
                  },
                  {
                   "text": "10 Nov 2026 — 27 Nov 2026",
                   "x": 0,
                   "y": 28.5,
                   "h": 28.5
                  }
                 ]
                }
               ]
              },
              {
               "id": "73:725",
               "name": "Container",
               "style": {
                "width": 558.6,
                "height": 57.0,
                "left": 0,
                "top": 87.0
               },
               "children": [
                {
                 "id": "73:726",
                 "name": "Follow-up module Protect your credentials",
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
                 "text": "Follow-up module\nProtect your credentials",
                 "lines": [
                  {
                   "text": "Follow-up module",
                   "x": 0,
                   "y": -0.0,
                   "h": 28.5
                  },
                  {
                   "text": "Protect your credentials",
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
           "id": "73:727",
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
             "id": "73:728",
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
     "id": "73:729",
     "name": "Footer",
     "style": {
      "width": 1203.8,
      "height": 50.8,
      "left": 0,
      "top": 1631.7,
      "borderTop": "0.8px solid rgba(255,255,255,0.094)"
     },
     "kind": "footer",
     "children": [
      {
       "id": "73:730",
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
       "id": "73:731",
       "name": "Container",
       "style": {
        "width": 244.58,
        "height": 18.0,
        "left": 959.21,
        "top": 16.8
       },
       "children": [
        {
         "id": "73:732",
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
   "id": "73:733",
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
     "id": "73:734",
     "name": "Link:margin",
     "style": {
      "width": 212.4,
      "height": 72.0,
      "left": 18.8,
      "top": 25.8
     },
     "children": [
      {
       "id": "73:735",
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
         "id": "73:736",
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
         "id": "73:737",
         "name": "Strong",
         "style": {
          "width": 122.44,
          "height": 37.0,
          "left": 53.0,
          "top": 3.5
         },
         "children": [
          {
           "id": "73:738",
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
     "id": "73:739",
     "name": "Margin",
     "style": {
      "width": 212.4,
      "height": 34.0,
      "left": 18.8,
      "top": 97.8
     },
     "children": [
      {
       "id": "73:740",
       "name": "Container",
       "style": {
        "width": 188.4,
        "height": 16.0,
        "left": 12.0,
        "top": 0
       },
       "children": [
        {
         "id": "73:741",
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
     "id": "73:742",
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
       "id": "73:743",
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
         "id": "73:744",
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
       "id": "73:745",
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
         "id": "73:746",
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
       "id": "73:747",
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
         "id": "73:748",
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
       "id": "73:749",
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
         "id": "73:750",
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
       "id": "73:751",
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
         "id": "73:752",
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
       "id": "73:753",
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
         "id": "73:754",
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
         "id": "73:755",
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
           "id": "73:756",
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
       "id": "73:757",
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
         "id": "73:758",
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
       "id": "73:759",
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
         "id": "73:760",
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
     "id": "73:761",
     "name": "Button:margin",
     "style": {
      "width": 212.4,
      "height": 71.8,
      "left": 18.8,
      "top": 552.0
     },
     "children": [
      {
       "id": "73:762",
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
         "id": "73:763",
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
 "id": 16,
 "name": "Campaigns - board - active",
 "path": "/security/campaigns/active",
 "dialog": false,
 "width": 1512.8,
 "height": 1682.1
};
export default function ActiveCampaign(props) {
  return <DesignScreen design={design} meta={meta} {...props} />;
}
