import { TimelineScene } from "@/types/timeline";
export const timelineScenes: TimelineScene[] = [
  {
    "id": "scene-1",
    "scrollRange": [
      0.0,
      0.5
    ],
    "title": "Our Nikkah",
    "date": "20 December 2026",
    "message": "Join us at Amaanath Convention Centre, Tirur, Kerala, at 11:00 AM for our Nikkah ceremony.",
    "image": {
      "src": "/couple-portrait.png",
      "alt": "Hasanuzamaan and Shabanu Yasmin at a cafe",
      "focalPoint": "center"
    },
    "motion": {
      "enter": {
        "scale": 1,
        "opacity": 1,
        "y": 0
      },
      "exit": {
        "scale": 0.8,
        "opacity": 0,
        "y": -60
      },
      "imageParallax": 50
    }
  },
  {
    "id": "scene-2",
    "scrollRange": [
      0.5,
      1.0
    ],
    "title": "Our Wedding",
    "date": "21 December 2026",
    "message": "Celebrate with us at N.K House, Kottarakoth, Thamarassery, Kozhikode, Kerala, at 11:00 AM.",
    "image": {
      "src": "/couple-portrait.png",
      "alt": "Hasanuzamaan and Shabanu Yasmin at a cafe",
      "focalPoint": "center"
    },
    "motion": {
      "enter": {
        "scale": 1,
        "opacity": 1,
        "y": 0
      },
      "exit": {
        "scale": 0.8,
        "opacity": 0,
        "y": -60
      },
      "imageParallax": 50
    }
  }
];
