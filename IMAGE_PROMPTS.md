# Images still needed for the website

The site already uses the four real pictures of the gym. Seven more places on
the page are **image slots**: each one shows a real gym picture (or stays
hidden) until a file with the right name is added.

The table below lists every slot with its file name and size. To see the
empty trainer cards on the page, run `npm run dev`, or open the live site with
`?slots` on the end of the address (`https://thestrengthclub.in/?slots`).

## How to add an image

1. Save the image into `src/assets/generated/` using the **exact file name** from the table (`.jpg`, `.jpeg`, `.png` or `.webp`).
2. Run `npm run build` and upload the new `dist` folder.

Nothing else needs editing. A slot switches to the new image as soon as the file exists.

| File name           | Size (px)   | Shape | Where it appears                          | Until it is added      |
| ------------------- | ----------- | ----- | ----------------------------------------- | ---------------------- |
| `training-general`  | 1200 × 1500 | 4:5   | Training section, "General training"      | Real strength-floor photo |
| `training-personal` | 1200 × 1500 | 4:5   | Training section, "Personal training"     | Real studio photo      |
| `detail-weights`    | 1200 × 1500 | 4:5   | "The gym" section, beside the intro text  | Real free-weights photo |
| `join-banner`       | 2400 × 1200 | 2:1   | Background of the "Come and see the floor" band | Real free-weights photo |
| `trainer-1`         | 900 × 1200  | 3:4   | Coaching team, first card                 | Section stays hidden   |
| `trainer-2`         | 900 × 1200  | 3:4   | Coaching team, second card                | Section stays hidden   |
| `trainer-3`         | 900 × 1200  | 3:4   | Coaching team, third card                 | Section stays hidden   |

Keep each file under about 400 KB (JPG quality 80, or WebP).

### A note on the trainer pictures

Real photographs of the actual trainers are the right choice here: a visitor
who sees a face under "The coaching team" will expect to meet that person. The
sizes above work for real photos too (phone photos are fine: portrait, chest
up, plain or gym background). Add each trainer's name and role in
`src/content/site.ts` under `trainers`. The prompt below includes portrait
slots because they were asked for; if generated portraits are used, treat them
as temporary.

---

## Prompt for the image agent

Copy everything in the box below and give it to the image agent. If the tool
accepts reference images, attach the four files in `assets-source/`
(`gym-image-1.png` to `gym-image-4.png`) so the new images match the real gym.

```text
You are creating seven images for the website of The Strength Club, a gym in
Sakinaka, Mumbai. They will sit next to existing pictures of the gym, so they
must look like they were taken in the same room by the same photographer.

THE GYM (match this in every image)
- Large indoor gym floor. Matte black open ceiling with white hexagon-shaped
  LED light fixtures. Exposed ventilation ducts painted green.
- Floor of square rubber tiles in a black and mid-grey checkerboard.
- Mid-grey walls. Black equipment with small red details. Chrome dumbbells on
  long black racks. Black adjustable benches.
- One area has a strip of green artificial turf, wall bars, a hanging heavy
  bag and exercise balls.
- Light: even, cool-white overhead light, soft shadows, no coloured gels, no
  lens flare, no haze or smoke.
- Colour: neutral greys and blacks, slightly warm overall. No teal-and-orange
  grading, no HDR look, no heavy vignette.

STYLE (all images)
- Photorealistic, like a professional interior or editorial sports photograph.
  35mm to 50mm lens look, natural depth of field, sharp focus on the subject.
- People are Indian adults who look like ordinary gym members and trainers in
  Mumbai: natural skin texture, realistic and varied body types, no
  bodybuilder-magazine physiques, no oiled skin, no forced smiles.
- Clothing is plain: black, charcoal or grey training wear with NO logos, NO
  text and NO brand marks.
- Absolutely no text, lettering, signage, watermarks, logos or UI anywhere in
  the image. No brand names on equipment.
- Hands, fingers, faces and equipment must be anatomically and mechanically
  correct. Barbells are straight, plates are round, cables go somewhere.
- Do not add anything the room does not have: no windows with skylines, no
  neon signs, no mirrors with reflections of people who are not in the scene.

DELIVER THESE SEVEN FILES (exact names and pixel sizes; JPG quality 80 or
WebP; under 400 KB each)

1. training-general.jpg  -  1200 x 1500 (portrait, 4:5)
   A member training alone on the strength floor: a woman in her late
   twenties doing a barbell back squat inside a power rack, seen from a
   three-quarter side angle, mid-movement, looking ahead and not at the
   camera. Racks and the checkerboard floor behind her, slightly out of
   focus. Keep her in the middle third of the frame; the image is cropped
   wider on tablets.

2. training-personal.jpg  -  1200 x 1500 (portrait, 4:5)
   A one-to-one session: a male trainer in a plain black t-shirt stands
   beside a male member in his thirties who is lying on a bench doing a
   dumbbell press. The trainer's hands are close to the member's elbows,
   spotting him, and he is watching the movement. Calm, focused, no posing
   for the camera. Dumbbell rack behind them. Keep both people in the middle
   third of the frame.

3. detail-weights.jpg  -  1200 x 1500 (portrait, 4:5)
   A close detail with no people: a row of chrome and black dumbbells on
   their rack, seen at an angle so the row runs away into soft focus. Front
   dumbbells sharp. Dark background, checkerboard floor just visible at the
   bottom edge.

4. join-banner.jpg  -  2400 x 1200 (wide, 2:1)
   A wide view across the gym floor in the evening with three or four members
   training in the distance, small in the frame. IMPORTANT: white website
   text sits over the LEFT HALF of this image, so the left half must be dark
   and quiet (floor, racks in shadow) and all people and brighter areas must
   be in the RIGHT HALF. Overall darker than the other images.

5. trainer-1.jpg  -  900 x 1200 (portrait, 3:4)
   Portrait of a male trainer in his early thirties, short hair, light
   stubble, plain black t-shirt, arms relaxed at his sides. Chest-up framing,
   eyes about one third down from the top, looking at the camera with a
   relaxed, confident expression. Gym floor behind him, well out of focus.

6. trainer-2.jpg  -  900 x 1200 (portrait, 3:4)
   Portrait of a female trainer in her late twenties, hair tied back, plain
   charcoal training top. Same framing, same distance, same light and same
   out-of-focus background as trainer-1 so the three portraits look like one
   set.

7. trainer-3.jpg  -  900 x 1200 (portrait, 3:4)
   Portrait of a male trainer in his forties, athletic build, short greying
   hair, plain grey t-shirt. Same framing, distance, light and background as
   trainer-1 and trainer-2.

WHEN THE IMAGES ARE READY
Save all seven files, with exactly the names above, into the folder
src/assets/generated/ of the website project. Do not rename, resize or edit
any other file. Then run "npm run build" in the project folder and check the
page: each image should appear in its place with no stretching.
```
