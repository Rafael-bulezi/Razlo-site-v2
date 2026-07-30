---
name: Cloudinary video thumbnails
description: Cloudinary URL convention for turning hosted video assets into browser-loadable poster images.
---

When a Cloudinary asset is a video, requesting it through the `image/upload` delivery path can return a 404. Use the `video/upload/so_0/...jpg` transformation to request a still frame for an `<img>` poster or hero background.

**Why:** The Razlo hero referenced a video public ID through the image delivery path, so the browser received a 404 even though the underlying asset existed.

**How to apply:** Verify the delivery resource type matches the asset (`image` vs `video`) and use `so_0` plus an image extension when deriving a poster from a video.