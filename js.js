    let span = document.querySelector("#spanCount")
    let tapArea = document.querySelector("#tapArea")
    let count = 0
    let img = document.createElement("img")
    img.src = "img/1.webp"
    img.classList.add("capy1")
    tapArea.append(img)

let randomPlace 

function f1() {
 count ++
 span.innerHTML = "рахунок:" + count
 randomPlace = Math.floor(Math.random()*90)
 span.innerHTML ="рахунок:" +count +"/25"
 let sixseven = document.createElement("h5")
sixseven.innerHTML = "+1" 


tapArea.append(sixseven)
sixseven .style.left = randomPlace + "%"

 if(count > 25){
    img.src = "img/2.png"
    span.innerHTML ="рахунок:" +count +"/200 "
    count = count + 2
    sixseven.innerHTML = "+3" 
 }

 if(count > 200){
     img.src = "img/3.png"
         span.innerHTML ="рахунок:" +count +"/1000 "
     count = count + 7
        sixseven.innerHTML = "+10" 
 }

  if(count > 1000){
     img.src = "img/4.webp"
     count = count + 40
              span.innerHTML ="рахунок:" +count +"/15000"
       sixseven.innerHTML = "+50" 
 }

  if(count > 15000){
     img.src = "img/5.webp"
     count = count + 100
      span.innerHTML ="рахунок:" +count +"/50000"
      sixseven.innerHTML = "+150" 
 }

  if(count > 50000){
    img.src = "img/6.webp"
count = count + 250
span.innerHTML ="рахунок:" +count +"/100000"
      sixseven.innerHTML = "+400" 
 }

  if(count > 100000){
    img.src = "img/7.png"
count = count + 600
span.innerHTML ="рахунок:" +count +"/500000"
      sixseven.innerHTML = "+1k" 
 }

 if(count > 500000){
    img.src = "img/8.png"
count = count + 4000
span.innerHTML ="рахунок:" +count +"/1000000"
      sixseven.innerHTML = "+5k" 
 }

   if(count > 1000000){
    img.src = "img/9.png"
count = count + 5000
span.innerHTML ="рахунок:" +count +"/5000000"
      sixseven.innerHTML = "+10k" 
 }

 if(count > 5000000){
     img.src = "img/10.png"
     count = count + 90000
     span.innerHTML ="рахунок:" +count +"/15000000"
      sixseven.innerHTML = "+100k" 
 }

  if(count > 15000000){
    img.src = "img/11.png"
count = count + 410000
span.innerHTML ="рахунок:" +count +"/30000000"
      sixseven.innerHTML = "+500k" 
 }

  if(count > 30000000){
    img.src = "img/12.png"
count = count + 590000
span.innerHTML ="рахунок:" +count +"/50000000"
      sixseven.innerHTML = "+1M" 
 }

   if(count > 50000000){
    img.src = "img/13.png"
count = count + 910000
span.innerHTML ="рахунок:" +count +"/100000000"
      sixseven.innerHTML = "+1.5M" 
 }

   if(count > 100000000){
    img.src = "img/14.png"
count = count + 1590000
span.innerHTML ="рахунок:" +count +"/300000000"
      sixseven.innerHTML = "+2.5M" 
 }

   if(count > 30000000){
    img.src = "img/15.webp"
count = count + 8410000
span.innerHTML ="рахунок:" +count +"/1000000000"
      sixseven.innerHTML = "+10M" 
 }

}

img.onclick=  f1