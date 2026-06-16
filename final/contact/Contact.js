const users = [
    {
        man:"Main Headquarters", est:"123 Estatein Plaza, City Center, Metropolis", mai:"Our main headquarters serve as the heart of Estatein. Located in the bustling city center, this is where our core team of experts operates, driving the excellence and innovation that define us.",
        inf:"info@estatein.com", num:"+1 (123) 456-7890", met:"Metropolis", get:"Get Direction",
        im:"/final/foto/Image (29).png", im1:"/final/foto/Image (30).png", im2:"/final/foto/Image (32).png",
        im3:"/final/foto/Image (31).png",exp:"Explore Estatein's World", step:"Step inside the world of Estatein, where professionalism meets warmth, and expertise meets passion. Our gallery offers a glimpse into our team and workspaces, inviting you to get to know us better.",
        im4:"/final/foto/Image (33).png", im5:"/final/foto/Image (34).png",


        
    }
];

const menu9 = document.getElementById('lims4');
menu9.innerHTML = users.map(
    item => `
        <div class="kolfd">
            <div class="kolfd_container">
                <div class="alohqa">
                    <h2>${item.man}</h2>
                    <h1>${item.est}</h1>
                    <p>${item.mai}</p>
                    <div class="jaba">
                        <button class="f1">${item.inf}</button>
                        <button class="f2">${item.num}</button>
                        <button class="f3">${item.met}</button>
                    </div>
                    <button>${item.get}</button>
                </div>
                <div class="alohqa">
                    <h2>${item.man}</h2>
                    <h1>${item.est}</h1>
                    <p>${item.mai}</p>
                    <div class="jaba">
                        <button class="f1">${item.inf}</button>
                        <button class="f2">${item.num}</button>
                        <button class="f3">${item.met}</button>
                    </div>
                    <button>${item.get}</button>
                </div>
            </div>
        </div>`
).join('');

const menu10 = document.getElementById('lims5');
menu10.innerHTML = users.map(
    item => `
        <div class="last">
            <div class="last_container">
                <div class="tutu">
                   <img src="${item.im}">
                   <img src="${item.im1}">
                </div>
                <div class="titi">
                    <img src="${item.im2}">
                    <div class="akog">
                        <img src="${item.im3}">
                        <img src="${item.im4}">
                    </div>
                </div>
                <div class="tata">
                    <div class="akog2">
                        <h1>${item.exp}</h1>
                        <p>${item.step}</p>
                    </div>
                   <img src="${item.im5}">
                </div>
            </div>
        </div>`
).join('');