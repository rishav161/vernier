# File Uploads

## Design & Anatomy
- **Dropzone**: Dashed `1.5px` border (`--vn-border-strong`), subtle surface tint on drag-over (`--vn-accent-subtle`), upload icon, clear instruction (`"Drag & drop files or browse"`), and accepted formats/size limit (`"PNG, JPG, PDF up to 10MB"`).
- **File Queue List**: Each item shows file-type icon or image thumbnail, filename, formatted file size (`1.4 MB`), upload progress bar (`0–100%`), status (uploading / complete / error), and remove/retry button.

## Implementation Pattern
- Wrap a visually hidden `<input type="file">` inside or triggered by a real `<button>` / `<label>` so keyboard and screen-reader users can browse files effortlessly.
- Validate file **type (MIME + extension)** and **max size** client-side immediately before upload, and revoke `URL.createObjectURL()` previews on unmount to prevent memory leaks.

## Interaction & Keyboard Model
- Dragging a file over the dropzone highlights the border; dropping adds valid files and surfaces clear inline errors for rejected files.
- **Keyboard**: `Tab` focuses the `"Choose file"` button and individual `"Remove"` / `"Retry"` buttons; `Enter`/`Space` opens the OS file picker.

## Accessibility (WCAG & ARIA)
- Progress bars: `role="progressbar"`, `aria-valuenow`, `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-label="Uploading report.pdf"`.
- Announce validation errors and upload completion via `aria-live="polite"` (or `role="alert"` for errors).
- Remove buttons: `aria-label="Remove report.pdf"`.

## Responsive Behavior
- On mobile (`< 640px`), drag-and-drop from desktop isn't primary—label the zone clearly as `"Tap to upload files"` and ensure a `>= 44px` tap target.
- Truncate long filenames (`filename-very-long...pdf`) cleanly so file size and remove buttons never wrap awkwardly or overflow.

## Edge Cases
- **Duplicate files / replacing single avatar**: Handle replace vs. append intentionally.
- **Failed upload**: Keep the file in the list with an explicit error reason and a `"Retry"` button.
- **Multi-file limit**: Enforce `maxFiles` and inform the user clearly if exceeded.
