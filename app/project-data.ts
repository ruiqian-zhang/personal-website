import wirelessPowerCircuit from "./generated-images/Wireless_Power_Circuit.webp";
import wirelessPowerSmall from "./generated-images/Wireless_Power_Circuit-420.webp";
import wirelessPowerLarge from "./generated-images/Wireless_Power_Circuit-840.webp";
import tobyCad from "./generated-images/Toby_CAD.webp";
import tobyPrototype from "./generated-images/Toby_Prototype.webp";
import tobySmall from "./generated-images/Toby_CAD-420.webp";
import tobyLarge from "./generated-images/Toby_CAD-840.webp";
import layout from "./generated-images/MePad_Layout.webp";
import matrix from "./generated-images/MePad_Matrix.webp";
import schematic from "./generated-images/MePad_Schematic.webp";
import placement from "./generated-images/MePad_PCB_Day2.webp";
import routing from "./generated-images/MePad_PCB_Day3.webp";
import revisedRouting from "./generated-images/MePad_PCB_Day4.webp";
import cameraHubTop from "./generated-images/Camera_Hub_Top.webp";
import cameraHubBottom from "./generated-images/Camera_Hub_Bottom.webp";
import developmentBoardTop from "./generated-images/STC89C52RC_Top.webp";
import developmentBoardBottom from "./generated-images/STC89C52RC_Bottom.webp";
import smartLocker from "./generated-images/Smart_Locker.webp";
import revisedRoutingSmall from "./generated-images/MePad_PCB_Day4-420.webp";
import revisedRoutingLarge from "./generated-images/MePad_PCB_Day4-840.webp";
import cameraHubSmall from "./generated-images/Camera_Hub_Top-420.webp";
import cameraHubLarge from "./generated-images/Camera_Hub_Top-840.webp";
import developmentBoardSmall from "./generated-images/STC89C52RC_Top_2D-420.webp";
import developmentBoardLarge from "./generated-images/STC89C52RC_Top_2D-840.webp";
import smartLockerSmall from "./generated-images/Smart_Locker-420.webp";
import smartLockerLarge from "./generated-images/Smart_Locker-840.webp";
import ecgBreadboardSmall from "./generated-images/ECG_Breadboard-420.webp";
import ecgBreadboardLarge from "./generated-images/ECG_Breadboard-840.webp";
import stargazerSmall from "./generated-images/Stargazer_Gallery-420.webp";
import stargazerLarge from "./generated-images/Stargazer_Gallery-840.webp";
import rosuSmall from "./generated-images/Rosu_Selector-420.webp";
import rosuLarge from "./generated-images/Rosu_Selector-840.webp";

export const projectImages = { wirelessPowerCircuit, tobyCad, tobyPrototype, layout, matrix, schematic, placement, routing, revisedRouting, cameraHubTop, cameraHubBottom, developmentBoardTop, developmentBoardBottom, smartLocker };

export const projectBySlug = {
  rosu: {
    slug: "rosu",
    title: "rosu!",
    description: "An osu!-style menu for browsing my projects and playing beatmaps.",
    caption: "An osu!-style menu for browsing my projects and playing beatmaps.",
    date: "2026-12-17",
    dateLabel: "Dec 17, 2026",
    image: rosuSmall,
    image2x: rosuLarge,
    imageAlt: "rosu! project selector with a list of projects and beatmaps beside details for the selected project",
  },
  "ecg": {
    slug: "ecg",
    title: "Analog Electrocardiogram (ECG) System",
    description: "Low-noise biomedical signal acquisition and analog signal conditioning",
    caption: "A breadboard ECG front end with 2,115 V/V gain and 60 Hz power-line rejection.",
    date: "2026-10",
    dateLabel: "Oct 2026",
    endDate: { date: "2026-12", label: "Dec 2026" },
    image: ecgBreadboardSmall,
    image2x: ecgBreadboardLarge,
    imageAlt: "Assembled analog ECG breadboard with electrode leads",
  },
  "wpt": {
    slug: "wpt",
    title: "Series–Series Wireless Power Transfer",
    description: "Work in progress at CPES on a wireless auxiliary supply for gate drivers and sensors.",
    caption: "Work in progress at CPES on a wireless auxiliary supply for gate drivers and sensors.",
    date: "2026-09",
    dateLabel: "Sep 2026",
    image: wirelessPowerSmall,
    image2x: wirelessPowerLarge,
    imageAlt: "Schematic showing a full-bridge inverter, two magnetically coupled coils, and a diode rectifier feeding a load",
    containThumbnail: true,
  },
  toby: {
    slug: "toby",
    title: "TOBY: Wheeled Bipedal Robot",
    description: "Electronics for a wheeled-legged robot prototype built at Cal Hacks 13.0.",
    caption: "A wheeled-legged robot prototype built at Cal Hacks.",
    date: "2026-10",
    dateLabel: "Oct 2026",
    image: tobySmall,
    image2x: tobyLarge,
    imageAlt: "TOBY wheeled-legged robot CAD rendering",
  },
  stargazer: {
    slug: "stargazer",
    title: "Project Stargazer",
    description: "A mission control dashboard built for NASA’s Artemis II mission.",
    caption: "A dashboard for following Artemis II streams, mission milestones, and updates.",
    date: "2026-04",
    dateLabel: "Apr 2026",
    image: stargazerSmall,
    image2x: stargazerLarge,
    imageAlt: "Project Stargazer in the Gallery layout, with four mission replays beside the weather, timeline, and crew panels",
  },
  locker: {
    slug: "locker",
    title: "Personal Smart Locker",
    description: "An ATmega328P locker powered by a 9 V battery, built for ECE 2804 Integrated Design Project at Virginia Tech.",
    caption: "A keypad-controlled locker powered by a single 9 V battery.",
    date: "2026-02",
    dateLabel: "Feb 2026",
    endDate: { date: "2026-05", label: "May 2026" },
    image: smartLockerSmall,
    image2x: smartLockerLarge,
    imageAlt: "Breadboard prototype with a keypad, servo, and 9 V battery",
  },
  mepad: {
    slug: "mepad",
    title: "MePad V1",
    description: "A custom programmable USB macro keypad, from layout and switch matrix to firmware and PCB design.",
    caption: "A programmable USB macro keypad.",
    date: "2026-01-03",
    dateLabel: "Jan 3, 2026",
    image: revisedRoutingSmall,
    image2x: revisedRoutingLarge,
    imageAlt: "Updated PCB layout with changed microcontroller placement and traces",
  },
  "camera-hub": {
    slug: "camera-hub",
    title: "Robot Camera Hub",
    description: "A two-layer USB 2.0 hub PCB with four ports and onboard power regulation for an autonomous robot’s camera array.",
    caption: "A four-port USB 2.0 hub for an autonomous robot’s cameras.",
    date: "2025-03",
    dateLabel: "Mar 2025",
    image: cameraHubSmall,
    image2x: cameraHubLarge,
    imageAlt: "Top copper layer of the camera hub PCB, shown in red",
  },
  "mcu-board": {
    slug: "mcu-board",
    title: "51-pin Microcontroller Board",
    description: "A two-layer development board for the STC89C52RC microcontroller, designed in EasyEDA and hand-soldered.",
    caption: "My first printed circuit board, designed and hand-soldered.",
    date: "2025-02",
    dateLabel: "Feb 2025",
    endDate: { date: "2025-03", label: "Mar 2025" },
    image: developmentBoardSmall,
    image2x: developmentBoardLarge,
    imageAlt: "Top of the STC89C52RC board showing the microcontroller footprint and labeled pin headers",
  },
};

export const projects = Object.values(projectBySlug);
