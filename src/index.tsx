import { NitroModules } from 'react-native-nitro-modules';
import type { ReactNativeSpeechRecognizer } from './ReactNativeSpeechRecognizer.nitro';

const ReactNativeSpeechRecognizerHybridObject =
  NitroModules.createHybridObject<ReactNativeSpeechRecognizer>(
    'ReactNativeSpeechRecognizer'
  );

export function multiply(a: number, b: number): number {
  return ReactNativeSpeechRecognizerHybridObject.multiply(a, b);
}
