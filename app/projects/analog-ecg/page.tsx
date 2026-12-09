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
import leadReference from "../../project-assets/ECG_Lead_Reference.png";
import morphologyReference from "../../project-assets/ECG_Morphology_Reference.svg";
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
  ["Differential gain at 10 Hz", "2,115 V/V"],
  ["Est. CMRR at 10 Hz", "118.5 dB"],
  ["60 Hz rejection vs. 10 Hz", "32.7 dB"],
];

const signalChain = ["Electrodes", "Instrumentation amplifier", "Band-pass filter", "Low-pass filter", "Notch filter", "ECG output"];

const measurements = [
  ["Differential-mode gain at 10 Hz", "≈2,000 V/V", "2,115 V/V"],
  ["Common-mode gain at 10 Hz", "<0.1 V/V", "0.00252 V/V"],
  ["Estimated system CMRR at 10 Hz", "—", "118.5 dB"],
  ["Standalone low-pass cutoff (−3 dB)", "40 Hz", "41.22 Hz"],
  ["Notch center frequency", "60 Hz", "60.88 Hz"],
  ["Notch quality factor", "≈0.9", "0.88"],
  ["Standalone notch attenuation at 60 Hz", "≥20 dB", "25.46 dB"],
  ["Overall upper cutoff (−3 dB relative to 10 Hz)", "≈30 Hz", "30.47 Hz"],
  ["System attenuation at 60 Hz, relative to 10 Hz", "—", "32.7 dB"],
];

