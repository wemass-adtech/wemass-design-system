import os,sys,json
from PIL import ImageFont
F={'Titillium Web Light':'TitilliumWeb-Light.ttf','Titillium Web SemiBold':'TitilliumWeb-SemiBold.ttf','Titillium Web':'TitilliumWeb-Regular.ttf','Montserrat SemiBold':'Montserrat-SemiBold.ttf','Montserrat Light':'Montserrat-Light.ttf'}
D=os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '04_tipografias') + '/'
out=[]
for t,f,pt,sp in json.loads(sys.stdin.buffer.read().decode("utf-8")):
    fp=D+('Montserrat/' if f.startswith('Montserrat') else 'Titillium_Web/')+F[f]
    font=ImageFont.truetype(fp,1000)
    w=max(font.getlength(line) for line in t.split('\n'))/1000*pt/72 + max(len(l) for l in t.split('\n'))*sp/72
    out.append(w)
print(json.dumps(out))
