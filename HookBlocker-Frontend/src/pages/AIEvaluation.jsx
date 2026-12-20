import React from "react";
import { DesignScreen } from "../components/DesignScreen.jsx";

// Original Figma geometry, text and styling for this screen.
export const design = {
 "id": "45:5352",
 "name": "AI Evaluation - sample preview",
 "style": {
  "width": 1528.0,
  "height": 1734.55,
  "background": "linear-gradient(rgba(9,9,9,1.0), rgba(9,9,9,1.0)), rgba(255,255,255,1.0)"
 },
 "children": [
  {
   "id": "45:5353",
   "name": "Gradient",
   "style": {
    "width": 1527.8,
    "height": 685.6,
    "left": 0,
    "top": 0,
    "background": "radial-gradient(ellipse 21.153% 13.127% at 58.0% -2.625%, rgba(244,208,223,0.5) 0%, rgba(120,25,57,0.19) 40.0%, rgba(120,25,57,0.0) 78.0%), radial-gradient(ellipse 50.238% 48.133% at 58.0% -6.564%, rgba(120,25,57,0.376) 0%, rgba(120,25,57,0.0) 72.0%)"
   },
   "children": []
  },
  {
   "id": "45:5354",
   "name": "Container",
   "style": {
    "width": 1244.0,
    "height": 1734.55,
    "left": 284.0,
    "top": 0
   },
   "children": [
    {
     "id": "45:5355",
     "name": "Header",
     "style": {
      "width": 1206.8,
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
       "id": "45:5356",
       "name": "Paragraph",
       "style": {
        "width": 161.91,
        "height": 20.0,
        "left": 23.8,
        "top": 23.5
       },
       "children": [
        {
         "id": "45:5357",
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
         "id": "45:5358",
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
         "id": "45:5359",
         "name": "Text",
         "style": {
          "width": 74.0,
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
         "text": "AI Evaluation"
        }
       ]
      },
      {
       "id": "45:5360",
       "name": "Container",
       "style": {
        "width": 90.0,
        "height": 36.0,
        "left": 1093.0,
        "top": 15.5
       },
       "children": [
        {
         "id": "45:5361",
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
           "id": "45:5362",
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
             "id": "45:5363",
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
         "id": "45:5364",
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
           "id": "45:5365",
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
     "id": "45:5366",
     "name": "Main",
     "style": {
      "width": 1243.8,
      "height": 1599.15,
      "left": 0,
      "top": 85.0
     },
     "kind": "main",
     "children": [
      {
       "id": "45:5367",
       "name": "Container",
       "style": {
        "width": 1203.8,
        "height": 1531.15,
        "left": 14.0,
        "top": 30.0
       },
       "children": [
        {
         "id": "45:5368",
         "name": "Container",
         "style": {
          "width": 1203.8,
          "height": 106.6,
          "left": 0,
          "top": 0
         },
         "children": [
          {
           "id": "45:5369",
           "name": "Container",
           "style": {
            "width": 414.01,
            "height": 106.6,
            "left": 0,
            "top": 0
           },
           "children": [
            {
             "id": "45:5370",
             "name": "Container",
             "style": {
              "width": 414.01,
              "height": 19.7,
              "left": 0,
              "top": -0.7
             },
             "children": [
              {
               "id": "45:5371",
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
             "id": "45:5372",
             "name": "Heading 1",
             "style": {
              "width": 414.01,
              "height": 48.0,
              "left": 0,
              "top": 25.0
             },
             "kind": "heading",
             "level": 1,
             "children": [
              {
               "id": "45:5373",
               "name": "Text",
               "style": {
                "width": 179.23,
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
               "text": "AI Evaluation"
              }
             ]
            },
            {
             "id": "45:5374",
             "name": "Container",
             "style": {
              "width": 414.01,
              "height": 27.0,
              "left": 0,
              "top": 79.3
             },
             "children": [
              {
               "id": "45:5375",
               "name": "Text",
               "style": {
                "width": 414.01,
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
               "text": "Compare models against independently labelled test messages."
              }
             ]
            }
           ]
          },
          {
           "id": "45:5376",
           "name": "Button",
           "style": {
            "width": 165.4,
            "height": 41.6,
            "left": 1038.4,
            "top": 32.5,
            "background": "rgba(255,255,255,0.016)",
            "borderRadius": "22.0px 22.0px 22.0px 22.0px",
            "border": "1.0px solid rgba(255,255,255,0.133)"
           },
           "kind": "action",
           "label": "Add labelled message",
           "context": "HOOK BLOCKER WORKSPACE AI Evaluation Compare models against independently labelled test messages. Add labelled message",
           "children": [
            {
             "id": "45:5377",
             "name": "Text",
             "style": {
              "width": 131.8,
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
             "text": "Add labelled message"
            }
           ]
          }
         ]
        },
        {
         "id": "45:5378",
         "name": "Container",
         "style": {
          "width": 1203.8,
          "height": 114.2,
          "left": 0,
          "top": 106.6
         },
         "children": [
          {
           "id": "45:5379",
           "name": "Button",
           "style": {
            "width": 135.98,
            "height": 41.6,
            "left": 0,
            "top": 27.0,
            "background": "rgba(255,255,255,0.016)",
            "borderRadius": "22.0px 22.0px 22.0px 22.0px",
            "border": "1.0px solid rgba(255,255,255,0.133)"
           },
           "kind": "action",
           "label": "Live experiments",
           "context": "Live experiments Sample preview",
           "children": [
            {
             "id": "45:5380",
             "name": "Text",
             "style": {
              "width": 102.38,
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
             "text": "Live experiments"
            }
           ]
          },
          {
           "id": "45:5381",
           "name": "Button",
           "style": {
            "width": 128.53,
            "height": 41.6,
            "left": 145.98,
            "top": 27.0,
            "background": "linear-gradient(113.962deg, rgba(150,51,81,1.0) 0%, rgba(94,20,46,1.0) 100.0%)",
            "borderRadius": "22.0px 22.0px 22.0px 22.0px",
            "border": "1.0px solid rgba(207,123,155,0.4)",
            "boxShadow": "inset 0px 1.0px 0px 1.0px rgba(237,187,212,0.13)"
           },
           "kind": "action",
           "label": "Sample preview",
           "context": "Live experiments Sample preview",
           "children": [
            {
             "id": "45:5382",
             "name": "Text",
             "style": {
              "width": 94.93,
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
             "text": "Sample preview"
            }
           ]
          }
         ]
        },
        {
         "id": "45:5383",
         "name": "Overlay+Border",
         "style": {
          "width": 1203.8,
          "height": 58.6,
          "left": 0,
          "top": 220.3,
          "background": "rgba(57,20,39,0.4)",
          "borderRadius": "13.0px 13.0px 13.0px 13.0px",
          "border": "1.0px solid rgba(138,71,103,0.25)"
         },
         "children": [
          {
           "id": "45:5384",
           "name": "Text",
           "style": {
            "width": 366.09,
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
           "text": "Illustrative results only. Excluded from live research statistics."
          }
         ]
        },
        {
         "id": "45:5385",
         "name": "Section",
         "style": {
          "width": 1203.8,
          "height": 652.86,
          "left": 0,
          "top": 278.6,
          "background": "linear-gradient(127.99deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
          "borderRadius": "18.0px 18.0px 18.0px 18.0px",
          "border": "1.0px solid rgba(255,255,255,0.094)",
          "backdropFilter": "blur(18.0px)",
          "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
         },
         "kind": "section",
         "children": [
          {
           "id": "45:5386",
           "name": "Container",
           "style": {
            "width": 1154.2,
            "height": 25.5,
            "left": 24.8,
            "top": 24.8
           },
           "children": [
            {
             "id": "45:5387",
             "name": "Heading 2",
             "style": {
              "width": 1154.2,
              "height": 26.0,
              "left": 0,
              "top": -0.55
             },
             "kind": "heading",
             "level": 2,
             "children": [
              {
               "id": "45:5388",
               "name": "Experiment setup",
               "style": {
                "width": 1154.2,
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
               "text": "Experiment setup"
              }
             ]
            }
           ]
          },
          {
           "id": "45:5389",
           "name": "Container",
           "style": {
            "width": 1154.2,
            "height": 165.8,
            "left": 24.8,
            "top": 65.3
           },
           "children": [
            {
             "id": "45:5390",
             "name": "Label:margin",
             "style": {
              "width": 569.1,
              "height": 159.8,
              "left": 0,
              "top": 6.0
             },
             "children": [
              {
               "id": "45:5391",
               "name": "Label",
               "style": {
                "width": 569.1,
                "height": 126.8,
                "left": 0,
                "top": 18.0
               },
               "children": [
                {
                 "id": "45:5392",
                 "name": "Container",
                 "style": {
                  "width": 569.1,
                  "height": 23.0,
                  "left": 0,
                  "top": 0
                 },
                 "children": [
                  {
                   "id": "45:5393",
                   "name": "Saved run",
                   "style": {
                    "width": 569.1,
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
                   "text": "Saved run"
                  }
                 ]
                },
                {
                 "id": "45:5394",
                 "name": "Options",
                 "style": {
                  "width": 569.1,
                  "height": 45.2,
                  "left": 0,
                  "top": 31.0,
                  "background": "rgba(16,11,16,0.66)",
                  "borderRadius": "11.0px 11.0px 11.0px 11.0px",
                  "border": "1.0px solid rgba(255,255,255,0.15)",
                  "overflow": "hidden"
                 },
                 "kind": "select",
                 "label": "Saved run",
                 "value": "No run selected"
                }
               ]
              }
             ]
            },
            {
             "id": "45:5397",
             "name": "Container",
             "style": {
              "width": 569.1,
              "height": 159.8,
              "left": 585.1,
              "top": 6.0
             },
             "children": [
              {
               "id": "45:5398",
               "name": "Text",
               "style": {
                "width": 55.88,
                "height": 26.0,
                "left": 0,
                "top": 0,
                "fontFamily": "DM Sans, Arial, sans-serif",
                "fontSize": 16.0,
                "fontWeight": 600,
                "lineHeight": "25.6px",
                "letterSpacing": 0,
                "color": "rgba(243,234,240,1.0)"
               },
               "kind": "text",
               "text": "Models"
              },
              {
               "id": "45:5399",
               "name": "Label",
               "style": {
                "width": 569.1,
                "height": 44.8,
                "left": 0,
                "top": 25.8
               },
               "children": [
                {
                 "id": "45:5400",
                 "name": "Input",
                 "style": {
                  "width": 17.6,
                  "height": 17.6,
                  "left": 4.0,
                  "top": 13.6,
                  "background": "rgba(179,46,96,1.0)",
                  "borderRadius": "2.5px 2.5px 2.5px 2.5px"
                 },
                 "kind": "input",
                 "label": "openai · Sample model",
                 "value": "",
                 "inputType": "checkbox"
                },
                {
                 "id": "45:5401",
                 "name": "Text",
                 "style": {
                  "width": 150.86,
                  "height": 24.0,
                  "left": 35.8,
                  "top": 10.4,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 14.4,
                  "fontWeight": 400,
                  "lineHeight": "23.0px",
                  "letterSpacing": 0,
                  "color": "rgba(243,234,240,1.0)"
                 },
                 "kind": "text",
                 "text": "openai · Sample model"
                }
               ]
              },
              {
               "id": "45:5402",
               "name": "Label",
               "style": {
                "width": 569.1,
                "height": 44.8,
                "left": 0,
                "top": 70.4
               },
               "children": [
                {
                 "id": "45:5403",
                 "name": "Input",
                 "style": {
                  "width": 17.6,
                  "height": 17.6,
                  "left": 4.0,
                  "top": 13.6,
                  "background": "rgba(179,46,96,1.0)",
                  "borderRadius": "2.5px 2.5px 2.5px 2.5px"
                 },
                 "kind": "input",
                 "label": "anthropic · Sample model",
                 "value": "",
                 "inputType": "checkbox"
                },
                {
                 "id": "45:5404",
                 "name": "Text",
                 "style": {
                  "width": 169.89,
                  "height": 24.0,
                  "left": 35.8,
                  "top": 10.4,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 14.4,
                  "fontWeight": 400,
                  "lineHeight": "23.0px",
                  "letterSpacing": 0,
                  "color": "rgba(243,234,240,1.0)"
                 },
                 "kind": "text",
                 "text": "anthropic · Sample model"
                }
               ]
              },
              {
               "id": "45:5405",
               "name": "Label",
               "style": {
                "width": 569.1,
                "height": 44.8,
                "left": 0,
                "top": 115.0
               },
               "children": [
                {
                 "id": "45:5406",
                 "name": "Input",
                 "style": {
                  "width": 17.6,
                  "height": 17.6,
                  "left": 4.0,
                  "top": 13.6,
                  "background": "rgba(179,46,96,1.0)",
                  "borderRadius": "2.5px 2.5px 2.5px 2.5px"
                 },
                 "kind": "input",
                 "label": "gemini · Sample model",
                 "value": "",
                 "inputType": "checkbox"
                },
                {
                 "id": "45:5407",
                 "name": "Text",
                 "style": {
                  "width": 149.5,
                  "height": 24.0,
                  "left": 35.8,
                  "top": 10.4,
                  "fontFamily": "DM Sans, Arial, sans-serif",
                  "fontSize": 14.4,
                  "fontWeight": 400,
                  "lineHeight": "23.0px",
                  "letterSpacing": 0,
                  "color": "rgba(243,234,240,1.0)"
                 },
                 "kind": "text",
                 "text": "gemini · Sample model"
                }
               ]
              }
             ]
            }
           ]
          },
          {
           "id": "45:5408",
           "name": "Container",
           "style": {
            "width": 1154.2,
            "height": 29.0,
            "left": 24.8,
            "top": 246.1
           },
           "children": [
            {
             "id": "45:5409",
             "name": "Prompt: email-v1 · Same message content for every model · Test split only",
             "style": {
              "width": 1154.2,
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
             "text": "Prompt: email-v1 · Same message content for every model · Test split only"
            }
           ]
          },
          {
           "id": "45:5410",
           "name": "Border",
           "style": {
            "width": 1154.2,
            "height": 280.36,
            "left": 24.8,
            "top": 290.1,
            "borderTop": "0.8px solid rgba(56,35,45,1.0)",
            "borderBottom": "0.8px solid rgba(56,35,45,1.0)",
            "overflow": "hidden"
           },
           "children": [
            {
             "id": "45:5411",
             "name": "Label",
             "style": {
              "width": 1154.2,
              "height": 69.44,
              "left": 0,
              "top": 1.8
             },
             "children": [
              {
               "id": "45:5412",
               "name": "Input:margin",
               "style": {
                "width": 24.6,
                "height": 23.6,
                "left": 0,
                "top": 22.92
               },
               "children": [
                {
                 "id": "45:5413",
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
               "id": "45:5414",
               "name": "Paragraph",
               "style": {
                "width": 455.41,
                "height": 48.64,
                "left": 35.8,
                "top": 10.4
               },
               "children": [
                {
                 "id": "45:5415",
                 "name": "Text",
                 "style": {
                  "width": 247.91,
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
                 "text": "Urgent: verify your Microsoft account"
                },
                {
                 "id": "45:5416",
                 "name": "Small → Phishing · Test · Illustrative sample — replace with independently labelled test data",
                 "style": {
                  "width": 455.41,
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
                 "text": "Phishing · Test · Illustrative sample — replace with independently labelled test data"
                }
               ]
              }
             ]
            },
            {
             "id": "45:5417",
             "name": "Label",
             "style": {
              "width": 1154.2,
              "height": 69.44,
              "left": 0,
              "top": 71.24
             },
             "children": [
              {
               "id": "45:5418",
               "name": "Input:margin",
               "style": {
                "width": 24.6,
                "height": 23.6,
                "left": 0,
                "top": 22.92
               },
               "children": [
                {
                 "id": "45:5419",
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
               "id": "45:5420",
               "name": "Paragraph",
               "style": {
                "width": 440.98,
                "height": 48.64,
                "left": 35.8,
                "top": 10.4
               },
               "children": [
                {
                 "id": "45:5421",
                 "name": "Text",
                 "style": {
                  "width": 174.55,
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
                 "text": "Exclusive offer just for you"
                },
                {
                 "id": "45:5422",
                 "name": "Small → Spam · Test · Illustrative sample — replace with independently labelled test data",
                 "style": {
                  "width": 440.98,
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
                 "text": "Spam · Test · Illustrative sample — replace with independently labelled test data"
                }
               ]
              }
             ]
            },
            {
             "id": "45:5423",
             "name": "Label",
             "style": {
              "width": 1154.2,
              "height": 69.44,
              "left": 0,
              "top": 140.68
             },
             "children": [
              {
               "id": "45:5424",
               "name": "Input:margin",
               "style": {
                "width": 24.6,
                "height": 23.6,
                "left": 0,
                "top": 22.92
               },
               "children": [
                {
                 "id": "45:5425",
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
               "id": "45:5426",
               "name": "Paragraph",
               "style": {
                "width": 467.7,
                "height": 48.64,
                "left": 35.8,
                "top": 10.4
               },
               "children": [
                {
                 "id": "45:5427",
                 "name": "Text",
                 "style": {
                  "width": 151.23,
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
                 "text": "Weekly project update"
                },
                {
                 "id": "45:5428",
                 "name": "Small → Legitimate · Test · Illustrative sample — replace with independently labelled test data",
                 "style": {
                  "width": 467.7,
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
                 "text": "Legitimate · Test · Illustrative sample — replace with independently labelled test data"
                }
               ]
              }
             ]
            },
            {
             "id": "45:5429",
             "name": "Label",
             "style": {
              "width": 1154.2,
              "height": 69.44,
              "left": 0,
              "top": 210.12
             },
             "children": [
              {
               "id": "45:5430",
               "name": "Input:margin",
               "style": {
                "width": 24.6,
                "height": 23.6,
                "left": 0,
                "top": 22.92
               },
               "children": [
                {
                 "id": "45:5431",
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
               "id": "45:5432",
               "name": "Paragraph",
               "style": {
                "width": 455.41,
                "height": 48.64,
                "left": 35.8,
                "top": 10.4
               },
               "children": [
                {
                 "id": "45:5433",
                 "name": "Text",
                 "style": {
                  "width": 222.41,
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
                 "text": "Your invoice is ready for payment"
                },
                {
                 "id": "45:5434",
                 "name": "Small → Phishing · Test · Illustrative sample — replace with independently labelled test data",
                 "style": {
                  "width": 455.41,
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
                 "text": "Phishing · Test · Illustrative sample — replace with independently labelled test data"
                }
               ]
              }
             ]
            }
           ]
          },
          {
           "id": "45:5435",
           "name": "Button",
           "style": {
            "width": 211.78,
            "height": 42.6,
            "left": 24.8,
            "top": 585.46,
            "background": "linear-gradient(105.024deg, rgba(150,51,81,1.0) 0%, rgba(94,20,46,1.0) 100.0%)",
            "borderRadius": "22.0px 22.0px 22.0px 22.0px",
            "border": "1.0px solid rgba(207,123,155,0.4)",
            "boxShadow": "inset 0px 1.0px 0px 1.0px rgba(237,187,212,0.13)"
           },
           "kind": "action",
           "label": "Generate sample comparison",
           "context": "Experiment setup Saved run No run selected Models openai · Sample model anthropic · Sample model gemini · Sample model Prompt: email-v1 · Same message content for every model · Test split only Urgent: verify your Microsoft account Phishing · Test · Illustrativ",
           "children": [
            {
             "id": "45:5436",
             "name": "Text",
             "style": {
              "width": 178.18,
              "height": 20.0,
              "left": 16.8,
              "top": 11.8,
              "fontFamily": "DM Sans, Arial, sans-serif",
              "fontSize": 13.0,
              "fontWeight": 400,
              "lineHeight": "19.5px",
              "letterSpacing": 0,
              "textAlign": "center",
              "color": "rgba(255,255,255,1.0)"
             },
             "kind": "text",
             "text": "Generate sample comparison"
            }
           ]
          }
         ]
        },
        {
         "id": "45:5437",
         "name": "Container",
         "style": {
          "width": 1203.8,
          "height": 186.6,
          "left": 0,
          "top": 929.45
         },
         "children": [
          {
           "id": "45:5438",
           "name": "Section",
           "style": {
            "width": 291.2,
            "height": 139.0,
            "left": 0,
            "top": 25.6,
            "background": "linear-gradient(124.234deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "45:5439",
             "name": "Container",
             "style": {
              "width": 251.6,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "45:5440",
               "name": "Test messages",
               "style": {
                "width": 251.6,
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
               "text": "Test messages"
              }
             ]
            },
            {
             "id": "45:5441",
             "name": "Strong",
             "style": {
              "width": 251.6,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "45:5442",
               "name": "4",
               "style": {
                "width": 251.6,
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
             "id": "45:5443",
             "name": "Small",
             "style": {
              "width": 251.6,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "45:5444",
               "name": "Development messages excluded",
               "style": {
                "width": 251.6,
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
               "text": "Development messages excluded"
              }
             ]
            }
           ]
          },
          {
           "id": "45:5445",
           "name": "Section",
           "style": {
            "width": 291.2,
            "height": 139.0,
            "left": 304.2,
            "top": 25.6,
            "background": "linear-gradient(124.234deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "45:5446",
             "name": "Container",
             "style": {
              "width": 251.6,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "45:5447",
               "name": "Scored results",
               "style": {
                "width": 251.6,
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
               "text": "Scored results"
              }
             ]
            },
            {
             "id": "45:5448",
             "name": "Strong",
             "style": {
              "width": 251.6,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "45:5449",
               "name": "0",
               "style": {
                "width": 251.6,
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
             "id": "45:5450",
             "name": "Small",
             "style": {
              "width": 251.6,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "45:5451",
               "name": "Sample only",
               "style": {
                "width": 251.6,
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
               "text": "Sample only"
              }
             ]
            }
           ]
          },
          {
           "id": "45:5452",
           "name": "Section",
           "style": {
            "width": 291.2,
            "height": 139.0,
            "left": 608.4,
            "top": 25.6,
            "background": "linear-gradient(124.234deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "45:5453",
             "name": "Container",
             "style": {
              "width": 251.6,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "45:5454",
               "name": "Failed requests",
               "style": {
                "width": 251.6,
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
               "text": "Failed requests"
              }
             ]
            },
            {
             "id": "45:5455",
             "name": "Strong",
             "style": {
              "width": 251.6,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "45:5456",
               "name": "0",
               "style": {
                "width": 251.6,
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
             "id": "45:5457",
             "name": "Small",
             "style": {
              "width": 251.6,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "45:5458",
               "name": "Never counted as correct",
               "style": {
                "width": 251.6,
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
               "text": "Never counted as correct"
              }
             ]
            }
           ]
          },
          {
           "id": "45:5459",
           "name": "Section",
           "style": {
            "width": 291.2,
            "height": 139.0,
            "left": 912.6,
            "top": 25.6,
            "background": "linear-gradient(124.234deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
            "borderRadius": "18.0px 18.0px 18.0px 18.0px",
            "border": "1.0px solid rgba(255,255,255,0.094)",
            "backdropFilter": "blur(18.0px)",
            "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
           },
           "kind": "section",
           "children": [
            {
             "id": "45:5460",
             "name": "Container",
             "style": {
              "width": 251.6,
              "height": 20.0,
              "left": 19.8,
              "top": 19.8
             },
             "children": [
              {
               "id": "45:5461",
               "name": "Analyst discussions",
               "style": {
                "width": 251.6,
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
               "text": "Analyst discussions"
              }
             ]
            },
            {
             "id": "45:5462",
             "name": "Strong",
             "style": {
              "width": 251.6,
              "height": 50.6,
              "left": 19.8,
              "top": 43.2
             },
             "children": [
              {
               "id": "45:5463",
               "name": "0",
               "style": {
                "width": 251.6,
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
             "id": "45:5464",
             "name": "Small",
             "style": {
              "width": 251.6,
              "height": 22.0,
              "left": 19.8,
              "top": 97.2
             },
             "children": [
              {
               "id": "45:5465",
               "name": "Saved questions",
               "style": {
                "width": 251.6,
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
               "text": "Saved questions"
              }
             ]
            }
           ]
          }
         ]
        },
        {
         "id": "45:5466",
         "name": "Section",
         "style": {
          "width": 1203.8,
          "height": 206.4,
          "left": 0,
          "top": 1114.85,
          "background": "linear-gradient(103.808deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
          "borderRadius": "18.0px 18.0px 18.0px 18.0px",
          "border": "1.0px solid rgba(255,255,255,0.094)",
          "backdropFilter": "blur(18.0px)",
          "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
         },
         "kind": "section",
         "children": [
          {
           "id": "45:5467",
           "name": "Container",
           "style": {
            "width": 1154.2,
            "height": 31.6,
            "left": 24.8,
            "top": 24.8
           },
           "children": [
            {
             "id": "45:5468",
             "name": "Heading 2",
             "style": {
              "width": 292.95,
              "height": 25.5,
              "left": 0,
              "top": 3.05
             },
             "kind": "heading",
             "level": 2,
             "children": [
              {
               "id": "45:5469",
               "name": "Text",
               "style": {
                "width": 292.95,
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
               "text": "Per-message results & disagreements"
              }
             ]
            },
            {
             "id": "45:5470",
             "name": "Button",
             "style": {
              "width": 125.18,
              "height": 31.6,
              "left": 1029.02,
              "top": 0,
              "opacity": 0.45,
              "background": "rgba(255,255,255,0.016)",
              "borderRadius": "22.0px 22.0px 22.0px 22.0px",
              "border": "1.0px solid rgba(255,255,255,0.133)"
             },
             "kind": "action",
             "label": "Export results CSV",
             "context": "Per-message results & disagreements Export results CSV",
             "children": [
              {
               "id": "45:5471",
               "name": "Text",
               "style": {
                "width": 103.58,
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
               "text": "Export results CSV"
              }
             ]
            }
           ]
          },
          {
           "id": "45:5472",
           "name": "Table → Header → Row",
           "style": {
            "width": 1154.2,
            "height": 51.2,
            "left": 24.8,
            "top": 71.4,
            "overflow": "hidden"
           },
           "children": [
            {
             "id": "45:5473",
             "name": "Cell",
             "style": {
              "width": 284.45,
              "height": 45.2,
              "left": 7.495,
              "top": 6.0,
              "background": "rgba(255,255,255,0.016)"
             },
             "children": [
              {
               "id": "45:5474",
               "name": "Text",
               "style": {
                "width": 85.09,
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
               "text": "Message / date"
              }
             ]
            },
            {
             "id": "45:5475",
             "name": "Cell",
             "style": {
              "width": 146.78,
              "height": 45.2,
              "left": 291.945,
              "top": 6.0,
              "background": "rgba(255,255,255,0.016)"
             },
             "children": [
              {
               "id": "45:5476",
               "name": "Text",
               "style": {
                "width": 34.23,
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
               "text": "Model"
              }
             ]
            },
            {
             "id": "45:5477",
             "name": "Cell",
             "style": {
              "width": 205.28,
              "height": 45.2,
              "left": 438.725,
              "top": 6.0,
              "background": "rgba(255,255,255,0.016)"
             },
             "children": [
              {
               "id": "45:5478",
               "name": "Text",
               "style": {
                "width": 55.84,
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
               "text": "Reference"
              }
             ]
            },
            {
             "id": "45:5479",
             "name": "Cell",
             "style": {
              "width": 207.57,
              "height": 45.2,
              "left": 644.005,
              "top": 6.0,
              "background": "rgba(255,255,255,0.016)"
             },
             "children": [
              {
               "id": "45:5480",
               "name": "Text",
               "style": {
                "width": 56.69,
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
               "text": "Prediction"
              }
             ]
            },
            {
             "id": "45:5481",
             "name": "Cell",
             "style": {
              "width": 295.13,
              "height": 45.2,
              "left": 851.575,
              "top": 6.0,
              "background": "rgba(255,255,255,0.016)"
             },
             "children": [
              {
               "id": "45:5482",
               "name": "Text",
               "style": {
                "width": 89.01,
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
               "text": "Evidence / error"
              }
             ]
            }
           ]
          },
          {
           "id": "45:5483",
           "name": "Container",
           "style": {
            "width": 1154.2,
            "height": 29.0,
            "left": 24.8,
            "top": 137.6
           },
           "children": [
            {
             "id": "45:5484",
             "name": "No sample experiment results yet.",
             "style": {
              "width": 1154.2,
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
             "text": "No sample experiment results yet."
            }
           ]
          }
         ]
        },
        {
         "id": "45:5485",
         "name": "Section",
         "style": {
          "width": 1203.8,
          "height": 185.3,
          "left": 0,
          "top": 1346.35,
          "background": "linear-gradient(102.428deg, rgba(38,23,33,0.65) 0%, rgba(16,13,18,0.92) 100.0%)",
          "borderRadius": "18.0px 18.0px 18.0px 18.0px",
          "border": "1.0px solid rgba(255,255,255,0.094)",
          "backdropFilter": "blur(18.0px)",
          "boxShadow": "0px 12.0px 34.0px 0px rgba(0,0,0,0.133), inset 0px 1.0px 0px 1.0px rgba(242,209,230,0.043)"
         },
         "kind": "section",
         "children": [
          {
           "id": "45:5486",
           "name": "Container",
           "style": {
            "width": 1154.2,
            "height": 25.5,
            "left": 24.8,
            "top": 24.8
           },
           "children": [
            {
             "id": "45:5487",
             "name": "Heading 2",
             "style": {
              "width": 1154.2,
              "height": 26.0,
              "left": 0,
              "top": -0.55
             },
             "kind": "heading",
             "level": 2,
             "children": [
              {
               "id": "45:5488",
               "name": "Analyst review compared with AI",
               "style": {
                "width": 1154.2,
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
               "text": "Analyst review compared with AI"
              }
             ]
            }
           ]
          },
          {
           "id": "45:5489",
           "name": "Container",
           "style": {
            "width": 1154.2,
            "height": 35.0,
            "left": 24.8,
            "top": 65.3
           },
           "children": [
            {
             "id": "45:5490",
             "name": "Operational feedback, not a substitute for independently labelled test data.",
             "style": {
              "width": 1154.2,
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
             "text": "Operational feedback, not a substitute for independently labelled test data."
            }
           ]
          },
          {
           "id": "45:5491",
           "name": "Table → Header → Row",
           "style": {
            "width": 1154.2,
            "height": 45.2,
            "left": 24.8,
            "top": 115.3,
            "overflow": "hidden"
           },
           "children": [
            {
             "id": "45:5492",
             "name": "Cell",
             "style": {
              "width": 225.44,
              "height": 45.2,
              "left": 7.5,
              "top": 0,
              "background": "rgba(255,255,255,0.016)"
             },
             "children": [
              {
               "id": "45:5493",
               "name": "Text",
               "style": {
                "width": 34.22,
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
               "text": "Model"
              }
             ]
            },
            {
             "id": "45:5494",
             "name": "Cell",
             "style": {
              "width": 484.0,
              "height": 45.2,
              "left": 232.94,
              "top": 0,
              "background": "rgba(255,255,255,0.016)"
             },
             "children": [
              {
               "id": "45:5495",
               "name": "Text",
               "style": {
                "width": 96.41,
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
               "text": "Reviewed reports"
              }
             ]
            },
            {
             "id": "45:5496",
             "name": "Cell",
             "style": {
              "width": 429.76,
              "height": 45.2,
              "left": 716.94,
              "top": 0,
              "background": "rgba(255,255,255,0.016)"
             },
             "children": [
              {
               "id": "45:5497",
               "name": "Text",
               "style": {
                "width": 83.36,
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
               "text": "Disagreements"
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
     "id": "45:5498",
     "name": "Footer",
     "style": {
      "width": 1218.8,
      "height": 50.8,
      "left": 0,
      "top": 1684.15,
      "borderTop": "0.8px solid rgba(255,255,255,0.094)"
     },
     "kind": "footer",
     "children": [
      {
       "id": "45:5499",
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
       "id": "45:5500",
       "name": "Container",
       "style": {
        "width": 244.58,
        "height": 18.0,
        "left": 974.21,
        "top": 16.8
       },
       "children": [
        {
         "id": "45:5501",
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
   "id": "45:5502",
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
     "id": "45:5503",
     "name": "Link:margin",
     "style": {
      "width": 212.4,
      "height": 72.0,
      "left": 18.8,
      "top": 25.8
     },
     "children": [
      {
       "id": "45:5504",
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
         "id": "45:5505",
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
         "id": "45:5506",
         "name": "Strong",
         "style": {
          "width": 122.44,
          "height": 37.0,
          "left": 53.0,
          "top": 3.5
         },
         "children": [
          {
           "id": "45:5507",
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
     "id": "45:5508",
     "name": "Margin",
     "style": {
      "width": 212.4,
      "height": 34.0,
      "left": 18.8,
      "top": 97.8
     },
     "children": [
      {
       "id": "45:5509",
       "name": "Container",
       "style": {
        "width": 188.4,
        "height": 16.0,
        "left": 12.0,
        "top": 0
       },
       "children": [
        {
         "id": "45:5510",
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
     "id": "45:5511",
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
       "id": "45:5512",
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
         "id": "45:5513",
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
       "id": "45:5514",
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
         "id": "45:5515",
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
       "id": "45:5516",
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
         "id": "45:5517",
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
       "id": "45:5518",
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
         "id": "45:5519",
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
       "id": "45:5520",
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
         "id": "45:5521",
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
       "id": "45:5522",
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
         "id": "45:5523",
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
         "id": "45:5524",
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
           "id": "45:5525",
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
       "id": "45:5526",
       "name": "Link",
       "style": {
        "width": 212.4,
        "height": 46.4,
        "left": 0,
        "top": 320.4,
        "background": "linear-gradient(97.189deg, rgba(120,25,57,1.0) 0%, rgba(77,20,40,1.0) 100.0%)",
        "borderRadius": "24.0px 24.0px 24.0px 24.0px",
        "boxShadow": "inset 0px 1.0px 0px 0px rgba(234,196,210,0.1)"
       },
       "kind": "action",
       "label": "AI Evaluation",
       "context": "Training dashboard Employees & access Training progress Campaigns Template library AI Security Center 4 AI Evaluation Email & Integrations",
       "children": [
        {
         "id": "45:5527",
         "name": "Text",
         "style": {
          "width": 82.6,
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
         "text": "AI Evaluation"
        }
       ]
      },
      {
       "id": "45:5528",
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
         "id": "45:5529",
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
     "id": "45:5530",
     "name": "Button:margin",
     "style": {
      "width": 212.4,
      "height": 71.8,
      "left": 18.8,
      "top": 552.0
     },
     "children": [
      {
       "id": "45:5531",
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
         "id": "45:5532",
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
 "id": 3,
 "name": "AI Evaluation - sample preview",
 "path": "/security/ai-evaluation",
 "dialog": false,
 "width": 1528.0,
 "height": 1734.55
};
export default function AIEvaluation(props) {
  return <DesignScreen design={design} meta={meta} {...props} />;
}
