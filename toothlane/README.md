# ToothLane (Tood Lane)

A React Native and Expo photo challenge app. Players capture objects for missions, and a Node.js backend uses Gemini to identify the contents of a submitted photo.

## Implementation

The capture pipeline resizes large photos while preserving the aspect ratio and prepares them as compressed JPEGs. Mission helpers prevent duplicate scoring and validate saved records against the current mission definitions.

- [Camera image processing](src/services/captureImage.js) · Captures a photo and prepares a smaller payload.
- [Mission scoring and save validation](src/utils/logic.js) · Records completed missions and recalculates scores from mission definitions.
- [Analysis progress](src/components/AnalysisProgress.js) · Shows elapsed wait time and provides an accessibility label while the server responds.

**Status** · Web, iOS, and Android exports passed. Physical camera checks and live Gemini validation remain pending for the current development build.
