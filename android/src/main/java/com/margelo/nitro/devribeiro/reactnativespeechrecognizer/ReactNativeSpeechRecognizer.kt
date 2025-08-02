package com.margelo.nitro.devribeiro.reactnativespeechrecognizer
  
import com.facebook.proguard.annotations.DoNotStrip

@DoNotStrip
class ReactNativeSpeechRecognizer : HybridReactNativeSpeechRecognizerSpec() {
  override fun multiply(a: Double, b: Double): Double {
    return a * b
  }
}
