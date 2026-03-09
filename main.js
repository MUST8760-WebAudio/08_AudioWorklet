const audioContext = new AudioContext();
const gain = new GainNode(audioContext, {gain: 0.0625})

await audioContext.audioWorklet.addModule("./whiteNoise.js");
await audioContext.audioWorklet.addModule("./averagingLowPass.js");

const randomNoiseNode = new AudioWorkletNode(
    audioContext,
    "random-noise-processor",
);

const alp = new AudioWorkletNode(
    audioContext,
    "averaging-low-pass",
);





randomNoiseNode.connect(alp).connect(gain).connect(audioContext.destination);

document.querySelector("button").onclick = () => audioContext.resume()