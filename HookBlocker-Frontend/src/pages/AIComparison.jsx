import React from "react";
import { DesignScreen } from "../components/DesignScreen.jsx";

// Original Figma geometry, text and styling for this screen.
export const design = {
 "id": "73:2237",
 "name": "AI Comparison",
 "style": {
  "width": 1512.8,
  "height": 1138.45,
  "background": "linear-gradient(rgba(9,9,9,1.0), rgba(9,9,9,1.0)), rgba(255,255,255,1.0)"
 },
 "children": [
  {
   "id": "73:2238",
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
   "id": "73:2239",
   "name": "Container",
   "style": {
    "width": 1228.8,
    "height": 1138.45,
    "left": 284.0,
    "top": 0
   },
   "children": [
    {
     "id": "73:2240",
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
       "id": "73:2241",
       "name": "Paragraph",
       "style": {
        "width": 172.88,
        "height": 20.0,
        "left": 23.8,
        "top": 23.5
       },
       "children": [
        {
         "id": "73:2242",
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
         "id": "73:2243",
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
         "id": "73:2244",
         "name": "Text",
         "style": {
          "width": 84.97,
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
         "text": "AI Comparison"
        }
       ]
      },
      {
       "id": "73:2245",
       "name": "Container",
       "style": {
        "width": 90.0,
        "height": 36.0,
        "left": 1078.0,
        "top": 15.5
       },
       "children": [
        {
         "id": "73:2246",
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
           "id": "73:2247",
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
             "id": "73:2248",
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
         "id": "73:2249",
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
           "id": "73:2250",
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
     "id": "73:2251",
     "name": "Main",
     "style": {
      "width": 1228.8,
      "height": 1003.55,
      "left": 0,
      "top": 84.75
     },
     "kind": "main",
     "children": [
      {
       "id": "73:2252",
       "name": "Container",
       "style": {
        "width": 1188.8,
        "height": 935.55,
        "left": 14.0,
        "top": 30.0
       },
       "children": [
        {
         "id": "73:2253",
         "name": "Container",
         "style": {
          "width": 1188.8,
          "height": 133.2,
          "left": 0,
          "top": 0
         },
         "children": [
          {
           "id": "73:2254",
           "name": "Container",
           "style": {
            "width": 720.0,
            "height": 133.2,
            "left": 0,
            "top": 0
           },
           "children": [
            {
             "id": "73:2255",
             "name": "Container",
             "style": {
              "width": 720.0,
              "height": 19.7,
              "left": 0,
              "top": -0.7
             },
             "children": [
              {
               "id": "73:2256",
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
             "id": "73:2257",
             "name": "Heading 1",
             "style": {
              "width": 720.0,
              "height": 48.0,
              "left": 0,
              "top": 25.0
             },
             "kind": "heading",
             "level": 1,
             "children": [
              {
               "id": "73:2258",
               "name": "Text",
               "style": {
                "width": 204.74,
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
               "text": "AI Comparison"
              }
             ]
            },
            {
             "id": "73:2259",
             "name": "Container",
             "style": {
              "width": 720.0,
              "height": 54.0,
              "left": 0,
              "top": 79.1
             },
             "children": [
              {
               "id": "73:2260",
               "name": "Text",
               "style": {
                "width": 638.64,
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
               "text": "Compare ChatGPT / OpenAI, Gemini and DeepSeek on the same emails: results, response time and\nconsistency.",
               "lines": [
                {
                 "text": "Compare ChatGPT / OpenAI, Gemini and DeepSeek on the same emails: results, response time and",
                 "x": 0,
                 "y": 0,
                 "h": 26.6
                },
                {
                 "text": "consistency.",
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
           "id": "73:2261",
           "name": "Container",
           "style": {
            "width": 308.97,
            "height": 41.6,
            "left": 879.83,
            "top": 45.8
           },
           "children": [
            {
             "id": "73:2262",
             "name": "Button",
             "style": {
              "width": 156.76,
              "height": 41.6,
              "left": 0,
              "top": 0,
              "background": "rgba(255,255,255,0.016)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(255,255,255,0.133)"
             },
             "kind": "action",
             "label": "Refresh connections",
             "context": "Refresh connections Add test message",
             "children": [
              {
               "id": "73:2263",
               "name": "Text",
               "style": {
                "width": 123.16,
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
               "text": "Refresh connections"
              }
             ]
            },
            {
             "id": "73:2264",
             "name": "Button",
             "style": {
              "width": 142.21,
              "height": 41.6,
              "left": 166.76,
              "top": 0,
              "background": "rgba(255,255,255,0.016)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(255,255,255,0.133)"
             },
             "kind": "action",
             "label": "Add test message",
             "context": "Refresh connections Add test message",
             "children": [
              {
               "id": "73:2265",
               "name": "Text",
               "style": {
                "width": 108.61,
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
               "text": "Add test message"
              }
             ]
            }
           ]
          }
         ]
        },
        {
         "id": "73:2266",
         "name": "Section",
         "style": {
          "width": 1188.8,
          "height": 608.25,
          "left": 0,
          "top": 160.2,
          "background": "linear-gradient(125.017deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
          "borderRadius": "18.0px 18.0px 18.0px 18.0px",
          "border": "1.0px solid rgba(255,255,255,0.094)",
          "backdropFilter": "blur(18.0px)",
          "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
         },
         "kind": "section",
         "children": [
          {
           "id": "73:2267",
           "name": "Container",
           "style": {
            "width": 1139.2,
            "height": 25.5,
            "left": 24.8,
            "top": 24.8
           },
           "children": [
            {
             "id": "73:2268",
             "name": "Heading 2",
             "style": {
              "width": 215.93,
              "height": 26.0,
              "left": 0,
              "top": -0.55
             },
             "kind": "heading",
             "level": 2,
             "children": [
              {
               "id": "73:2269",
               "name": "Text",
               "style": {
                "width": 215.93,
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
               "text": "Choose messages & models"
              }
             ]
            }
           ]
          },
          {
           "id": "73:2270",
           "name": "Container",
           "style": {
            "width": 1139.2,
            "height": 291.31,
            "left": 24.8,
            "top": 71.3
           },
           "children": [
            {
             "id": "73:2271",
             "name": "Container",
             "style": {
              "width": 558.6,
              "height": 291.11,
              "left": 0,
              "top": 0
             },
             "children": [
              {
               "id": "73:2272",
               "name": "Heading 3",
               "style": {
                "width": 558.6,
                "height": 24.0,
                "left": 0,
                "top": 0
               },
               "kind": "heading",
               "level": 3,
               "children": [
                {
                 "id": "73:2273",
                 "name": "Messages",
                 "style": {
                  "width": 558.6,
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
                 "text": "Messages"
                }
               ]
              },
              {
               "id": "73:2274",
               "name": "Border",
               "style": {
                "width": 558.6,
                "height": 61.2,
                "left": 0,
                "top": 39.4,
                "borderTop": "0.8px solid rgba(56,35,45,1.0)",
                "borderBottom": "0.8px solid rgba(56,35,45,1.0)",
                "overflow": "hidden"
               },
               "children": [
                {
                 "id": "73:2275",
                 "name": "Container",
                 "style": {
                  "width": 558.6,
                  "height": 29.0,
                  "left": 0,
                  "top": 16.4
                 },
                 "children": [
                  {
                   "id": "73:2276",
                   "name": "No messages yet. Add a test message or wait for an employee report.",
                   "style": {
                    "width": 558.6,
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
                   "text": "No messages yet. Add a test message or wait for an employee report."
                  }
                 ]
                }
               ]
              },
              {
               "id": "73:2277",
               "name": "Small",
               "style": {
                "width": 558.6,
                "height": 22.0,
                "left": 0,
                "top": 116.0
               },
               "children": [
                {
                 "id": "73:2278",
                 "name": "0 selected · 0 model requests · Maximum 60 per run",
                 "style": {
                  "width": 558.6,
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
                 "text": "0 selected · 0 model requests · Maximum 60 per run"
                }
               ]
              }
             ]
            },
            {
             "id": "73:2279",
             "name": "Container",
             "style": {
              "width": 558.6,
              "height": 291.31,
              "left": 580.6,
              "top": 0
             },
             "children": [
              {
               "id": "73:2280",
               "name": "Heading 3",
               "style": {
                "width": 558.6,
                "height": 24.0,
                "left": 0,
                "top": 0
               },
               "kind": "heading",
               "level": 3,
               "children": [
                {
                 "id": "73:2281",
                 "name": "AI models & connection status",
                 "style": {
                  "width": 558.6,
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
                 "text": "AI models & connection status"
                }
               ]
              },
              {
               "id": "73:2282",
               "name": "Label",
               "style": {
                "width": 558.6,
                "height": 69.44,
                "left": 0,
                "top": 24.0
               },
               "children": [
                {
                 "id": "73:2283",
                 "name": "Input:margin",
                 "style": {
                  "width": 24.6,
                  "height": 23.6,
                  "left": 0,
                  "top": 22.92
                 },
                 "children": [
                  {
                   "id": "73:2284",
                   "name": "Input",
                   "style": {
                    "width": 17.6,
                    "height": 17.6,
                    "left": 4.0,
                    "top": 3.0,
                    "background": "rgba(255,255,255,1.0)",
                    "borderRadius": "2.5px 2.5px 2.5px 2.5px",
                    "border": "1.0px solid rgba(118,118,118,1.0)"
                   },
                   "kind": "input",
                   "label": "Input",
                   "value": "",
                   "inputType": "checkbox"
                  }
                 ]
                },
                {
                 "id": "73:2285",
                 "name": "Paragraph",
                 "style": {
                  "width": 122.08,
                  "height": 48.64,
                  "left": 35.8,
                  "top": 10.4
                 },
                 "children": [
                  {
                   "id": "73:2286",
                   "name": "Text",
                   "style": {
                    "width": 122.08,
                    "height": 24.0,
                    "left": 0,
                    "top": -0.8,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.4,
                    "fontWeight": 400,
                    "lineHeight": "23.0px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "ChatGPT / OpenAI"
                  },
                  {
                   "id": "73:2287",
                   "name": "Small → Model not selected",
                   "style": {
                    "width": 106.99,
                    "height": 22.0,
                    "left": 0,
                    "top": 26.84,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 12.0,
                    "fontWeight": 400,
                    "lineHeight": "21.6px",
                    "letterSpacing": 0,
                    "color": "rgba(173,143,161,1.0)"
                   },
                   "kind": "text",
                   "text": "Model not selected"
                  }
                 ]
                },
                {
                 "id": "73:2288",
                 "name": "Background+Border",
                 "style": {
                  "width": 93.51,
                  "height": 27.0,
                  "left": 169.08,
                  "top": 21.22,
                  "background": "rgba(52,35,50,1.0)",
                  "borderRadius": "13.0px 13.0px 13.0px 13.0px",
                  "border": "1.0px solid rgba(255,255,255,0.047)"
                 },
                 "children": [
                  {
                   "id": "73:2289",
                   "name": "Text",
                   "style": {
                    "width": 75.91,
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
                   "text": "Not configured"
                  }
                 ]
                }
               ]
              },
              {
               "id": "73:2290",
               "name": "Label",
               "style": {
                "width": 558.6,
                "height": 69.44,
                "left": 0,
                "top": 93.44
               },
               "children": [
                {
                 "id": "73:2291",
                 "name": "Input:margin",
                 "style": {
                  "width": 24.6,
                  "height": 23.6,
                  "left": 0,
                  "top": 22.92
                 },
                 "children": [
                  {
                   "id": "73:2292",
                   "name": "Input",
                   "style": {
                    "width": 17.6,
                    "height": 17.6,
                    "left": 4.0,
                    "top": 3.0,
                    "background": "rgba(255,255,255,1.0)",
                    "borderRadius": "2.5px 2.5px 2.5px 2.5px",
                    "border": "1.0px solid rgba(118,118,118,1.0)"
                   },
                   "kind": "input",
                   "label": "Input",
                   "value": "",
                   "inputType": "checkbox"
                  }
                 ]
                },
                {
                 "id": "73:2293",
                 "name": "Paragraph",
                 "style": {
                  "width": 106.99,
                  "height": 48.64,
                  "left": 35.8,
                  "top": 10.4
                 },
                 "children": [
                  {
                   "id": "73:2294",
                   "name": "Text",
                   "style": {
                    "width": 47.11,
                    "height": 24.0,
                    "left": 0,
                    "top": -0.8,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.4,
                    "fontWeight": 400,
                    "lineHeight": "23.0px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "Gemini"
                  },
                  {
                   "id": "73:2295",
                   "name": "Small → Model not selected",
                   "style": {
                    "width": 106.99,
                    "height": 22.0,
                    "left": 0,
                    "top": 26.84,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 12.0,
                    "fontWeight": 400,
                    "lineHeight": "21.6px",
                    "letterSpacing": 0,
                    "color": "rgba(173,143,161,1.0)"
                   },
                   "kind": "text",
                   "text": "Model not selected"
                  }
                 ]
                },
                {
                 "id": "73:2296",
                 "name": "Background+Border",
                 "style": {
                  "width": 93.51,
                  "height": 27.0,
                  "left": 153.99,
                  "top": 21.22,
                  "background": "rgba(52,35,50,1.0)",
                  "borderRadius": "13.0px 13.0px 13.0px 13.0px",
                  "border": "1.0px solid rgba(255,255,255,0.047)"
                 },
                 "children": [
                  {
                   "id": "73:2297",
                   "name": "Text",
                   "style": {
                    "width": 75.91,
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
                   "text": "Not configured"
                  }
                 ]
                }
               ]
              },
              {
               "id": "73:2298",
               "name": "Label",
               "style": {
                "width": 558.6,
                "height": 69.44,
                "left": 0,
                "top": 162.88
               },
               "children": [
                {
                 "id": "73:2299",
                 "name": "Input:margin",
                 "style": {
                  "width": 24.6,
                  "height": 23.6,
                  "left": 0,
                  "top": 22.92
                 },
                 "children": [
                  {
                   "id": "73:2300",
                   "name": "Input",
                   "style": {
                    "width": 17.6,
                    "height": 17.6,
                    "left": 4.0,
                    "top": 3.0,
                    "background": "rgba(255,255,255,1.0)",
                    "borderRadius": "2.5px 2.5px 2.5px 2.5px",
                    "border": "1.0px solid rgba(118,118,118,1.0)"
                   },
                   "kind": "input",
                   "label": "Input",
                   "value": "",
                   "inputType": "checkbox"
                  }
                 ]
                },
                {
                 "id": "73:2301",
                 "name": "Paragraph",
                 "style": {
                  "width": 106.99,
                  "height": 48.64,
                  "left": 35.8,
                  "top": 10.4
                 },
                 "children": [
                  {
                   "id": "73:2302",
                   "name": "Text",
                   "style": {
                    "width": 67.25,
                    "height": 24.0,
                    "left": 0,
                    "top": -0.8,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 14.4,
                    "fontWeight": 400,
                    "lineHeight": "23.0px",
                    "letterSpacing": 0,
                    "color": "rgba(243,234,240,1.0)"
                   },
                   "kind": "text",
                   "text": "DeepSeek"
                  },
                  {
                   "id": "73:2303",
                   "name": "Small → Model not selected",
                   "style": {
                    "width": 106.99,
                    "height": 22.0,
                    "left": 0,
                    "top": 26.83,
                    "fontFamily": "DM Sans, Arial, sans-serif",
                    "fontSize": 12.0,
                    "fontWeight": 400,
                    "lineHeight": "21.6px",
                    "letterSpacing": 0,
                    "color": "rgba(173,143,161,1.0)"
                   },
                   "kind": "text",
                   "text": "Model not selected"
                  }
                 ]
                },
                {
                 "id": "73:2304",
                 "name": "Background+Border",
                 "style": {
                  "width": 93.51,
                  "height": 27.0,
                  "left": 153.99,
                  "top": 21.22,
                  "background": "rgba(52,35,50,1.0)",
                  "borderRadius": "13.0px 13.0px 13.0px 13.0px",
                  "border": "1.0px solid rgba(255,255,255,0.047)"
                 },
                 "children": [
                  {
                   "id": "73:2305",
                   "name": "Text",
                   "style": {
                    "width": 75.91,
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
                   "text": "Not configured"
                  }
                 ]
                }
               ]
              },
              {
               "id": "73:2306",
               "name": "Container",
               "style": {
                "width": 558.6,
                "height": 43.99,
                "left": 0,
                "top": 232.32
               },
               "children": [
                {
                 "id": "73:2307",
                 "name": "AI connections are configured on the server. Refresh to check their status.",
                 "style": {
                  "width": 558.6,
                  "height": 29.0,
                  "left": 0,
                  "top": 14.99,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 15.0,
                  "fontWeight": 400,
                  "lineHeight": "28.5px",
                  "letterSpacing": 0,
                  "color": "rgba(186,163,178,1.0)"
                 },
                 "kind": "text",
                 "text": "AI connections are configured on the server. Refresh to check their status."
                }
               ]
              }
             ]
            }
           ]
          },
          {
           "id": "73:2308",
           "name": "Label",
           "style": {
            "width": 1139.2,
            "height": 76.2,
            "left": 24.8,
            "top": 380.11
           },
           "children": [
            {
             "id": "73:2309",
             "name": "Container",
             "style": {
              "width": 1139.2,
              "height": 23.0,
              "left": 0,
              "top": 0
             },
             "children": [
              {
               "id": "73:2310",
               "name": "Comparison mode",
               "style": {
                "width": 1139.2,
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
               "text": "Comparison mode"
              }
             ]
            },
            {
             "id": "73:2311",
             "name": "Options",
             "style": {
              "width": 1139.2,
              "height": 45.2,
              "left": 0,
              "top": 31.0,
              "background": "rgba(16,11,16,0.66)",
              "borderRadius": "11.0px 11.0px 11.0px 11.0px",
              "border": "1.0px solid rgba(255,255,255,0.15)",
              "overflow": "hidden"
             },
             "kind": "select",
             "label": "Comparison mode",
             "value": "Single analysis — compare models"
            }
           ]
          },
          {
           "id": "73:2314",
           "name": "Container",
           "style": {
            "width": 1139.2,
            "height": 29.0,
            "left": 24.8,
            "top": 470.31
           },
           "children": [
            {
             "id": "73:2315",
             "name": "Text",
             "style": {
              "width": 999.57,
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
             "text": "Repeated tests make additional live requests. Classification stability is measured only for complete repeated tests of the same email and model."
            }
           ]
          },
          {
           "id": "73:2316",
           "name": "Button",
           "style": {
            "width": 133.15,
            "height": 41.6,
            "left": 24.8,
            "top": 516.61,
            "background": "linear-gradient(113.211deg, rgba(150,51,81,1.0) 0%, rgba(94,20,46,1.0) 100.0%)",
            "borderRadius": "22.0px 22.0px 22.0px 22.0px",
            "border": "1.0px solid rgba(207,123,155,0.4)",
            "boxShadow": "inset 0px 1.0px 0px 1.0px rgba(237,187,212,0.13)"
           },
           "kind": "action",
           "label": "Run Comparison",
           "context": "Choose messages & models Messages No messages yet. Add a test message or wait for an employee report. 0 selected · 0 model requests · Maximum 60 per run AI models & connection status ChatGPT / OpenAI Model not selected Not configured Gemini Model not selected ",
           "children": [
            {
             "id": "73:2317",
             "name": "Text",
             "style": {
              "width": 99.55,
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
             "text": "Run Comparison"
            }
           ]
          },
          {
           "id": "73:2318",
           "name": "Text",
           "style": {
            "width": 182.45,
            "height": 24.0,
            "left": 169.15,
            "top": 524.53,
            "fontFamily": "DM Sans, Arial, sans-serif",
            "fontSize": 14.4,
            "fontWeight": 400,
            "lineHeight": "23.0px",
            "letterSpacing": 0,
            "color": "rgba(189,172,183,1.0)"
           },
           "kind": "text",
           "text": "No previous run is required."
          }
         ]
        },
        {
         "id": "73:2319",
         "name": "Section",
         "style": {
          "width": 1188.8,
          "height": 140.1,
          "left": 0,
          "top": 795.45,
          "background": "linear-gradient(99.426deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
          "borderRadius": "18.0px 18.0px 18.0px 18.0px",
          "border": "1.0px solid rgba(255,255,255,0.094)",
          "backdropFilter": "blur(18.0px)",
          "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
         },
         "kind": "section",
         "children": [
          {
           "id": "73:2320",
           "name": "Container",
           "style": {
            "width": 1139.2,
            "height": 25.5,
            "left": 24.8,
            "top": 24.8
           },
           "children": [
            {
             "id": "73:2321",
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
               "id": "73:2322",
               "name": "Comparison results",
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
               "text": "Comparison results"
              }
             ]
            }
           ]
          },
          {
           "id": "73:2323",
           "name": "Container",
           "style": {
            "width": 1139.2,
            "height": 29.0,
            "left": 24.8,
            "top": 71.3
           },
           "children": [
            {
             "id": "73:2324",
             "name": "No live comparison results yet. Choose messages and models, then run a comparison.",
             "style": {
              "width": 1139.2,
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
             "text": "No live comparison results yet. Choose messages and models, then run a comparison."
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
     "id": "73:2325",
     "name": "Footer",
     "style": {
      "width": 1203.8,
      "height": 50.8,
      "left": 0,
      "top": 1088.05,
      "borderTop": "0.8px solid rgba(255,255,255,0.094)"
     },
     "kind": "footer",
     "children": [
      {
       "id": "73:2326",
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
       "id": "73:2327",
       "name": "Container",
       "style": {
        "width": 244.58,
        "height": 18.0,
        "left": 959.21,
        "top": 16.8
       },
       "children": [
        {
         "id": "73:2328",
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
   "id": "73:2329",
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
     "id": "73:2330",
     "name": "Link:margin",
     "style": {
      "width": 212.4,
      "height": 72.0,
      "left": 18.8,
      "top": 25.8
     },
     "children": [
      {
       "id": "73:2331",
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
         "id": "73:2332",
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
         "id": "73:2333",
         "name": "Strong",
         "style": {
          "width": 122.44,
          "height": 37.0,
          "left": 53.0,
          "top": 3.5
         },
         "children": [
          {
           "id": "73:2334",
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
     "id": "73:2335",
     "name": "Margin",
     "style": {
      "width": 212.4,
      "height": 34.0,
      "left": 18.8,
      "top": 97.8
     },
     "children": [
      {
       "id": "73:2336",
       "name": "Container",
       "style": {
        "width": 188.4,
        "height": 16.0,
        "left": 12.0,
        "top": 0
       },
       "children": [
        {
         "id": "73:2337",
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
     "id": "73:2338",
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
       "id": "73:2339",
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
         "id": "73:2340",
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
       "id": "73:2341",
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
         "id": "73:2342",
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
       "id": "73:2343",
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
         "id": "73:2344",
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
       "id": "73:2345",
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
         "id": "73:2346",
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
       "id": "73:2347",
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
         "id": "73:2348",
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
       "id": "73:2349",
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
         "id": "73:2350",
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
         "id": "73:2351",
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
           "id": "73:2352",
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
       "id": "73:2353",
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
         "id": "73:2354",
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
       "id": "73:2355",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 373.8,
        "background": "linear-gradient(97.189deg, rgba(120,25,57,1.0) 0%, rgba(77,20,40,1.0) 100.0%)",
        "borderRadius": "24.0px 24.0px 24.0px 24.0px",
        "boxShadow": "inset 0px 1.0px 0px 0px rgba(234,196,210,0.1)"
       },
       "kind": "action",
       "label": "AI Comparison",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 0 Sender investigation AI Comparison Email Settings",
       "children": [
        {
         "id": "73:2356",
         "name": "Text",
         "style": {
          "width": 95.4,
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
         "text": "AI Comparison"
        }
       ]
      },
      {
       "id": "73:2357",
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
         "id": "73:2358",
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
     "id": "73:2359",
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
       "id": "73:2360",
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
 "id": 28,
 "name": "AI Comparison",
 "path": "/security/ai-comparison",
 "dialog": false,
 "width": 1512.8,
 "height": 1138.45
};
export default function AIComparison(props) {
  return <DesignScreen design={design} meta={meta} {...props} />;
}
