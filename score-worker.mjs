import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs";

const PYODIDE_BASE = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";
let pyodide;

async function initialize() {
  pyodide = await loadPyodide({ indexURL: PYODIDE_BASE });
  const [scoringResponse, adviceResponse] = await Promise.all([
    fetch(new URL("./heat_air_stress/scoring.py", self.location.href)),
    fetch(new URL("./heat_air_stress/advice.py", self.location.href)),
  ]);
  if (!scoringResponse.ok || !adviceResponse.ok) {
    throw new Error("Could not load the project's Python scoring files from GitHub Pages.");
  }
  await pyodide.runPythonAsync(await scoringResponse.text());
  await pyodide.runPythonAsync(await adviceResponse.text());
}

const ready = initialize();
ready.then(
  () => self.postMessage({ type: "ready" }),
  (error) => self.postMessage({ type: "engine-error", message: error.message || String(error) }),
);

self.addEventListener("message", async (event) => {
  const { requestId, payload } = event.data || {};
  try {
    await ready;
    pyodide.globals.set("ecopulse_payload_json", JSON.stringify(payload));
    const result = await pyodide.runPythonAsync(`
import json
_input = json.loads(ecopulse_payload_json)
_assessment = safer_hours(_input["hourly"], _input["job"], _input["alert"])
if not _assessment["rows"]:
    raise ValueError("No complete daytime forecast hours are available for this date.")
_peak = max(_assessment["rows"], key=lambda row: (row["score"], row["heat_level"] + row["air_level"], row["heat_index_c"]))
json.dumps({"assessment": _assessment, "peak": _peak, "advice": build_advice(_peak, _input["lang"])})
`);
    self.postMessage({ type: "score-result", requestId, result: JSON.parse(result) });
  } catch (error) {
    self.postMessage({ type: "score-error", requestId, message: error.message || String(error) });
  }
});
