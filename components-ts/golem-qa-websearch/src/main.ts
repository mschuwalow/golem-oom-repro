import {
  BaseAgent,
  agent,
} from '@golemcloud/golem-ts-sdk';
import { transcribeMany } from 'golem:stt/transcription@1.0.0';
import { readFileSync } from "node:fs";

@agent()
class TranscriptionAgent extends BaseAgent {
  async run(): Promise<string> {
    const response = transcribeMany(
      [
        // {
        //   requestId: "transcribe-jfk-mp3",
        //   audio: new Uint8Array(readFileSync("/data/samples/jfk.mp3")),
        //   config: {
        //     format: "mp3",
        //     sampleRate: undefined,
        //     channels: undefined
        //   },
        //   options: undefined,
        // },
        {
          requestId: "transcribe-mm1-wav",
          audio: new Uint8Array(readFileSync("/data/samples/mm1.wav")),
          config: {
            format: "wav",
            sampleRate: undefined,
            channels: undefined
          },
          options: undefined,
        }
      ])

    return JSON.stringify(response)
  }
}
