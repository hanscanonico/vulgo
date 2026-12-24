#!/bin/sh
# Fetches the voice model, Kokoro-82M (Apache 2.0), and the nine voices the site blends: voice/model.sh <folder>
# Nothing is fetched twice, and a file that is not the one we tested is refused.
set -eu
to=${1:?the folder to put the model in}
from=https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main
mkdir -p "$to/voices"
get() { # <path there> <path here> <sha256>
  [ -s "$to/$2" ] && return 0
  curl -fsSL --limit-rate 5M --retry 3 -o "$to/$2.part" "$from/$1"
  [ "$(sha256sum "$to/$2.part" | cut -d' ' -f1)" = "$3" ] || { rm -f "$to/$2.part"; echo "$1 is not the file that was tested" >&2; exit 1; }
  mv "$to/$2.part" "$to/$2"
}
get tokenizer.json tokenizer.json 77a02c8e164413299b4b4c403b14f8e0e1c1b727db4d46a09d6327b861060a34
get voices/ef_dora.bin voices/ef_dora.bin f66ec66bd295acb18372e37008533a9a3228483ccd294e7538d5d9294ac9a532
get voices/em_alex.bin voices/em_alex.bin 27809e9eafdcbcfff90a3016c697568676531de2a2c39cee29c96c7bd6b83e95
get voices/em_santa.bin voices/em_santa.bin ad43b774e1ca24d05c6161297d8aeb770ac3d29bb95daf516727af5f7d543683
get voices/ff_siwis.bin voices/ff_siwis.bin a35f5675ad08948e326ae75fd0ea16ba5d0042e4f76b5f3d1df77d0a48c54861
get voices/if_sara.bin voices/if_sara.bin 409b69248798fcdc2542330c76953d230710f19b057e59cb82fdc3c4cf71265c
get voices/im_nicola.bin voices/im_nicola.bin bc578e510d52a96d6940d46f12e96d7b3df00905dbea075113226d100e6e1ab0
get voices/pf_dora.bin voices/pf_dora.bin 3da7b5b2d91847ebf5646f57631af6ececae3c29a89cd300f06edf9aa6cfe9ee
get voices/pm_alex.bin voices/pm_alex.bin 0175c753f59c54e7fd5a995bedef0c5ff2fb67e0043dd3dcb2ae74ec2acbeb2a
get voices/pm_santa.bin voices/pm_santa.bin 8b012db3185778afe2e45a62cbad69db73021774fe68dda634bcc748a982eede
get onnx/model.onnx model.onnx 8fbea51ea711f2af382e88c833d9e288c6dc82ce5e98421ea61c058ce21a34cb
