(function () {
  function initMcq(container, indexBase) {
    const mcqs = container.querySelectorAll('.mcq');
    mcqs.forEach((mcq, idx) => {
      const radios = mcq.querySelectorAll('input[type="radio"]');
      const button = mcq.querySelector('button.check-btn');
      const feedback = mcq.querySelector('.feedback');
      const correctValue = mcq.getAttribute('data-answer');
      const groupName = mcq.getAttribute('data-name') || `q-${indexBase}-${idx}`;
      radios.forEach((r, i) => {
        r.name = groupName;
        const id = `${groupName}-${i}`;
        r.id = id;
        const label = r.closest('label');
        if (label) {
          label.setAttribute('for', id);
        }
      });
      if (button) {
        button.addEventListener('click', () => {
          const selected = Array.from(radios).find(r => r.checked);
          if (!selected) {
            feedback.textContent = 'Choose an answer first.';
            feedback.className = 'feedback no';
            return;
          }
          if (selected.value === correctValue) {
            feedback.textContent = 'Correct!';
            feedback.className = 'feedback ok';
          } else {
            feedback.textContent = 'Not quite. Show the answer and try again!';
            feedback.className = 'feedback no';
          }
        });
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMcq(document, Math.floor(Math.random() * 10000));
  });
})();