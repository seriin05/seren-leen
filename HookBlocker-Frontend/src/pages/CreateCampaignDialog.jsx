import React from "react";
import { DesignScreen } from "../components/DesignScreen.jsx";

// Original Figma geometry, text and styling for this screen.
export const design = {
 "id": "73:260",
 "name": "Dialog - Create campaign",
 "style": {
  "width": 570.0,
  "height": 1441.0,
  "background": "linear-gradient(142.226deg, rgba(42,21,37,0.97) 0%, rgba(16,11,16,0.99) 100.0%)",
  "borderRadius": "23.0px 23.0px 23.0px 23.0px",
  "border": "1.0px solid rgba(213,148,191,0.19)",
  "boxShadow": "0px 30.0px 100.0px 0px rgba(0,0,0,0.533)",
  "overflow": "hidden"
 },
 "children": [
  {
   "id": "73:261",
   "name": "Container",
   "style": {
    "width": 497.2,
    "height": 33.0,
    "left": 28.8,
    "top": 28.8
   },
   "children": [
    {
     "id": "73:262",
     "name": "Heading 2",
     "style": {
      "width": 176.19,
      "height": 33.0,
      "left": 0,
      "top": 0
     },
     "kind": "heading",
     "level": 2,
     "children": [
      {
       "id": "73:263",
       "name": "Text",
       "style": {
        "width": 176.19,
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
       "text": "Create campaign"
      }
     ]
    },
    {
     "id": "73:264",
     "name": "Button - Close dialog",
     "style": {
      "width": 15.4,
      "height": 28.0,
      "left": 481.8,
      "top": 2.5
     },
     "kind": "action",
     "label": "Close dialog",
     "context": "Create campaign ×",
     "children": [
      {
       "id": "73:265",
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
   "id": "73:266",
   "name": "Form",
   "style": {
    "width": 497.2,
    "height": 1333.64,
    "left": 28.8,
    "top": 83.8
   },
   "kind": "form",
   "children": [
    {
     "id": "73:267",
     "name": "Label",
     "style": {
      "width": 497.2,
      "height": 77.6,
      "left": 0,
      "top": 0
     },
     "children": [
      {
       "id": "73:268",
       "name": "Container",
       "style": {
        "width": 497.2,
        "height": 23.0,
        "left": 0,
        "top": 0
       },
       "children": [
        {
         "id": "73:269",
         "name": "Campaign name",
         "style": {
          "width": 497.2,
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
         "text": "Campaign name"
        }
       ]
      },
      {
       "id": "73:270",
       "name": "Input",
       "style": {
        "width": 497.2,
        "height": 46.6,
        "left": 0,
        "top": 31.0,
        "background": "rgba(16,11,16,0.66)",
        "borderRadius": "11.0px 11.0px 11.0px 11.0px",
        "border": "1.0px solid rgba(255,255,255,0.15)",
        "overflow": "hidden"
       },
       "kind": "input",
       "label": "Campaign name",
       "value": "",
       "inputType": "text"
      }
     ]
    },
    {
     "id": "73:271",
     "name": "Container",
     "style": {
      "width": 497.2,
      "height": 124.2,
      "left": 0,
      "top": 77.6
     },
     "children": [
      {
       "id": "73:272",
       "name": "Label:margin",
       "style": {
        "width": 240.6,
        "height": 109.21,
        "left": 0,
        "top": 14.99
       },
       "children": [
        {
         "id": "73:273",
         "name": "Label",
         "style": {
          "width": 240.6,
          "height": 76.21,
          "left": 0,
          "top": 18.0
         },
         "children": [
          {
           "id": "73:274",
           "name": "Container",
           "style": {
            "width": 240.6,
            "height": 23.0,
            "left": 0,
            "top": 0
           },
           "children": [
            {
             "id": "73:275",
             "name": "Target group",
             "style": {
              "width": 240.6,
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
             "text": "Target group"
            }
           ]
          },
          {
           "id": "73:276",
           "name": "Options",
           "style": {
            "width": 240.6,
            "height": 45.2,
            "left": 0,
            "top": 31.01,
            "background": "rgba(16,11,16,0.66)",
            "borderRadius": "11.0px 11.0px 11.0px 11.0px",
            "border": "1.0px solid rgba(255,255,255,0.15)",
            "overflow": "hidden"
           },
           "kind": "select",
           "label": "Target group",
           "value": "All employees"
          }
         ]
        }
       ]
      },
      {
       "id": "73:279",
       "name": "Label:margin",
       "style": {
        "width": 240.6,
        "height": 109.21,
        "left": 256.6,
        "top": 14.99
       },
       "children": [
        {
         "id": "73:280",
         "name": "Label",
         "style": {
          "width": 240.6,
          "height": 76.21,
          "left": 0,
          "top": 18.0
         },
         "children": [
          {
           "id": "73:281",
           "name": "Container",
           "style": {
            "width": 240.6,
            "height": 23.0,
            "left": 0,
            "top": 0
           },
           "children": [
            {
             "id": "73:282",
             "name": "Start from a template",
             "style": {
              "width": 240.6,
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
             "text": "Start from a template"
            }
           ]
          },
          {
           "id": "73:283",
           "name": "Options",
           "style": {
            "width": 240.6,
            "height": 45.2,
            "left": 0,
            "top": 31.01,
            "background": "rgba(16,11,16,0.66)",
            "borderRadius": "11.0px 11.0px 11.0px 11.0px",
            "border": "1.0px solid rgba(255,255,255,0.15)",
            "overflow": "hidden"
           },
           "kind": "select",
           "label": "Start from a template",
           "value": "Write a new email"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "id": "73:286",
     "name": "Label",
     "style": {
      "width": 497.2,
      "height": 95.61,
      "left": 0,
      "top": 201.8
     },
     "children": [
      {
       "id": "73:287",
       "name": "Container",
       "style": {
        "width": 497.2,
        "height": 23.0,
        "left": 0,
        "top": 18.0
       },
       "children": [
        {
         "id": "73:288",
         "name": "Sender display name",
         "style": {
          "width": 497.2,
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
       "id": "73:289",
       "name": "Input",
       "style": {
        "width": 497.2,
        "height": 46.6,
        "left": 0,
        "top": 49.01,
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
     "id": "73:290",
     "name": "Label",
     "style": {
      "width": 497.2,
      "height": 96.01,
      "left": 0,
      "top": 297.41
     },
     "children": [
      {
       "id": "73:291",
       "name": "Container",
       "style": {
        "width": 497.2,
        "height": 23.0,
        "left": 0,
        "top": 18.0
       },
       "children": [
        {
         "id": "73:292",
         "name": "Simulation sender address (verified domain)",
         "style": {
          "width": 497.2,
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
         "text": "Simulation sender address (verified domain)"
        }
       ]
      },
      {
       "id": "73:293",
       "name": "Input",
       "style": {
        "width": 497.2,
        "height": 47.0,
        "left": 0,
        "top": 49.01,
        "background": "rgba(16,11,16,0.66)",
        "borderRadius": "11.0px 11.0px 11.0px 11.0px",
        "border": "1.0px solid rgba(255,255,255,0.15)",
        "overflow": "hidden"
       },
       "kind": "input",
       "label": "Simulation sender address (verified domain)",
       "value": "notifications@your-simulation-domain.com",
       "inputType": "text"
      }
     ]
    },
    {
     "id": "73:296",
     "name": "Label",
     "style": {
      "width": 497.2,
      "height": 95.6,
      "left": 0,
      "top": 393.42
     },
     "children": [
      {
       "id": "73:297",
       "name": "Container",
       "style": {
        "width": 497.2,
        "height": 23.0,
        "left": 0,
        "top": 18.01
       },
       "children": [
        {
         "id": "73:298",
         "name": "Email subject",
         "style": {
          "width": 497.2,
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
         "text": "Email subject"
        }
       ]
      },
      {
       "id": "73:299",
       "name": "Input",
       "style": {
        "width": 497.2,
        "height": 46.6,
        "left": 0,
        "top": 49.0,
        "background": "rgba(16,11,16,0.66)",
        "borderRadius": "11.0px 11.0px 11.0px 11.0px",
        "border": "1.0px solid rgba(255,255,255,0.15)",
        "overflow": "hidden"
       },
       "kind": "input",
       "label": "Email subject",
       "value": "",
       "inputType": "text"
      }
     ]
    },
    {
     "id": "73:300",
     "name": "Label",
     "style": {
      "width": 497.2,
      "height": 228.8,
      "left": 0,
      "top": 489.02
     },
     "children": [
      {
       "id": "73:301",
       "name": "Container",
       "style": {
        "width": 497.2,
        "height": 23.0,
        "left": 0,
        "top": 18.0
       },
       "children": [
        {
         "id": "73:302",
         "name": "Email content",
         "style": {
          "width": 497.2,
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
         "text": "Email content"
        }
       ]
      },
      {
       "id": "73:303",
       "name": "Textarea",
       "style": {
        "width": 497.2,
        "height": 172.6,
        "left": 0,
        "top": 48.99,
        "background": "rgba(16,11,16,0.66)",
        "borderRadius": "11.0px 11.0px 11.0px 11.0px",
        "border": "1.0px solid rgba(255,255,255,0.15)",
        "overflow": "hidden"
       },
       "kind": "textarea",
       "label": "Email content",
       "value": ""
      }
     ]
    },
    {
     "id": "73:304",
     "name": "Container",
     "style": {
      "width": 497.2,
      "height": 72.0,
      "left": 0,
      "top": 717.82
     },
     "children": [
      {
       "id": "73:305",
       "name": "Use {{simulation_link}} for the safe simulation link. The sending address uses your verified domain.",
       "style": {
        "width": 497.2,
        "height": 57.0,
        "left": 0,
        "top": 15.0,
        "fontFamily": "DM Sans, Arial, sans-serif",
        "fontSize": 15.0,
        "fontWeight": 400,
        "lineHeight": "28.5px",
        "letterSpacing": 0,
        "color": "rgba(189,172,183,1.0)"
       },
       "kind": "text",
       "text": "Use {{simulation_link}} for the safe simulation link. The sending address\nuses your verified domain.",
       "lines": [
        {
         "text": "Use {{simulation_link}} for the safe simulation link. The sending address",
         "x": 0,
         "y": -0.0,
         "h": 28.5
        },
        {
         "text": "uses your verified domain.",
         "x": 0,
         "y": 28.5,
         "h": 28.5
        }
       ]
      }
     ]
    },
    {
     "id": "73:306",
     "name": "Container",
     "style": {
      "width": 497.2,
      "height": 127.6,
      "left": 0,
      "top": 789.82
     },
     "children": [
      {
       "id": "73:307",
       "name": "Label:margin",
       "style": {
        "width": 240.6,
        "height": 112.6,
        "left": 0,
        "top": 15.0
       },
       "children": [
        {
         "id": "73:308",
         "name": "Label",
         "style": {
          "width": 240.6,
          "height": 79.6,
          "left": 0,
          "top": 18.0
         },
         "children": [
          {
           "id": "73:309",
           "name": "Container",
           "style": {
            "width": 240.6,
            "height": 23.0,
            "left": 0,
            "top": 0
           },
           "children": [
            {
             "id": "73:310",
             "name": "Sending window starts",
             "style": {
              "width": 240.6,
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
             "text": "Sending window starts"
            }
           ]
          },
          {
           "id": "73:311",
           "name": "Input",
           "style": {
            "width": 240.6,
            "height": 48.6,
            "left": 0,
            "top": 31.0,
            "background": "rgba(16,11,16,0.66)",
            "borderRadius": "11.0px 11.0px 11.0px 11.0px",
            "border": "1.0px solid rgba(255,255,255,0.15)",
            "overflow": "hidden"
           },
           "kind": "input",
           "label": "Sending window starts",
           "value": "12 / 19 / 2026",
           "inputType": "date"
          }
         ]
        }
       ]
      },
      {
       "id": "73:322",
       "name": "Label:margin",
       "style": {
        "width": 240.6,
        "height": 112.6,
        "left": 256.6,
        "top": 15.0
       },
       "children": [
        {
         "id": "73:323",
         "name": "Label",
         "style": {
          "width": 240.6,
          "height": 79.6,
          "left": 0,
          "top": 18.0
         },
         "children": [
          {
           "id": "73:324",
           "name": "Container",
           "style": {
            "width": 240.6,
            "height": 23.0,
            "left": 0,
            "top": 0
           },
           "children": [
            {
             "id": "73:325",
             "name": "Sending window ends",
             "style": {
              "width": 240.6,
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
             "text": "Sending window ends"
            }
           ]
          },
          {
           "id": "73:326",
           "name": "Input",
           "style": {
            "width": 240.6,
            "height": 48.6,
            "left": 0,
            "top": 31.0,
            "background": "rgba(16,11,16,0.66)",
            "borderRadius": "11.0px 11.0px 11.0px 11.0px",
            "border": "1.0px solid rgba(255,255,255,0.15)",
            "overflow": "hidden"
           },
           "kind": "input",
           "label": "Sending window ends",
           "value": "12 / 19 / 2026",
           "inputType": "date"
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "id": "73:337",
     "name": "Label",
     "style": {
      "width": 497.2,
      "height": 44.8,
      "left": 0,
      "top": 917.42
     },
     "children": [
      {
       "id": "73:338",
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
       "label": "Randomize send times within the window",
       "value": "",
       "inputType": "checkbox"
      },
      {
       "id": "73:339",
       "name": "Text",
       "style": {
        "width": 275.46,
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
       "text": "Randomize send times within the window"
      }
     ]
    },
    {
     "id": "73:340",
     "name": "Label",
     "style": {
      "width": 497.2,
      "height": 94.21,
      "left": 0,
      "top": 962.22
     },
     "children": [
      {
       "id": "73:341",
       "name": "Container",
       "style": {
        "width": 497.2,
        "height": 23.0,
        "left": 0,
        "top": 18.01
       },
       "children": [
        {
         "id": "73:342",
         "name": "Follow-up training",
         "style": {
          "width": 497.2,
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
         "text": "Follow-up training"
        }
       ]
      },
      {
       "id": "73:343",
       "name": "Options",
       "style": {
        "width": 497.2,
        "height": 45.2,
        "left": 0,
        "top": 49.01,
        "background": "rgba(16,11,16,0.66)",
        "borderRadius": "11.0px 11.0px 11.0px 11.0px",
        "border": "1.0px solid rgba(255,255,255,0.15)",
        "overflow": "hidden"
       },
       "kind": "select",
       "label": "Follow-up training",
       "value": "No automatic follow-up"
      }
     ]
    },
    {
     "id": "73:346",
     "name": "Label",
     "style": {
      "width": 497.2,
      "height": 59.8,
      "left": 0,
      "top": 1056.43
     },
     "children": [
      {
       "id": "73:347",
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
       "label": "Save this email as a reusable template",
       "value": "",
       "inputType": "checkbox"
      },
      {
       "id": "73:348",
       "name": "Text",
       "style": {
        "width": 254.21,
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
       "text": "Save this email as a reusable template"
      }
     ]
    },
    {
     "id": "73:349",
     "name": "Label",
     "style": {
      "width": 497.2,
      "height": 94.2,
      "left": 0,
      "top": 1116.23
     },
     "children": [
      {
       "id": "73:350",
       "name": "Container",
       "style": {
        "width": 497.2,
        "height": 23.0,
        "left": 0,
        "top": 17.99
       },
       "children": [
        {
         "id": "73:351",
         "name": "Save or send",
         "style": {
          "width": 497.2,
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
         "text": "Save or send"
        }
       ]
      },
      {
       "id": "73:352",
       "name": "Options",
       "style": {
        "width": 497.2,
        "height": 45.2,
        "left": 0,
        "top": 49.0,
        "background": "rgba(16,11,16,0.66)",
        "borderRadius": "11.0px 11.0px 11.0px 11.0px",
        "border": "1.0px solid rgba(255,255,255,0.15)",
        "overflow": "hidden"
       },
       "kind": "select",
       "label": "Save or send",
       "value": "Save draft — do not send"
      }
     ]
    },
    {
     "id": "73:355",
     "name": "Container",
     "style": {
      "width": 497.2,
      "height": 56.61,
      "left": 0,
      "top": 1210.43
     },
     "children": [
      {
       "id": "73:356",
       "name": "Button",
       "style": {
        "width": 115.36,
        "height": 41.6,
        "left": 0,
        "top": 15.01,
        "background": "rgba(255,255,255,0.016)",
        "borderRadius": "22.0px 22.0px 22.0px 22.0px",
        "border": "1.0px solid rgba(255,255,255,0.133)"
       },
       "kind": "action",
       "label": "Preview email",
       "context": "Preview email Send test to my email",
       "children": [
        {
         "id": "73:357",
         "name": "Text",
         "style": {
          "width": 81.76,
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
         "text": "Preview email"
        }
       ]
      },
      {
       "id": "73:358",
       "name": "Button",
       "style": {
        "width": 164.9,
        "height": 41.6,
        "left": 125.36,
        "top": 15.01,
        "background": "rgba(255,255,255,0.016)",
        "borderRadius": "22.0px 22.0px 22.0px 22.0px",
        "border": "1.0px solid rgba(255,255,255,0.133)"
       },
       "kind": "action",
       "label": "Send test to my email",
       "context": "Preview email Send test to my email",
       "children": [
        {
         "id": "73:359",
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
     "id": "73:360",
     "name": "Container",
     "style": {
      "width": 497.2,
      "height": 66.6,
      "left": 0,
      "top": 1267.04
     },
     "children": [
      {
       "id": "73:361",
       "name": "Button",
       "style": {
        "width": 75.18,
        "height": 41.6,
        "left": 317.14,
        "top": 25.0,
        "background": "rgba(255,255,255,0.016)",
        "borderRadius": "22.0px 22.0px 22.0px 22.0px",
        "border": "1.0px solid rgba(255,255,255,0.133)"
       },
       "kind": "action",
       "label": "Cancel",
       "context": "Cancel Save draft",
       "children": [
        {
         "id": "73:362",
         "name": "Text",
         "style": {
          "width": 41.58,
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
         "text": "Cancel"
        }
       ]
      },
      {
       "id": "73:363",
       "name": "Button",
       "style": {
        "width": 94.89,
        "height": 41.6,
        "left": 402.31,
        "top": 25.0,
        "background": "linear-gradient(121.161deg, rgba(150,51,81,1.0) 0%, rgba(94,20,46,1.0) 100.0%)",
        "borderRadius": "22.0px 22.0px 22.0px 22.0px",
        "border": "1.0px solid rgba(207,123,155,0.4)",
        "boxShadow": "inset 0px 1.0px 0px 1.0px rgba(237,187,212,0.13)"
       },
       "kind": "action",
       "label": "Save draft",
       "context": "Cancel Save draft",
       "children": [
        {
         "id": "73:364",
         "name": "Text",
         "style": {
          "width": 61.29,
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
         "text": "Save draft"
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
 "id": 14,
 "name": "Dialog - Create campaign",
 "path": "/dialogs/create-campaign",
 "dialog": true,
 "width": 570.0,
 "height": 1441.0
};
export default function CreateCampaignDialog(props) {
  return <DesignScreen design={design} meta={meta} {...props} />;
}
