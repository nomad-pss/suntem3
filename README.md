# Andra, Andru și pisica

Povești animate scurte, în română, desenate și animate din cod. Nu folosesc biblioteci externe.

- `index.html`: colecția cu meniu. Se deschide direct în browser și e pagina principală de pe https://suntem3.run.place.
- `feed.xml`: fluxul RSS, generat odată cu pagina. Butonul „Abonează-te” e deocamdată inactiv și arată doar pisica cu „În curând…”.
- `Povesti-animate.html`: trimite la `index.html`, pentru linkurile vechi.
- `film/`: personajele, episoadele, sunetul și exportul video.
- `film/viu.js`: clipitul, respirația și gura care se mișcă. Se pune în listă imediat înaintea episodului.
- `colectie/`: șablonul paginii (`pagina.html`) și scriptul care o construiește (`build.js`).
- `Personaje.md`: descrierea personajelor și lista episoadelor.

## Comenzi

Ai nevoie de Node. Pentru video ai nevoie și de Google Chrome, instalat în locul obișnuit din Windows, și de Git Bash.

```
node colectie/build.js      # reface index.html
bash film/exporta.sh        # exportă toate episoadele ca MP4
bash film/exporta.sh 3 7    # exportă doar episoadele 3 și 7
```

Videoclipurile exportate apar în folderul principal și nu intră în Git.

## Un episod nou

1. Adaugă `film/epN.js`.
2. Adaugă-l în lista din `film/exporta.sh` și în `Personaje.md`.
3. Adaugă un rând în `EP` din `colectie/build.js`, la locul lui în cronologia poveștii, cu `nou:'AAAA-LL-ZZ'` (data apariției). Data pune eticheta „Nou” și intră în RSS. Numărul de povești se actualizează singur.
4. Rulează `node colectie/build.js`, apoi fă commit și push. Site-ul și fluxul RSS se actualizează în câteva minute.
