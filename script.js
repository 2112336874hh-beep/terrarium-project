let topZIndex = 1;

function dragElement(el) {
  let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
  el.onpointerdown = pointerDrag;
  el.ondblclick = () => {
    topZIndex++;
    el.style.zIndex = topZIndex;
  };

  function pointerDrag(e) {
    e.preventDefault();
    pos3 = e.clientX;
    pos4 = e.clientY;
    document.onpointermove = elementDrag;
    document.onpointerup = stopDrag;
  }
  function elementDrag(e) {
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;
    el.style.top = (el.offsetTop - pos2) + 'px';
    el.style.left = (el.offsetLeft - pos1) + 'px';
  }
  function stopDrag() {
    document.onpointerup = null;
    document.onpointermove = null;
  }
}

for (let i=1;i<=14;i++){
  const el = document.getElementById('plant'+i);
  if (el) dragElement(el);
}
