# The pictures of the truck card

The truck, bins, pavement and fir are modelled in `model.py` and rendered with [Mitsuba 3](https://mitsuba-renderer.org). To render them again:

```bash
pip install mitsuba trimesh shapely mapbox_earcut svgpathtools scipy pillow
python tools/truck/scene.py      # truck by day and night (about 15 minutes)
python tools/truck/sprites.py    # bins and fir, prints their places for the card
cp build/out/*.webp dist/
```