export default function AnalogEcg() {
  return (
    <ProjectArticle
      project={project}
      intro={<>
        <p><Text>{"The electrical signal from a heartbeat is on the order of millivolts at the skin. For Virginia Tech’s ECE 3074 AC Circuit Design Laboratory, Vicky Ji and I built a fully analog, single-lead ECG prototype. We wanted to amplify the cardiac signal while suppressing common-mode interference and 60 Hz power-line noise. We captured a recognizable human ECG waveform."}</Text></p>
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
      outline={[
        ["ecg-architecture", "Architecture"],
        ["ecg-lab-9", "1. Amp & band-pass"],
        ["ecg-lab-10", "2. Low-pass filter"],
        ["ecg-lab-11a", "3. Notch filter"],
        ["ecg-lab-11b", "4. ECG capture"],
        ["ecg-results", "Results"],
        ["ecg-limitations", "Limitations"],
        ["ecg-debugging", "Challenges"],
        ["ecg-references", "References"],
      ]}
      engineering={{
        id: "ecg-debugging",
        challenges: [
          "During integration, a short on the breadboard kept the Analog Discovery 2 supplies from turning on. With all four stages wired together, it was hard to pinpoint the fault. That taught me to keep the wiring easy to trace and check each stage before connecting the next.",
          "When the first frequency sweep looked wrong, I went back to a single 10 Hz test and probed the input and output separately. Checking how the op-amp responded at one frequency helped me verify the measurement setup before repeating the sweep.",
        ],
        tools: "LTspice, Digilent Analog Discovery 2, WaveForms",
        skills: "Analog circuit design, active filters, instrumentation amplifiers, signal conditioning, hardware debugging, and frequency response analysis",
        lessons: (
          <section className="project-lessons" aria-labelledby="ecg-learnings">
            <h3 id="ecg-learnings"><Text>What I learned</Text></h3>
            <p><Text>{"I learned how much common-mode rejection depends on resistor ratios. Our calculation showed that a 1% resistor mismatch could produce a measurable output even with identical inputs. On the breadboard, we trimmed the resistor ratio to minimize that common-mode gain."}</Text></p>
            <p><Text>{"I learned to read cutoff frequency relative to the passband. On our full-system plot, the gain had fallen 3 dB at the upper cutoff and was still positive."}</Text></p>
          </section>
        ),
      }}
      references={
        <section className="project-section prose" aria-labelledby="ecg-references">
          <h2 id="ecg-references"><Text>References</Text></h2>
          <ol className={styles.references}>
            <li id="ecg-reference-1">
              ADInstruments. “Settings for Sampling Panels in Lt – ECG and Heart Rate.” Accessed: Dec. 9, 2026. [Online]. Available: <a href="https://www.adinstruments.com/support/documentation/settings-sampling-panels-lt-ecg-and-heart-rate">https://www.adinstruments.com/support/documentation/settings-sampling-panels-lt-ecg-and-heart-rate</a>
            </li>
            <li id="ecg-reference-2">
              A. Atkielski and atom. “SinusRhythmLabels.svg.” Wikimedia Commons. Jan. 13, 2007. Accessed: Dec. 9, 2026. [Online]. Available: <a href="https://commons.wikimedia.org/wiki/File:SinusRhythmLabels.svg">https://commons.wikimedia.org/wiki/File:SinusRhythmLabels.svg</a>
            </li>
          </ol>
        </section>
      }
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
        <p><Text>{"We built the circuit with seven LF356N op-amps on a ±5 V supply. Three formed the instrumentation amplifier, which senses the voltage difference with minimal electrode loading. We designed it for about 20 V/V of differential gain, simulated it in LTspice, and trimmed the resistor ratios on the breadboard to reduce common-mode gain."}</Text></p>
        <p><Text>{"The band-pass stage blocked DC offsets from the electrodes and added about 40 dB of gain."}</Text></p>
        <ProjectFigure image={lab9Schematic} alt="LTspice schematic showing a three-op-amp instrumentation amplifier feeding an active band-pass filter" caption="Figure 1.1: Instrumentation amplifier and band-pass schematic" />
        <ProjectFigure image={bandPassResponse} alt="WaveForms magnitude and phase sweeps of the standalone active band-pass stage" caption="Figure 1.2: Measured band-pass response" />
      </section>

      <section className="project-section prose" aria-labelledby="ecg-lab-10">
        <h2 id="ecg-lab-10"><Text>Part 2: Butterworth low-pass filter</Text></h2>
        <p><Text>{"We followed the band-pass stage with a second-order, unity-gain Butterworth filter. It rolled off higher-frequency noise while keeping the passband flat, with a design cutoff of 40 Hz."}</Text></p>
        <ProjectFigure image={frontEndSchematic} alt="LTspice schematic connecting the instrumentation amplifier, active band-pass filter, and Butterworth low-pass filter" caption="Figure 2.1. LTspice common-mode test through the low-pass stage. One source drives both amplifier inputs." />
        <ProjectFigure image={lowPassResponse} alt="Measured Butterworth low-pass magnitude rolling off near 40 Hz, with its phase response below" caption="Figure 2.2: Measured Butterworth response" />
      </section>

      <section className="project-section prose" aria-labelledby="ecg-lab-11a">
        <h2 id="ecg-lab-11a"><Text>Part 3: Twin-T notch filter and system testing</Text></h2>
        <p><Text>{"To suppress the remaining 60 Hz pickup, we matched resistors and capacitors for an active twin-T notch. We swept the notch on its own, then swept the complete circuit. The full-system result includes the roll-off from the earlier stages and uses the 10 Hz reading as its reference."}</Text></p>
        <p><Text>{"We estimated CMRR from two gain measurements at 10 Hz. For common-mode gain, we drove both inputs together. For differential gain, we grounded one input and drove the other through a 1000:1 divider, then corrected the measured gain for the divider."}</Text></p>
        <ProjectFigure image={notchSchematic} alt="LTspice schematic of the active Twin-T notch filter with two LF356N op-amps" caption="Figure 3.1: Twin-T notch schematic" />
        <ProjectFigure image={notchResponse} alt="Measured standalone notch magnitude and phase around 60 Hz" caption="Figure 3.2. Standalone notch response. Orange is the input and blue is the output." />
        <ProjectFigure image={systemResponse} alt="Measured differential-mode sweep of the complete ECG signal chain with a dip around 60 Hz" caption="Figure 3.3. Full-system sweep. Orange is the generator signal before the divider and blue is the final output." />
      </section>

      <section className="project-section prose" aria-labelledby="ecg-lab-11b">
        <h2 id="ecg-lab-11b"><Text>Part 4: Human ECG capture</Text></h2>
        <p><Text>{"We put one surface electrode on each bicep and used a calf electrode as a passive ground reference. Each lead went through a 180 kΩ resistor. By convention, Lead I measures the left-arm voltage minus the right-arm voltage."}</Text></p>
        <div className={styles.referenceFigures}>
          <ProjectFigure
            image={leadReference}
            alt="ADInstruments ECG setup with the right wrist negative, the left wrist positive, and the right lower leg connected to Earth on the Bio Amp"
            caption={<><Text>Lead I reference</Text>{" "}<a href="#ecg-reference-1" aria-label="Reference 1">[1]</a></>}
          />
          <ProjectFigure
            image={morphologyReference}
            alt="Schematic ECG with a small P wave, a sharp QRS complex, and a broad T wave"
            caption={<><Text>Reference ECG waveform</Text>{" "}<a href="#ecg-reference-2" aria-label="Reference 2">[2]</a></>}
          />
        </div>
        <p><Text>{"Our recording looks inverted compared with the reference waveform. We likely swapped the two arm leads, which would reverse the sign of the amplifier’s output."}</Text></p>
        <ProjectFigure image={electrodeInputSchematic} alt="Electrode jack interface feeding the instrumentation amplifier through three 180 kΩ resistors" caption="Figure 4.1: Electrode input schematic" />
        <ProjectFigure image={benchValidation} alt="ECG bench test with an electrode, breadboard, and WaveForms workstation" caption="Figure 4.2: ECG bench setup" />
        <p><Text>{"The amplifier output still showed interference, likely including power-line pickup. The analog filters made individual beats easier to see."}</Text></p>
        <ProjectFigure image={inputOutput} alt="WaveForms time traces comparing a noisy millivolt-scale amplifier output with the conditioned ECG" caption="Figure 4.3. Instrumentation amplifier output in orange (10 mV/div) and final ECG in blue (500 mV/div), both at 500 ms/div." />
        <p><Text>{"To see what the notch was doing on its own, we moved one probe to the low-pass output and left the other at the final output."}</Text></p>
        <ProjectFigure image={notchWaveforms} alt="WaveForms scope capture showing closely aligned ECG traces before and after the notch filter" caption="Figure 4.4. ECG immediately before the notch in orange and after it in blue. Both traces use 500 mV/div and 500 ms/div." />
        <ProjectFigure image={notchSpectrum} alt="Overlaid ECG spectra showing a smaller 60 Hz peak on the blue trace after filtering" caption="Figure 4.5. ECG spectra before the notch in orange and after it in blue, plotted from 0 to 100 Hz in dBV. The blue peak at 60 Hz is smaller." />
      </section>

      <section className="project-section prose" aria-labelledby="ecg-results">
        <h2 id="ecg-results"><Text>Experimental results</Text></h2>
        <p><Text>{"The full circuit came within 6% of our differential gain target."}</Text></p>
        <div className={`project-data-table ${styles.results}`}>
          <table aria-labelledby="ecg-results">
            <thead>
              <tr>
                <th scope="col"><Text>Parameter</Text></th>
                <th scope="col"><Text>Design target</Text></th>
                <th scope="col"><Text>Bench result</Text></th>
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

      <section className="project-section prose" aria-labelledby="ecg-limitations">
        <h2 id="ecg-limitations"><Text>Prototype limitations</Text></h2>
        <p><Text>{"The unshielded breadboard picked up interference, and even breathing could distort the trace. We tested it as a single-lead teaching prototype with limited bandwidth."}</Text></p>
        <p><Text>{"For a next revision, I would move the circuit to a shielded PCB, use isolated acquisition, and compare simultaneous recordings with a reference ECG."}</Text></p>
      </section>

    </ProjectArticle>
  );
}
