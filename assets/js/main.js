(() => {
  const L = {
    excuse: ["Le soleil était dans mes yeux. Même la nuit.","Le ballon a changé de direction en route. C'est illégal.","J'ai laissé passer le ballon par politesse.","Ce n'était pas un but, c'était une surprise.","Mes gants étaient en grève.","Le ballon m'a regardé de travers.","J'économisais mon énergie pour les tirs au but.","Les cages ont bougé. Je jure."],
    asmae: ["C'est à moi !","Pourquoi ?","Non.","Abdou, t'as perdu ? Pourquoi ?","Je veux le ballon. Et l'autre ballon aussi.","Hadi dyali ! (هادي ديالي)","Mama dit non. Baba dit oui, en cachette.","Je suis pas petite, je suis grande !"],
    tactic: ["Plonge à gauche. Sauf si le ballon va à gauche. Là, plonge à droite.","Regarde le ballon, pas les nuages. Les nuages ne marquent pas.","Pour arrêter un tir : sois grand. Voire très grand.","Respire. Recule de trois mètres. Puis reviens dans le but, quand même.","À mon époque, le ballon avait peur de nous. Là, il est très à l'aise.","Si tu ne peux pas l'arrêter, fais semblant de l'avoir laissé passer exprès."]
  };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const news = ["🚨 FLASH INFO : Abdou encaisse un but pendant l'échauffement","Jojo annonce qu'il va « tout changer » (encore)","Rihab a vu le score. La région est en alerte","Asmae a confisqué le ballon : 0 but possible, 0 négociation","Le ballon d'Abdou a retrouvé sa liberté (dans le filet)","Alerte météo : averses de « pourquoi ? » sur toute la maison"];
  const bar = document.createElement('div');
  bar.className = 'ticker';
  bar.innerHTML = '<span>' + news.join(' ⚽ ') + '</span>';
  document.body.prepend(bar);

  window.reaction = n => n >= 5 ? pick(["Jojo hurle. Rihab prépare la babouche.","Asmae : « Abdou, pourquoi ? »","Rihab ouvre la VAR familiale."]) : n >= 3 ? "Jojo soupire très fort." : "Rihab : « Mouais. Mange quand même. »";

  document.querySelectorAll('[data-gen]').forEach(box => {
    box.querySelector('button').onclick = () => box.querySelector('.gen-out').textContent = '« ' + pick(L[box.dataset.gen]) + ' »';
  });

  document.querySelectorAll('[data-meter]').forEach(box => {
    const lv = ["😌 Zen total. Une brise légère.","🙂 Un sourcil se lève...","😐 Le regard. Celui-là.","😠 Elle utilise ton prénom complet.","🔥 « Ssir t9ada ! » retentit","🩴 ALERTE BABOUCHE ! Évacuation !"];
    let i = 0;
    box.querySelector('button').onclick = () => {
      i = (i + 1) % lv.length;
      box.querySelector('.meter span').style.width = (i / (lv.length - 1) * 100) + '%';
      box.querySelector('.meter-label').textContent = lv[i];
    };
  });

  const boom = e => {
    for (let k = 0; k < 12; k++) {
      const b = document.createElement('span');
      b.className = 'fx'; b.textContent = k ? '⚽' : '😭 BUUUT !';
      b.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--x:${Math.random()*300-150}px;--y:${Math.random()*-250-30}px`;
      document.body.appendChild(b); setTimeout(() => b.remove(), 900);
    }
  };
  document.querySelectorAll('[data-goal]').forEach(el => el.addEventListener('click', boom));

  const phrases = ["C'est à moi !","Non !","Pourquoi ?","Hadi dyali ! (هادي ديالي)"];
  const run = () => {
    const r = document.createElement('div');
    r.className = 'runner'; r.innerHTML = '<b>' + pick(phrases) + '</b>👧🏽⚽';
    r.onclick = () => r.querySelector('b').textContent = 'NON ! Le ballon est à MOI !';
    r.onanimationend = () => { r.remove(); setTimeout(run, 20000 + Math.random() * 20000); };
    document.body.appendChild(r);
  };
  setTimeout(run, 6000);
})();
