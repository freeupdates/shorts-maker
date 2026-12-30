# usage: voice/venv/bin/python sayit.py "word or phrase" ...   Shows how the voice will pronounce it
import sys,os
from kokoro_onnx import Kokoro
R=os.path.dirname(os.path.abspath(__file__));k=Kokoro(R+'/voice/kokoro.onnx',R+'/voice/voices.bin')
for w in sys.argv[1:]: print(w,'->',k.tokenizer.phonemize(w,'en-us'))
