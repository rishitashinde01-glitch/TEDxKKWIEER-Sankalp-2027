# TEDxKKWIEER SANKALPA — redesign asset report

Inventory completed before the visual redesign. Original Downloads files remain unchanged.

## Latest requested updates

- Slide 01 now uses the slogan **DARE TO BEGIN** / **IDEAS IGNITE. ACTION FOLLOWS.** instead of repeating the theme name already shown in the intro/reveal video.
- The user selected **2027** across displayed event-year/date references; confirm the official schedule before external promotion because the earlier supplied event date was 18 March 2026.
- The user-provided `Pasted Image.png` is copied unchanged to `public\assets\images\fort-lightning-background.png` and replaces the previous Hanuman image on Slide 04.

## Cinematic video sequence

| Sequence | Exact filename | Source | Current/target use | Verified |
|---|---|---|---|---|
| Intro (third upload) | `Stone_breaking_53c809eb_1080p.mp4` | `public\assets\videos\Stone_breaking_53c809eb_1080p.mp4` | Plays first, before all five slides. | Yes. Its matching `Stone_breaking_53c809eb_1080p-jpg-frames.zip` contains 96 1920×1080 JPEG frames. |
| Slide 01 reveal (first previously integrated) | `gemini_generated_video_9256ca63.mp4` | `public\assets\videos\gemini_generated_video_9256ca63.mp4` | Full-slide Sankalpa reveal background. | Yes. Previously integrated by the prior implementation. |
| Slide 02 background (second previously uploaded) | `Break_down_of_stones_4f9ab14a_1080p.mp4` | `public\assets\videos\Break_down_of_stones_4f9ab14a_1080p.mp4` | Full-slide purpose/storytelling background. | Yes. Previously integrated by the prior implementation. |

The two existing public video files are 6,422,563 bytes and 4,670,802 bytes respectively. The third intro file is 5,414,677 bytes. The two older files retain their exact filenames and will not be confused with the newly uploaded opening video.

The intro uses a poster taken directly from its first uploaded frame (`Stone_breaking_53c809eb_poster.jpg`). A resized JPEG derivative is served for performance; the extracted frame and MP4 originals are retained unchanged.

## Image inventory and intended mapping

| Exact filename | Source | Identified content | Redesign use |
|---|---|---|---|
| `image_1.png` | `public\assets\images\image_1.png` (Stitch ZIP: `tedxkkwieer_2026_sankalp/images/image_1.png`) | Dark red/black geometric sculpture and glass forms | Slide 05 visual depth/closing scene. |
| `image_2.png` | `public\assets\images\image_2.png` | Fort gateway with crimson light | Available thematic background, not the requested standing-person portrait. |
| `image_3.png` | `public\assets\images\image_3.png` | Sankalpa title at a stone gateway | Available Sankalpa visual/poster. |
| `image_4.png` | `public\assets\images\image_4.png` | Dark archer drawing a flaming bow; figure is a stylized silhouette | Slide 03 Dhanushbaan backdrop, clearly not a verified photograph of a standing man. |
| `image_5.png` | `public\assets\images\image_5.png` | Musicians on a stage with crimson/magenta lighting | Not reused in the new palette/slide structure. |
| `image_6.png` | `public\assets\images\image_6.png` | Speaker on a TED-style red stage | Available editorial image; not a speaker portrait or confirmed event photo. |
| `image_1.optimized.jpg` | Optimized derivative of `image_1.png` | `public\assets\images\image_1.optimized.jpg` | Slide 05 closing background. |
| `image_2.optimized.jpg` | Optimized derivative of `image_2.png` | `public\assets\images\image_2.optimized.jpg` | Slide 02 video poster. |
| `image_3.optimized.jpg` | Optimized derivative of `image_3.png` | `public\assets\images\image_3.optimized.jpg` | Slide 01 video poster. |
| `image_4.optimized.jpg` | Optimized derivative of `image_4.png` | `public\assets\images\image_4.optimized.jpg` | Slide 03 archer background. |
| `Stone_breaking_53c809eb_poster.optimized.jpg` | Resized derivative of the intro's first frame | `public\assets\images\Stone_breaking_53c809eb_poster.optimized.jpg` | Intro video poster. |
| `Gemini_Generated_Image_03d730718202c115.png` | `src\assets\originals\Gemini_Generated_Image_03d730718202c115.png` | Fort/Sankalpa artwork | Kept as supplied original; optional fallback art. |
| `Gemini_Generated_Image_1081c1dc9dfca630.png` | `src\assets\originals\Gemini_Generated_Image_1081c1dc9dfca630.png` | Red geometric X sculpture | Kept as supplied original; not needed as a replacement background. |
| `1234.webp` | `src\assets\originals\1234.webp` | Market/street photograph | Unrelated to the requested TEDx scenes; retained but not used. |
| `Pasted Image.png` | User attachment → `public\assets\images\fort-lightning-background.png` | Stone fort gateway with crimson light, smoke, and floating debris | Slide 04 replacement background. Original attachment is retained unchanged. |
| `god-hanuman-panchmukhi-wallpaper-hindu-gods-background-divyatatttva.in-rohit-anand.jpg` | `C:\Users\rishi\Downloads\god-hanuman-panchmukhi-wallpaper-hindu-gods-background-divyatatttva.in-rohit-anand.jpg` → `public\assets\images\god-hanuman-panchmukhi-wallpaper-hindu-gods-background-divyatatttva.in-rohit-anand.jpg` | Panchmukhi Hanuman artwork on a cosmic background | Retained original; no longer used on Slide 04. |

The six Stitch PNGs come from `stitch_new_project_initiative.zip`. Its screenshots/code are design references, not an existing React app.

## Missing requested content

- **Dhanushbaan standing-man photograph:** not found. The only matching visual is `image_4.png`, the stylized archer image described above.
- **Four actual speaker portraits:** not found in the project assets, and no public portrait source could be verified for the requested identities. The card image slots are ready for `public\assets\speakers\bharat-chandak.webp`, `ashish-bharatwanshi.webp`, `ankita-mehra.webp`, and `eclipse-nova.webp`. No substitute faces are used.
- **Speaker details:** the requested names and editorial descriptions are provided by the user. They are presented as editorial introductions, not credentials. The earlier Stitch mockup lists a different seven names and does not verify portraits or biographies, so it was not used as a source.
- **Ticket price, inventory, ticketing URL, payment, organizer email, official social links:** not present in the inspected project/media. Slide 04 must be a labelled booking enquiry UI and must not imply a reservation or payment.
- The previously used Hanuman artwork has no visible lightning and is retained unused after the user supplied a replacement fort background.

## Existing implementation and unwanted colour

- Existing project: React 19 + Vite 6. `vite.config.js` already uses `base: './'`; it is preserved.
- Workspace has no `.git` directory or `.github\workflows` directory, so no repository or Pages workflow exists here to preserve/verify.
- Previous `src\styles.css` used pink-adjacent `#f54b39` on an ember, a pale tan `#d7c8b2` performance section, and burgundy `#8d2923`; `image_5.png` itself has magenta lighting. These sources will not be reused in the consistent black/burgundy/gold/fire palette.
