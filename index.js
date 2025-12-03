const PASSWORD = "031250"; // <- เปลี่ยนตรงนี้


let input = "";
const dots = document.getElementById("dots");
const keypad = document.getElementById("keypad");
const hint = document.getElementById("hint");
const box = document.getElementById("box");
const audioEl = document.getElementById("bubbleAudio")
const cout = document.getElementById('cout')


function renderDots(){
    dots.innerHTML="";
    for(let i=0;i<PASSWORD.length;i++){
        let d=document.createElement("div");
        d.className="dot";
    if(i<input.length) d.classList.add("filled");
        dots.appendChild(d);
        audioEl.play()
    }
}


function press(k){
    hint.textContent="";
    if(k==="←"){
        input=input.slice(0,-1);
        renderDots();
        return;
    }


    if(input.length < PASSWORD.length){
        input+=k;
        renderDots();
    }


    if(input.length === PASSWORD.length){
        if(input===PASSWORD){
            hint.style.color="#7cff8d";
            hint.textContent="ถูกต้อง!";
            alert("รหัสผ่านถูกต้อง")
            box.style.display = "none";
            conthidden.style.display = "block";

        }
        else{
            hint.style.color="#ffb4b4";
            hint.textContent="รหัสผิด";
        }
        setTimeout(()=>{ input=""; renderDots(); }, 1200);
    }
}


function createPad(){
    const keys=["1","2","3","4","5","6","7","8","9","←","0"];
    keys.forEach(k=>{
    let b=document.createElement("div");
    b.className="key";
    b.textContent=k;
    b.onclick=()=>press(k);
    keypad.appendChild(b);
    });

    /*b.addEventListener('click', async () =>{
        await audioEl.play();
    })*/
}


createPad();
renderDots();

const accept = document.getElementById("accept-btn")

accept.addEventListener("click", () =>{
    overlay.classList.add("hidden");
    box.style.display = "block"
})

const slides = document.getElementById('slides');
  const count = slides.children.length;
  let index = 0;
  const go = (i)=>{
    index = (i + count) % count;
    slides.style.transform = `translateX(${-index * 100}%)`;
  };
  document.getElementById('prev').onclick = ()=>go(index-1);
  document.getElementById('next').onclick = ()=>go(index+1);

  let startX=null;
  slides.addEventListener('touchstart',e=>startX=e.touches[0].clientX);
  slides.addEventListener('touchend',e=>{
    if(startX===null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if(dx>50) go(index-1);
    else if(dx<-50) go(index+1);
    startX=null;
  });

const cd = document.getElementById('code1')
const cd1 = document.getElementById('code2')

cd.addEventListener('click', () =>{
    code2.style.display = "block"
})