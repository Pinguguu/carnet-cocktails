#!/bin/bash
# régénère data/illustrations.js depuis images/, commit et push
set -e
cd /home/user/carnet-cocktails
ids=$(ls images/*.webp | xargs -n1 basename | sed 's/\.webp$//' | sort | sed 's/.*/  "&",/')
n=$(ls images/*.webp | wc -l)
{ echo "// Cocktails qui ont une illustration dans images/<id>.webp (générées avec Canva)."
  echo "// Les autres, et les créations, utilisent le dessin automatique."
  echo "export const ILLUSTRATED = new Set(["; echo "$ids"; echo "]);"; } > data/illustrations.js
node -e 'import("./data/illustrations.js").then(m=>import("./data/index.js").then(d=>{const ids=new Set(d.BASE.map(c=>c.id));const bad=[...m.ILLUSTRATED].filter(i=>!ids.has(i));if(bad.length){console.error("inconnus",bad);process.exit(1)}console.log("ok",m.ILLUSTRATED.size)}))'
git add images data/illustrations.js
git commit -q -m "Illustrations Canva : $n cocktails

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_019MriYkAFYg73LYKCAUkfNv"
git -c push.negotiate=true push -q origin main && git log --oneline -1
