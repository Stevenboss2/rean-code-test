const done = Array(6).fill(false);

function renderPreview(i) {
  document.getElementById('pv-'+i).innerHTML = document.getElementById('ed-'+i).value;
}

function goto(i) {
  document.querySelectorAll('.lesson-panel').forEach((el,j) => el.classList.toggle('active', j===i));
  document.querySelectorAll('.sidebar-item').forEach((el,j) => el.classList.toggle('active', j===i));
  document.getElementById('lessons').scrollIntoView({behavior:'smooth', block:'start'});
}

function answer(lesson, idx, correct) {
  const opts = document.querySelectorAll('#quiz-'+lesson+' .quiz-opt');
  opts.forEach(o => o.disabled = true);
  opts[idx].classList.add(correct ? 'correct' : 'wrong');
  const fb = document.getElementById('qf-'+lesson);
  if (correct) {
    fb.style.color = 'var(--success)';
    fb.textContent = 'Correct! Well done.';
    if (!done[lesson]) {
      done[lesson] = true;
      document.querySelectorAll('.sidebar-item')[lesson].classList.add('done');
      updateProgress();
    }
  } else {
    fb.style.color = '#f87171';
    fb.textContent = 'Not quite — try again!';
    opts[idx].disabled = false;
    opts[idx].classList.remove('wrong');
  }
}

function next(i) {
  if (i < 5) goto(i+1);
}

function markComplete() {
  for(let i=0;i<6;i++){
    if(!done[i]){
      done[i]=true;
      document.querySelectorAll('.sidebar-item')[i].classList.add('done');
    }
  }
  updateProgress();
  alert('Congratulations! You completed all 6 HTML lessons!');
}

function updateProgress() {
  const n = done.filter(Boolean).length;
  document.getElementById('prog-fill').style.width = Math.round(n/6*100)+'%';
  document.getElementById('prog-count').textContent = n + ' / 6 lessons';

  const enabledarkmodee = () => {
    document.body.classList.add('darkmode');
    localStorage.setItem('darkmode', 'activ');
  }
  const disabledarkmodee = () => {
    document.body.classList.remove('darkmode');
    localStorage.setItem('darkmode', 'null');
  }
}

[0,1,2,3,4,5].forEach(renderPreview);
let darkmode =localStorage.getItem('darkmode')
const themeSwitch = document.getElementById('theme-switch');

themeSwitch .addEventListener('click', () => {
  


});