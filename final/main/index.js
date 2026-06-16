const users = [
    {
        h1: "Featured Properties", p: "Explore our handpicked selection of featured properties. Each listing offers a glimpse into exceptional homes and investments available through Estatein. Click View Details for more information.",
        img: "/final/foto/Image (11).png",img1:"/final/foto/Image (12).png",img2:"/final/foto/Image (13).png",
        button: "View All Properties",sea:"Seaside Serenity Villa",stun:"A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood... Read More",
        bed:"4-Bedroom",bath:"3-Bathroom",vil:"Villa",pri:"Price",mon:"$550,000",vie:"View Property Details",
        met:"Metropolitan Haven",chic:"A chic and fully-furnished 2-bedroom apartment with panoramic city views... Read More",
        bed2:"2-Bedroom",bath2:"2-Bathroom",rus:"Rustic Retreat Cottage",eleg:"An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community... Read More",
        bed3:"3-Bedroom",of1:"01 of 60", img3:"/final/foto/Icon.png", img4:"/final/foto/Icon (1).png",
        clie:"What Our Clients Say", rea:"Read the success stories and heartfelt testimonials from our valued clients. Discover why they chose Estatein for their real estate needs.", test:"View All Testimonials",
        star:"/final/foto/Container (1).png", exc:"Exceptional Service!", est:"Our experience with Estatein was outstanding. Their team's dedication and professionalism made finding our dream home a breeze. Highly recommended!",
        prof1:"/final/foto/Profile.png", wad:"Wade Warren", us:"USA, California",
        eff:"Efficient and Reliable", prov:"Estatein provided us with top-notch service. They helped us sell our property quickly and at a great price. We couldn't be happier with the results.",
        prof2:"/final/foto/Profile (1).png", em:"Emelie Thomson", us2:"USA, Florida", tra:"Trusted Advisors",
        tea:"The Estatein team guided us through the entire buying process. Their knowledge and commitment to our needs were impressive. Thank you for your support!",
        prof3:"/final/foto/Profile (2).png", man:"John Mans", us3:"USA, Nevada", of2:"01 of 10",
        ste1:"Step 01",ste2:"Step 02",ste3:"Step 03",ste4:"Step 04",ste5:"Step 05",ste6:"Step 06",
        dis:"Discover a World of Possibilities",joy:"Your journey begins with exploring our carefully curated property listings. Use our intuitive search tools to filter properties based on your preferences, including location, type, size, and budget.",

    }
];
const usersDiv = document.getElementById('mar1');
usersDiv.innerHTML = users.map(
    item =>`
    <div class="hel">
        <div class="hel_container">
            <h1>${item.h1}</h1>
            <div class="dogi">
                <div class="dogi_container">
                    <p>${item.p}</p>
                    <button>${item.button}</button>
                </div>
            </div>
        </div>
    </div>
    <div class="gus">
        <div class="gus_container">
            <div class="cha">
                <img src="${item.img}" alt="Property">
                <h1>${item.sea}</h1>
                <p class="as">${item.stun}</p>
                <div class="cha_container">
                    <button class="bub1">${item.bed}</button>
                    <button class="bub2">${item.bath}</button>
                    <button class="bub3">${item.vil}</button>
                </div>
                <div class="money">
                    <div class="money_container">
                        <p>${item.pri}</p>
                        <h2>${item.mon}</h2>
                    </div>
                    <button>${item.vie}</button>
                </div>
            </div>

            <div class="cha">
                <img src="${item.img1}" alt="Property">
                <h1>${item.met}</h1>
                <p class="as">${item.chic}</p>
                <div class="cha_container">
                    <button class="bub1">${item.bed2}</button>
                    <button class="bub2">${item.bath2}</button>
                    <button class="bub3">${item.vil}</button>
                </div>
                <div class="money">
                    <div class="money_container">
                        <p>${item.pri}</p>
                        <h2>${item.mon}</h2>
                    </div>
                    <button>${item.vie}</button>
                </div>
            </div>

            <div class="cha">
                <img src="${item.img2}" alt="Property">
                <h1>${item.rus}</h1>
                <p class="as">${item.eleg}</p>
                <div class="cha_container">
                    <button class="bub1">${item.bed3}</button>
                    <button class="bub2">${item.bath}</button>
                    <button class="bub3">${item.vil}</button>
                </div>
                <div class="money">
                    <div class="money_container">
                        <p>${item.pri}</p>
                        <h2>${item.mon}</h2>
                    </div>
                    <button>${item.vie}</button>
                </div>
            </div>
        </div>
    </div>
    <div class="dela">
        <div class="dela_container">
            <p>${item.of1}</p>
            <div class="bublik">
                <button><img src="${item.img3}"></button>
                <button><img src="${item.img4}"></button>
            </div>
        </div>
    </div>`
).join('');
const menu1 = document.getElementById('Say');
menu1.innerHTML = users.map(
    item => `<div class="grt">
                <div class="grt_container">
                    <h1>${item.clie}</h1>
                    <div class="fifo">
                        <p>${item.rea}</p>
                        <button>${item.test}</button>
                    </div>
                </div>
            </div>
            <div class="kol">
                <div class="kol_container">
                    <div class="glop">
                        <img class="sol" src="${item.star}">
                        <h1>${item.exc}</h1>
                        <p class="est">${item.est}</p>
                        <div class="vola">
                            <img src="${item.prof1}">
                            <div class="vola_container">
                                <h2>${item.wad}</h2>
                                <p>${item.us}</p>
                            </div>
                        </div>
                    </div>
                    <div class="glop">
                        <img class="sol" src="${item.star}">
                        <h1>${item.eff}</h1>
                        <p class="est">${item.prov}</p>
                        <div class="vola">
                            <img src="${item.prof2}">
                            <div class="vola_container">
                                <h2>${item.em}</h2>
                                <p>${item.us2}</p>
                            </div>
                        </div>
                    </div>
                    <div class="glop">
                        <img class="sol" src="${item.star}">
                        <h1>${item.tra}</h1>
                        <p class="est">${item.tea}</p>
                        <div class="vola">
                            <img src="${item.prof3}">
                            <div class="vola_container">
                                <h2>${item.man}</h2>
                                <p>${item.us2}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="dela">
                <div class="dela_container">
                    <p>${item.of2}</p>
                <div class="bublik">
                <button><img src="${item.img3}"></button>
                <button><img src="${item.img4}"></button>
            </div>
        </div>
    </div>`
).join('');