const users = [
    {
        fia:"/final/foto/Icon Container (10).png", val:"Valuation Mastery", dis:"Discover the true worth of your property with our expert valuation services.",
        sta:"/final/foto/Icon Container (11).png", stra:"Strategic Marketing", sel:"Selling a property requires more than just a listing; it demands a strategic marketing approach.",
        asd:"/final/foto/Icon Container (12).png", neg:"Negotiation Wizardry", be:"Negotiating the best deal is an art, and our negotiation experts are masters of it.",
        afg:"/final/foto/Icon Container (13).png", clo:"Closing Success", suc:"A successful sale is not complete until the closing. We guide you through the intricate closing process.",
        un:"Unlock the Value of Your Property Today", le:"Learn More", re:"Ready to unlock the true value of your property? Explore our Property Selling Service categories and let us help you achieve the best deal possible for your valuable asset.",
        fias:"/final/foto/Icon Container (14).png", te:"Tenant Harmony", ou:"Our Tenant Management services ensure that your tenants have a smooth and reducing vacancies.",
        flo:"/final/foto/Icon Container (15).png", ma:"Maintenance Ease", sa:"Say goodbye to property maintenance headaches. We handle all aspects of property upkeep.",
        fho:"/final/foto/Icon Container (16).png", fin:"Financial Peace of Mind", mon:"Managing property finances can be complex. Our financial experts take care of rent collection",
        fha:"/final/foto/Icon Container (17).png", lea:"Legal Guardian", stay:"Stay compliant with property laws and regulations effortlessly.",
        ex:"Experience Effortless Property Management", rea:"Ready to experience hassle-free property management? Explore our Property Management Service categories and let us handle the complexities while you enjoy the benefits of property ownership.",
        sm:"Smart Investments, Informed Decisions", bul:"Building a real estate portfolio requires a strategic approach. Estatein's Investment Advisory Service empowers you to make smart investments and informed decisions.",
        unc:"Unlock Your Investment Potential", epl:"Explore our Property Management Service categories and let us handle the complexities while you enjoy the benefits of property ownership.",
        fllo:"/final/foto/Icon Container (18).png", mak:"Market Insight", ah:"Stay ahead of market trends with our expert Market Analysis. We provide in-depth insights into real estate market conditions",
        dllo:"/final/foto/Icon Container (19).png", roi:"ROI Assessment", maka:"Make investment decisions with confidence. Our ROI Assessment services evaluate the potential returns on your investments",
        gllo:"/final/foto/Icon Container (20).png", cus:"Customized Strategies", eve:"Every investor is unique, and so are their goals. We develop Customized Investment Strategies tailored to your specific needs",
        kllo:"/final/foto/Icon Container (21).png", dive:"Diversification Mastery", you:"Diversify your real estate portfolio effectively. Our experts guide you in spreading your investments across various property types and locations",






    }
];

const menu5 = document.getElementById('lims');
menu5.innerHTML = users.map(
    item => `
    <div class="lah">
        <div class="lah_container">
            <div class="alaa">
                <div class="olo">
                    <div class="olo_container">
                        <img src="${item.fia}">
                        <h2>${item.val}</h2>
                    </div>
                    <p>${item.dis}<p>
                </div>
                <div class="olo">
                    <div class="olo_container">
                        <img src="${item.sta}">
                        <h2>${item.stra}</h2>
                    </div>
                    <p>${item.sel}<p>
                </div>
                <div class="olo">
                    <div class="olo_container">
                        <img src="${item.asd}">
                        <h2>${item.neg}</h2>
                    </div>
                    <p>${item.be}<p>
                </div>
            </div>
            <div class="hac">
                <div class="olo">
                    <div class="olo_container">
                        <img src="${item.afg}">
                        <h2>${item.clo}</h2>
                    </div>
                    <p>${item.suc}<p>
                </div>
                <div class="ola">
                    <div class="ola_container">
                        <h2>${item.un}</h2>
                        <button>${item.le}</button>
                    </div>
                    <p>${item.re}<p>
                </div>
            </div>
        </div>
    </div>`
).join('');

const menu6 = document.getElementById('lims2');
menu6.innerHTML = users.map(
    item => `
    <div class="lah">
        <div class="lah_container">
            <div class="alaa">
                <div class="olo">
                    <div class="olo_container">
                        <img src="${item.fias}">
                        <h2>${item.te}</h2>
                    </div>
                    <p>${item.ou}<p>
                </div>
                <div class="olo">
                    <div class="olo_container">
                        <img src="${item.flo}">
                        <h2>${item.ma}</h2>
                    </div>
                    <p>${item.sa}<p>
                </div>
                <div class="olo">
                    <div class="olo_container">
                        <img src="${item.fho}">
                        <h2>${item.fin}</h2>
                    </div>
                    <p>${item.mon}<p>
                </div>
            </div>
            <div class="hac">
                <div class="olo">
                    <div class="olo_container">
                        <img src="${item.fha}">
                        <h2>${item.lea}</h2>
                    </div>
                    <p>${item.stay}<p>
                </div>
                <div class="ola">
                    <div class="ola_container">
                        <h2>${item.ex}</h2>
                        <button>${item.le}</button>
                    </div>
                    <p>${item.rea}<p>
                </div>
            </div>
        </div>
    </div>`
).join('');

const menu7 = document.getElementById('lims3');
menu7.innerHTML = users.map(
    item => `
    <div class="pal">
        <div class="pal_container">
            <div class="alha">
                <div class="lia">
                    <h1>${item.sm}</h1>
                    <p>${item.bul}</p>
                </div>
                <div class="lou">
                    <h2>${item.unc}</h2>
                    <p>${item.epl}</p>
                    <button>${item.le}</button>
                </div>
            </div>
            <div class="caha">
                <div class="caha_container">
                    <div class="olad">
                        <div class="olad_container">
                            <img src="${item.fllo}">
                            <h2>${item.mak}</h2>
                        </div>
                        <p>${item.ah}<p>
                    </div>
                    <div class="olad">
                        <div class="olad_container">
                            <img src="${item.dllo}">
                            <h2>${item.roi}</h2>
                        </div>
                        <p>${item.maka}<p>
                    </div>
                </div>
                <div class="caha_container">
                    <div class="olad">
                        <div class="olad_container">
                            <img src="${item.gllo}">
                            <h2>${item.cus}</h2>
                        </div>
                        <p>${item.eve}<p>
                    </div>
                    <div class="olad">
                        <div class="olad_container">
                            <img src="${item.kllo}">
                            <h2>${item.dive}</h2>
                        </div>
                        <p>${item.you}<p>
                    </div>
                </div>
            </div>
        </div>
    </div>`
).join('');