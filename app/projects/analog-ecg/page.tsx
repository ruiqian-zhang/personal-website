import type { Metadata } from "next";
import breadboard from "../../generated-images/ECG_Breadboard.webp";
import benchValidation from "../../generated-images/ECG_Bench_Validation.webp";
import inputOutput from "../../generated-images/ECG_Input_Output.webp";
import notchWaveforms from "../../generated-images/ECG_Notch_Waveforms.webp";
import notchSpectrum from "../../generated-images/ECG_Notch_Spectrum.webp";
import lab9Schematic from "../../generated-images/ECG_Instrumentation_Schematic.webp";
import bandPassResponse from "../../generated-images/ECG_Band_Pass_Response.webp";
import frontEndSchematic from "../../generated-images/ECG_Front_End_Schematic.webp";
import lowPassResponse from "../../generated-images/ECG_Low_Pass_Response.webp";
import notchSchematic from "../../generated-images/ECG_Notch_Schematic.webp";
import notchResponse from "../../generated-images/ECG_Notch_Response.webp";
import systemResponse from "../../generated-images/ECG_System_Response.webp";
import electrodeInputSchematic from "../../generated-images/ECG_Electrode_Input_Schematic.webp";
import { Text } from "../../language";
import { projectBySlug } from "../../project-data";
import { ProjectArticle, ProjectFigure } from "../project-article";
import styles from "./page.module.css";

const project = projectBySlug["analog-ecg"];

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

const metrics = [
  ["Differential-mode gain", "2,115 V/V"],
  ["Estimated system CMRR at 10 Hz", "118.5 dB"],
  ["60 Hz attenuation relative to passband", "32.7 dB"],
];

const signalChain = ["Electrodes", "Instrumentation amplifier", "Band-pass filter", "Low-pass filter", "Notch filter", "ECG output"];

const measurements = [
  ["Differential-mode gain", "2,000 V/V", "2,115 V/V"],
  ["Common-mode gain at 10 Hz", "≤0.1 V/V", "0.002516 V/V"],
  ["Low-pass cutoff frequency", "40 Hz", "41.22 Hz"],
  ["Notch center frequency", "60 Hz", "60.876 Hz"],
  ["Notch quality factor", "0.9", "0.882"],
  ["Standalone notch attenuation at 60 Hz", "≥20 dB", "25.46 dB"],
  ["Overall upper cutoff frequency", "≈30 Hz", "30.47 Hz"],
];

