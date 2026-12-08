# SnapQuest AI

**AI-Powered Object Recognition and Photo Challenge Application**

Players capture photos for missions in the React Native and Expo app. A Node.js REST API sends the photos to Gemini to identify objects and check whether they match the mission requirements.

## Implementation

The capture pipeline resizes large photos while preserving the aspect ratio and prepares them as compressed JPEGs. Mission helpers prevent duplicate scoring and validate saved records against the current mission definitions.

- [Camera image processing](src/services/captureImage.js) · Captures a photo and prepares a smaller payload.
- [Mission scoring and save validation](src/utils/logic.js) · Records completed missions and recalculates scores from mission definitions.
- [Analysis progress](src/components/AnalysisProgress.js) · Shows elapsed wait time and provides an accessibility label while the server responds.

**Status** · In development. Web, iOS, and Android exports passed. Physical camera checks and live Gemini validation remain pending.
