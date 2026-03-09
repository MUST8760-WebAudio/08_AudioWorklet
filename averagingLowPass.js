// random-noise-processor.js
class AveragingLowPass extends AudioWorkletProcessor {

    constructor(){
        super()
        this.previousSample = 0.;
    }
    process(inputs, outputs, parameters) {
        const input = inputs[0]
        const output = outputs[0];


        for(let channel = 0; channel < output.length; channel++){
            const inputChannel = input[channel];
            const outputChannel = output[channel];
            for (let i = 0; i < outputChannel.length; i++) {
                const sample = inputChannel ? inputChannel[i] : 0;
                outputChannel[i] = 0.5 * (sample + this.previousSample);
                this.previousSample = sample


            }
        }

        return true;
    }
}

registerProcessor("averaging-low-pass", AveragingLowPass);