export default function AnalogEcg() {
  return (
    <ProjectArticle
      project={project}
      intro={<>
        <p><Text>{"A heartbeat produces a signal on the order of millivolts. For Virginia Tech’s ECE 3074 AC Circuit Design Laboratory, Vicky Ji and I built a fully analog ECG prototype. Our objective was to amplify the cardiac signal while suppressing common-mode noise and 60 Hz power-line interference. We captured a recognizable human ECG waveform and measured 32.7 dB of attenuation at 60 Hz relative to the passband."}</Text></p>
        <dl className={styles.metrics}>
          {metrics.map(([label, value]) => (
            <div key={label}>
              <dt><Text>{label}</Text></dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </>}
      cover={{ image: breadboard, alt: project.imageAlt, caption: "Completed ECG breadboard" }}
      engineering={{
        id: "ecg-debugging",
        challenges: [
          "During integration, a short on the breadboard kept the Analog Discovery 2 supplies from turning on. With all four stages wired together, it was hard to pinpoint the fault. That taught me to keep the wiring easy to trace and check each stage before connecting the next.",
          "When the first frequency sweep looked wrong, I went back to a single 10 Hz test and probed the input and output separately. Checking how the op-amp responded at one frequency helped me verify the measurement setup before repeating the sweep.",
        ],
        tools: "LTspice, Digilent Analog Discovery 2, WaveForms",
        skills: "Analog circuit design, active filters, instrumentation amplifiers, signal conditioning, hardware debugging, and frequency response analysis",
      }}
    >
      <section className="project-section" aria-labelledby="ecg-architecture">
        <h2 id="ecg-architecture"><Text>System architecture</Text></h2>
        <ol className={styles.chain} role="list">
          {signalChain.map((stage, index) => (
            <li key={stage}>
              {index > 0 && <span aria-hidden="true" className={styles.connector} />}
              <span className={styles.stage}><Text>{stage}</Text></span>
            </li>
          ))}
        </ol>
      </section>

      <section className="project-section prose" aria-labelledby="ecg-lab-9">
        <h2 id="ecg-lab-9"><Text>Part 1: Instrumentation amplifier and band-pass filter</Text></h2>
        <p><Text>{"We started with an instrumentation amplifier built from three LF356N op-amps to provide high input impedance and differential gain. We calculated resistor values, simulated the circuit in LTspice, and trimmed the breadboard amplifier to minimize common-mode gain."}</Text></p>
        <p><Text>{"The active band-pass stage added a measured 40.35 dB of passband gain. We characterized it on its own before connecting it to the amplifier."}</Text></p>
        <ProjectFigure image={lab9Schematic} alt="LTspice schematic showing a three-op-amp instrumentation amplifier feeding an active band-pass filter" caption="Figure 1.1: Instrumentation amplifier and band-pass schematic" />
        <ProjectFigure image={bandPassResponse} alt="WaveForms magnitude and phase sweeps of the standalone active band-pass stage" caption="Figure 1.2: Measured band-pass response" />
      </section>

      <section className="project-section prose" aria-labelledby="ecg-lab-10">
        <h2 id="ecg-lab-10"><Text>Part 2: Butterworth low-pass filter</Text></h2>
        <p><Text>{"We added a second-order unity-gain Butterworth stage with a 40 Hz design cutoff. The standalone filter measured 41.22 Hz at −3 dB. We then cascaded it with the instrumentation amplifier and band-pass filter to check the response before adding the notch."}</Text></p>
        <ProjectFigure image={frontEndSchematic} alt="LTspice schematic connecting the instrumentation amplifier, active band-pass filter, and Butterworth low-pass filter" caption="Figure 2.1: LTspice schematic through the low-pass stage" />
        <ProjectFigure image={lowPassResponse} alt="Measured Butterworth low-pass magnitude rolling off near 40 Hz, with its phase response below" caption="Figure 2.2: Measured Butterworth response" />
      </section>

      <section className="project-section prose" aria-labelledby="ecg-lab-11a">
        <h2 id="ecg-lab-11a"><Text>Part 3: Twin-T notch filter and system testing</Text></h2>
        <p><Text>{"We measured and matched resistors and capacitors for the active Twin-T notch. It centered at 60.876 Hz and attenuated 60 Hz by 25.46 dB on its own. Once cascaded with the other stages, the full chain attenuated 60 Hz by 32.7 dB relative to its passband and had a 30.47 Hz upper cutoff."}</Text></p>
        <p><Text>{"We used a Digilent Analog Discovery 2 and WaveForms for bench characterization. For common-mode gain, we drove both inputs with the same signal. For differential gain, we drove one input through a 1000:1 divider and grounded the other. We corrected the differential gain for the input divider before estimating the system CMRR of 118.5 dB at 10 Hz."}</Text></p>
        <ProjectFigure image={notchSchematic} alt="LTspice schematic of the active Twin-T notch filter with two LF356N op-amps" caption="Figure 3.1: Twin-T notch schematic" />
        <ProjectFigure image={notchResponse} alt="Measured standalone notch magnitude and phase around 60 Hz" caption="Figure 3.2: Measured standalone notch response" />
        <ProjectFigure image={systemResponse} alt="Measured differential-mode sweep of the complete ECG signal chain with a dip around 60 Hz" caption="Figure 3.3: Measured full-chain response" />
      </section>

      <section className="project-section prose" aria-labelledby="ecg-lab-11b">
        <h2 id="ecg-lab-11b"><Text>Part 4: Human ECG validation</Text></h2>
        <p><Text>{"With the full chain on the breadboard, we captured human ECG waveforms. We compared the instrumentation amplifier and final outputs in the time domain, then probed both sides of the notch to isolate its effect. The spectrum showed a smaller 60 Hz peak after the notch."}</Text></p>
        <ProjectFigure image={electrodeInputSchematic} alt="Electrode jack interface feeding the instrumentation amplifier through three 180 kΩ resistors" caption="Figure 4.1: Electrode input schematic" />
        <ProjectFigure image={benchValidation} alt="ECG bench test with an electrode, breadboard, and WaveForms workstation" caption="Figure 4.2: ECG bench setup" />
        <ProjectFigure image={inputOutput} alt="WaveForms time traces comparing a noisy millivolt-scale amplifier output with the conditioned ECG" caption="Figure 4.3: Amplifier output (orange) and final ECG (blue)" />
        <ProjectFigure image={notchWaveforms} alt="WaveForms scope capture showing closely aligned ECG traces before and after the notch filter" caption="Figure 4.4: ECG before and after the notch" />
        <ProjectFigure image={notchSpectrum} alt="Overlaid ECG spectra showing a smaller 60 Hz peak on the blue trace after filtering" caption="Figure 4.5: Spectrum before (orange) and after (blue) the notch" />
      </section>

      <section className="project-section prose" aria-labelledby="ecg-results">
        <h2 id="ecg-results"><Text>Experimental results</Text></h2>
        <p><Text>{"Differential gain came within 6% of target. Individual filter cutoff and center frequencies were within about 3% of their targets."}</Text></p>
        <div className={`project-data-table ${styles.results}`}>
          <table aria-labelledby="ecg-results">
            <thead>
              <tr>
                <th scope="col"><Text>Parameter</Text></th>
                <th scope="col"><Text>Design target</Text></th>
                <th scope="col"><Text>Measured</Text></th>
              </tr>
            </thead>
            <tbody>
              {measurements.map(([parameter, target, measured]) => (
                <tr key={parameter}>
                  <th scope="row"><Text>{parameter}</Text></th>
                  <td>{target}</td>
                  <td>{measured}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="project-section prose" aria-labelledby="ecg-learnings">
        <h2 id="ecg-learnings"><Text>What I learned</Text></h2>
        <p><Text>{"I learned how much common-mode rejection depends on resistor ratios. Our calculation showed that a 1% resistor mismatch could produce a measurable output even with identical inputs. On the breadboard, we trimmed the resistor ratio to minimize that common-mode gain."}</Text></p>
        <p><Text>{"I learned to read cutoff frequency relative to the measured passband. On our full-chain plot, the upper cutoff was 3 dB below the passband peak while the plotted gain was still positive. Comparing the ECG traces and spectra on either side of the notch showed that the 60 Hz peak dropped while the heartbeat waveform remained recognizable."}</Text></p>
      </section>
    </ProjectArticle>
  );
}
