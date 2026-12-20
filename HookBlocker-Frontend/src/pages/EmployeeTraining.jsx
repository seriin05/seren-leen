import React from "react";
import { DesignScreen } from "../components/DesignScreen.jsx";

// Original Figma geometry, text and styling for this screen.
export const design = {
 "id": "76:345",
 "name": "My training",
 "style": {
  "width": 1536.0,
  "height": 673.6,
  "background": "linear-gradient(rgba(9,9,9,1.0), rgba(9,9,9,1.0)), rgba(255,255,255,1.0)"
 },
 "children": [
  {
   "id": "76:346",
   "name": "Gradient",
   "style": {
    "width": 1536.0,
    "height": 673.6,
    "left": 0,
    "top": 0,
    "background": "radial-gradient(ellipse 20.833% 13.361% at 58.0% -2.672%, rgba(244,208,223,0.5) 0%, rgba(120,25,57,0.19) 40.0%, rgba(120,25,57,0.0) 78.0%), radial-gradient(ellipse 49.479% 48.99% at 58.0% -6.681%, rgba(120,25,57,0.376) 0%, rgba(120,25,57,0.0) 72.0%)"
   },
   "children": []
  },
  {
   "id": "76:347",
   "name": "Container",
   "style": {
    "width": 1252.0,
    "height": 668.0,
    "left": 284.0,
    "top": 0
   },
   "children": [
    {
     "id": "76:348",
     "name": "Header",
     "style": {
      "width": 1215.0,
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
       "id": "76:349",
       "name": "Paragraph",
       "style": {
        "width": 154.32,
        "height": 20.0,
        "left": 23.8,
        "top": 23.5
       },
       "children": [
        {
         "id": "76:350",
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
         "id": "76:351",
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
         "id": "76:352",
         "name": "Text",
         "style": {
          "width": 66.41,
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
         "text": "My Training"
        }
       ]
      },
      {
       "id": "76:353",
       "name": "Container",
       "style": {
        "width": 90.0,
        "height": 36.0,
        "left": 1101.2,
        "top": 15.5
       },
       "children": [
        {
         "id": "76:354",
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
           "id": "76:355",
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
             "id": "76:356",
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
         "id": "76:357",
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
           "id": "76:358",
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
     "id": "76:359",
     "name": "Main",
     "style": {
      "width": 1252.0,
      "height": 532.6,
      "left": 0,
      "top": 85.0
     },
     "kind": "main",
     "children": [
      {
       "id": "76:360",
       "name": "Container",
       "style": {
        "width": 1212.0,
        "height": 321.7,
        "left": 14.0,
        "top": 30.0
       },
       "children": [
        {
         "id": "76:361",
         "name": "Container",
         "style": {
          "width": 1212.0,
          "height": 106.6,
          "left": 0,
          "top": 0
         },
         "children": [
          {
           "id": "76:362",
           "name": "Container",
           "style": {
            "width": 427.61,
            "height": 106.7,
            "left": 0,
            "top": -0.4
           },
           "children": [
            {
             "id": "76:363",
             "name": "Container",
             "style": {
              "width": 427.61,
              "height": 19.7,
              "left": 0,
              "top": 0
             },
             "children": [
              {
               "id": "76:364",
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
             "id": "76:365",
             "name": "Heading 1",
             "style": {
              "width": 427.61,
              "height": 48.0,
              "left": 0,
              "top": 25.7
             },
             "kind": "heading",
             "level": 1,
             "children": [
              {
               "id": "76:366",
               "name": "Text",
               "style": {
                "width": 156.06,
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
               "text": "My training"
              }
             ]
            },
            {
             "id": "76:367",
             "name": "Container",
             "style": {
              "width": 427.61,
              "height": 27.0,
              "left": 0,
              "top": 79.7
             },
             "children": [
              {
               "id": "76:368",
               "name": "Text",
               "style": {
                "width": 427.61,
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
               "text": "Every module, with learning progress and completion in one place."
              }
             ]
            }
           ]
          }
         ]
        },
        {
         "id": "76:369",
         "name": "Input - Search training",
         "style": {
          "width": 520.0,
          "height": 47.0,
          "left": 0,
          "top": 133.6,
          "background": "rgba(16,11,16,0.66)",
          "borderRadius": "11.0px 11.0px 11.0px 11.0px",
          "border": "1.0px solid rgba(255,255,255,0.15)",
          "overflow": "hidden"
         },
         "kind": "input",
         "label": "HOOK BLOCKER WORKSPACE My training Every module, with learning progress and completion in one place.",
         "value": "Find a training module or topic…",
         "inputType": "search"
        },
        {
         "id": "76:372",
         "name": "Heading 3",
         "style": {
          "width": 1176.0,
          "height": 26.0,
          "left": 18.0,
          "top": 260.6
         },
         "kind": "heading",
         "level": 3,
         "children": [
          {
           "id": "76:373",
           "name": "Text",
           "style": {
            "width": 196.96,
            "height": 26.0,
            "left": 489.52,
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
           "text": "No training assigned yet."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "id": "76:374",
     "name": "Footer",
     "style": {
      "width": 1227.0,
      "height": 50.8,
      "left": 0,
      "top": 617.6,
      "borderTop": "0.8px solid rgba(255,255,255,0.094)"
     },
     "kind": "footer",
     "children": [
      {
       "id": "76:375",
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
       "id": "76:376",
       "name": "Container",
       "style": {
        "width": 244.57,
        "height": 18.0,
        "left": 982.43,
        "top": 16.8
       },
       "children": [
        {
         "id": "76:377",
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
   "id": "76:378",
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
     "id": "76:379",
     "name": "Link:margin",
     "style": {
      "width": 212.4,
      "height": 72.0,
      "left": 18.8,
      "top": 25.8
     },
     "children": [
      {
       "id": "76:380",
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
         "id": "76:381",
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
         "id": "76:382",
         "name": "Strong",
         "style": {
          "width": 122.44,
          "height": 37.0,
          "left": 53.0,
          "top": 3.5
         },
         "children": [
          {
           "id": "76:383",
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
     "id": "76:384",
     "name": "Margin",
     "style": {
      "width": 212.4,
      "height": 34.0,
      "left": 18.8,
      "top": 97.8
     },
     "children": [
      {
       "id": "76:385",
       "name": "Container",
       "style": {
        "width": 188.4,
        "height": 16.0,
        "left": 12.0,
        "top": 0
       },
       "children": [
        {
         "id": "76:386",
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
     "id": "76:387",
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
       "id": "76:388",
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
         "id": "76:389",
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
       "id": "76:390",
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
         "id": "76:391",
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
       "id": "76:392",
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
         "id": "76:393",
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
       "id": "76:394",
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
       "label": "My training",
       "context": "My dashboard Email Security Sender results My training",
       "children": [
        {
         "id": "76:395",
         "name": "Text",
         "style": {
          "width": 72.18,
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
         "text": "My training"
        }
       ]
      }
     ]
    },
    {
     "id": "76:396",
     "name": "Button:margin",
     "style": {
      "width": 212.4,
      "height": 273.4,
      "left": 18.8,
      "top": 338.4
     },
     "children": [
      {
       "id": "76:397",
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
         "id": "76:398",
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
 "id": 30,
 "name": "My training",
 "path": "/employee/training",
 "dialog": false,
 "width": 1536.0,
 "height": 673.6
};
export default function EmployeeTraining(props) {
  return <DesignScreen design={design} meta={meta} {...props} />;
}
