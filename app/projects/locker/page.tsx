import { Text, LocalFrame } from "../../language";
import type { Metadata } from "next";
import { projectBySlug, projectImages } from "../../project-data";
import decoupling from "../../project-assets/Smart_Locker_Decoupling.webp";
import servoCurrent from "../../project-assets/Smart_Locker_Servo_Current.webp";
import servoStateDiagram from "../../project-assets/Smart_Locker_Servo_State_Diagram.webp";
import standbyCurrent from "../../project-assets/Smart_Locker_Standby_Current.webp";
import stateDiagram from "../../project-assets/Smart_Locker_State_Diagram.webp";
import tinkercadKeypad from "../../project-assets/Smart_Locker_Tinkercad_Keypad.webp";
import tinkercadServoSwitch from "../../project-assets/Smart_Locker_Tinkercad_Servo_Switch.webp";
import { ProjectArticle, ProjectFigure } from "../project-article";
import KeypadVoltages from "./keypad-voltages.mdx";

const project = projectBySlug.locker;
const demoVideoId = "Wga2yM0pkVk";

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

export default function PersonalSmartLocker() {
  return (
    <ProjectArticle
      project={project}
      outline={[
        ["locker-controls", "Keypad input"],
        ["locker-servo", "Servo timing"],
        ["locker-power", "Power management"],
        ["locker-feedback", "Lock feedback"],
        ["locker-demo", "Circuit demo"],
        ["locker-next", "Engineering challenges"],
      ]}
      intro={
        <p><Text>{"Keshav Desai and I built this keypad-controlled locker for Virginia Tech’s ECE 2804 Integrated Design Project. The prototype drew about 70 µA in standby, which puts its estimated battery life at 357 days in power-down mode on a 600 mAh 9 V battery. Our target was three months."}</Text></p>
      }
      cover={{
        image: projectImages.smartLocker,
        alt: "Breadboard circuit connected to a 12-key keypad and servo, with a 9 V battery beside it",
        caption: "Breadboard prototype with its keypad, servo, and power supply",
      }}
      engineering={{
        id: "locker-next",
        challenges: ["The battery monitor exposed one more trade-off. A voltage divider could read the battery directly, but it drew current even while the locker slept. We ran out of time to test a switched divider. On the next build, I would measure standby current and check the shared rail after each new subsystem goes in, while it is still easy to isolate the cause of a change."],
        tools: "Tinkercad, Arduino Uno, ATmega328P, oscilloscope, multimeter",
        skills: "Low-power design, embedded state machines, PWM servo control, and bench testing",
      }}
    >
      <section className="project-section prose" aria-labelledby="locker-controls">
        <h2 id="locker-controls"><Text>{"Why one keypad input became two"}</Text></h2>
        <p><Text>{"The 12-key matrix normally uses seven I/O pins, and we had a budget of four. We first used a resistor network to give each key a distinct voltage on a single analog input. Twelve voltages on one input left too little margin between neighboring readings. I split the keypad into two groups of six, measured each key’s voltage, and used those readings to set the firmware thresholds."}</Text></p>
        <p><Text>{"The contacts also bounced when pressed and released. We sampled every 5 ms and required a stable reading for 50 ms on press and 25 ms on release. Tracking those intervals in a state machine let the main loop keep running while the contacts settled."}</Text></p>
        <KeypadVoltages />
        <ProjectFigure
          image={tinkercadKeypad}
          alt="Tinkercad diagram of an Arduino Uno with a matrix keypad, a breadboard resistor network, and a servo."
          caption="Tinkercad model of the Uno prototype. The resistor network connects the keypad to two analog inputs."
        />
      </section>
      <section className="project-section prose" aria-labelledby="locker-servo">
        <h2 id="locker-servo"><Text>{"Taking the servo timing out of the main loop"}</Text></h2>
        <p><Text>{"We first tested keypad entry, unlocking, and relocking on an Arduino Uno. That version timed servo pulses in software. The final firmware used the ATmega328P’s Timer1 to generate a steady 50 Hz signal while the main loop handled keypad input and monitored motor current. On the oscilloscope, the unlock and lock pulses measured 1.008 ms and 2.002 ms against targets of 1 ms and 2 ms."}</Text></p>
        <p><Text>{"A shunt resistor let us distinguish a jam from normal movement by looking at how long the current stayed high. We ignored the startup surge, then checked for sustained overcurrent. During the full-system test, a manually blocked servo returned to its previous position within one second."}</Text></p>
        <ProjectFigure
          image={servoCurrent}
          alt="Oscilloscope trace with a brief burst on the left and a sustained rise followed by smaller spikes on the right"
          caption="A normal move produced a brief burst of current. A blocked move drew sustained current before the servo reversed."
        />
        <ProjectFigure
          image={servoStateDiagram}
          alt="Servo state diagram with locked, moving, revert, and unlocked states."
          caption="If the servo jams while moving, the controller sends it back to the position it started from."
        />
      </section>
      <section className="project-section prose" aria-labelledby="locker-power">
        <h2 id="locker-power"><Text>{"Saving power on a shared 5 V rail"}</Text></h2>
        <p><Text>{"I moved the circuit from the Uno to a standalone ATmega328P and verified the regulated 5 V supply, keypad readings, and servo waveform before retesting the complete lock on a single 9 V battery. The microcontroller went into power-down mode after 10 seconds of inactivity, and a MOSFET cut servo power between moves."}</Text></p>
        <ProjectFigure
          image={tinkercadServoSwitch}
          alt="Tinkercad diagram of an Arduino Uno connected to a breadboard with an N-channel MOSFET and a servo."
          caption="Tinkercad model of the low-side switch. The MOSFET opens the servo’s ground path between moves."
        />
        <p><Text>{"Switching the servo on disturbed the shared 5 V rail and made keypad readings inconsistent. I added a 100 µF capacitor to supply charge during startup and a 100 nF capacitor to filter faster switching noise. That stabilized the keypad readings during servo switching."}</Text></p>
        <ProjectFigure
          image={decoupling}
          alt="Breadboard close-up showing a cylindrical electrolytic capacitor and a small yellow ceramic capacitor"
          caption="The 100 µF electrolytic and 100 nF ceramic capacitors across the 5 V rail."
        />
        <ProjectFigure
          image={standbyCurrent}
          alt="Digital multimeter displaying 0.07 mA DC"
          caption="The whole circuit drew about 0.07 mA (70 µA) in power-down mode."
        />
      </section>
      <section className="project-section prose" aria-labelledby="locker-feedback">
        <h2 id="locker-feedback"><Text>{"Making feedback match what the lock did"}</Text></h2>
        <p><Text>{"I replaced the two prototype LEDs with a piezo buzzer that could distinguish events like a successful unlock, a wrong passcode, and a lockout. We queued the confirmation tone until the servo finished moving. If the servo hit an obstruction, the firmware canceled the confirmation tone."}</Text></p>
        <p><Text>{"In the final bench test, the locker accepted all 12 keys, verified the six-digit passcode against a salted hash stored in EEPROM after a restart, and imposed a 30-second lockout after five wrong attempts."}</Text></p>
        <ProjectFigure
          image={stateDiagram}
          alt="Locker state diagram showing transitions among locked, unlocked, password setup, lockout, and sleep."
          caption="The final state diagram shows how passcode entry, failed attempts, inactivity, and the wake button move the locker between states."
        />
      </section>
      <section className="project-section" aria-labelledby="locker-demo">
        <h2 id="locker-demo">
          <a href={`https://youtu.be/${demoVideoId}`} target="_blank" rel="noopener noreferrer">
            <Text>{"Circuit demo"}</Text>
          </a>
        </h2>
        <LocalFrame
          className="project-video"
          src={`https://www.youtube-nocookie.com/embed/${demoVideoId}`}
          title="Personal Smart Locker circuit demonstration"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </section>
    </ProjectArticle>
  );
}
