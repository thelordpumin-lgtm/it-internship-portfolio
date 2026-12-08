import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';

export async function captureImage(camera) {
  const original = await camera.takePictureAsync({ quality: 0.7 });
  const longest = Math.max(original.width, original.height);
  const actions = longest > 1024 ? [{ resize: original.width >= original.height ? { width: 1024 } : { height: 1024 } }] : [];
  return manipulateAsync(original.uri, actions, { compress: 0.65, format: SaveFormat.JPEG, base64: true });
}
