const btn = document.querySelector<HTMLButtonElement>('#btn');
const dtl = document.querySelector<HTMLParagraphElement>('#dtl');
const feat = document.querySelector<HTMLButtonElement>('#feat'); 
  const productCard = document.querySelector<HTMLElement>('#productCard');

let isDtl = false;
let isFeat = false;
if (btn !== null && dtl !== null && feat !== null && productCard !== null) {
  btn.addEventListener('click', () => {
    isDtl = !isDtl;
    if (isDtl) {
      btn.textContent = ' Details      .';
      dtl.hidden = false;
    }
    else{
      btn.textContent = ' show  Details';
      dtl.hidden =true;
    }
  });

  feat.addEventListener('click', (event) => {
    isFeat = !isFeat;
    if (isFeat) {
       productCard.classList.add("featured") ;}
       else {
        productCard.classList.remove("featured");
       }


})

}