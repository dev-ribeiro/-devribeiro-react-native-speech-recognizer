#include <jni.h>
#include "devribeiro_reactnativespeechrecognizerOnLoad.hpp"

JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* vm, void*) {
  return margelo::nitro::devribeiro_reactnativespeechrecognizer::initialize(vm);
}
