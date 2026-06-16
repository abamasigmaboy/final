const users = [
    {
        h1: "Discover a World of Possibilities", p: "Our portfolio of properties is as diverse as your dreams. Explore the following categories to find the perfect property that resonates with your vision of home",
        img: "/final/foto/Image (11).png",img1:"/final/foto/Image (12).png",img2:"/final/foto/Image (13).png",
        button: "View All Properties",sea:"Seaside Serenity Villa",stun:"Wake up to the soothing melody of waves. This beachfront villa offers... Read More",
        bed:"4-Bedroom",bath:"3-Bathroom",vil:"Villa",pri:"Price",mon:"$1,250,000",vie:"View Property Details",
        met:"Metropolitan Haven",chic:"Immerse yourself in the energy of the city. This modern apartment in the heart... Read More",
        bed2:"2-Bedroom",bath2:"2-Bathroom",rus:"Rustic Retreat Cottage",eleg:"Find tranquility in the countryside. This charming cottage is nestled amidst rolling hills... Read More",
        bed3:"3-Bedroom",of1:"01 of 10", img3:"/final/foto/Icon.png", img4:"/final/foto/Icon (1).png",
        mon1:"$650,000",mon2:"$350,000", coa:"Coastal Escapes - Where Waves Beckon",
        ur:"Urban Oasis - Life in the Heart of the City", cou:"Countryside Charm - Escape to Nature's Embrace",
    }
];

const usersDiv = document.getElementById('mar1');
usersDiv.innerHTML = users.map(
    item =>`
    <div class="hal">
        <div class="hal_container">
            <h1>${item.h1}</h1>
            <div class="dogi">
                <div class="dogi_container">
                    <p>${item.p}</p>
                </div>
            </div>
        </div>
    </div>
    <div class="gus">
        <div class="gus_container">
            <div class="chac">
                <img src="${item.img}" alt="Property">
                <button class="voi">${item.coa}</button>
                <h1>${item.sea}</h1>
                <p class="as">${item.stun}</p>
                <div class="money">
                    <div class="money_container">
                        <p>${item.pri}</p>
                        <h2>${item.mon}</h2>
                    </div>
                    <button><a href="../Extra_prop.html">${item.vie}</a></button>
                </div>
            </div>

            <div class="chac">
                <img src="${item.img1}" alt="Property">
                <button class="voi">${item.ur}</button>
                <h1>${item.met}</h1>
                <p class="as">${item.chic}</p>
                <div class="money">
                    <div class="money_container">
                        <p>${item.pri}</p>
                        <h2>${item.mon1}</h2>
                    </div>
                    <button><a href="../Extra_prop.html">${item.vie}</a></button>
                </div>
            </div>

            <div class="chac">
                <img src="${item.img2}" alt="Property">
                <button class="voi">${item.cou}</button>
                <h1>${item.rus}</h1>
                <p class="as">${item.eleg}</p>
                <div class="money">
                    <div class="money_container">
                        <p>${item.pri}</p>
                        <h2>${item.mon2}</h2>
                    </div>
                    <button><a href="../Extra_prop.html">${item.vie}</a></button>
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