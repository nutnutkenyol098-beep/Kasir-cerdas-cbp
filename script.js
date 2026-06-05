// your code goes
/* ==========================================
   KASIR CERDAS CBP
   ACCOUNT SYSTEM
========================================== */

let currentPlayer = null;

/* ==========================================
   STORAGE KEY
========================================== */

const PLAYER_KEY = "cbp_players";

/* ==========================================
   GET PLAYERS
========================================== */

function getPlayers() {

    return JSON.parse(
        localStorage.getItem(PLAYER_KEY)
    ) || [];

}

/* ==========================================
   SAVE PLAYERS
========================================== */

function savePlayers(players){

    localStorage.setItem(
        PLAYER_KEY,
        JSON.stringify(players)
    );

}

/* ==========================================
   CREATE PLAYER
========================================== */

function createPlayer(username,password){

    return {

        username,
        password,

        coins:0,

        highScore:0,

        fakeFound:0,

        currentDay:1,

        totalScore:0,

        mistakes:0,

        customersServed:0,

        patienceUpgrade:0,

        cartUpgrade:0,

        sound:true,

        createdAt:Date.now()

    };

}
const registerBtn =
document.getElementById("registerBtn");

registerBtn.addEventListener(
"click",
registerPlayer
);

function registerPlayer(){

    const username =
    document
    .getElementById("registerUsername")
    .value.trim();

    const password =
    document
    .getElementById("registerPassword")
    .value.trim();

    if(username.length < 3){

        alert("Nama minimal 3 karakter");
        return;

    }

    if(password.length < 4){

        alert("Sandi minimal 4 karakter");
        return;

    }

    const players = getPlayers();

    const exists =
    players.find(
        p=>p.username===username
    );

    if(exists){

        alert("Nama sudah dipakai");
        return;

    }

    const newPlayer =
    createPlayer(
        username,
        password
    );

    players.push(newPlayer);

    savePlayers(players);

    alert(
        "Akun berhasil dibuat!"
    );

}
const loginBtn =
document.getElementById("loginBtn");

loginBtn.addEventListener(
"click",
loginPlayer
);

function loginPlayer(){

    const username =
    document
    .getElementById("loginUsername")
    .value.trim();

    const password =
    document
    .getElementById("loginPassword")
    .value.trim();

    const players =
    getPlayers();

    const player =
    players.find(

        p=>

        p.username===username

        &&

        p.password===password

    );

    if(!player){

        alert(
            "Nama atau sandi salah"
        );

        return;
    }

    currentPlayer = player;

    sessionStorage.setItem(
        "cbp_current",
        username
    );

    openMainMenu();

}
window.addEventListener(
"load",
autoLogin
);

function autoLogin(){

    const username =
    sessionStorage.getItem(
        "cbp_current"
    );

    if(!username) return;

    const players =
    getPlayers();

    const player =
    players.find(

        p=>p.username===username

    );

    if(player){

        currentPlayer = player;

        openMainMenu();

    }

}
function openMainMenu(){

    document
    .getElementById("authScreen")
    .classList.add("hidden");

    document
    .getElementById("mainMenu")
    .classList.remove("hidden");

    document
    .getElementById("playerName")
    .textContent =
    currentPlayer.username;

    document
    .getElementById("playerCoins")
    .textContent =
    currentPlayer.coins;

    document
    .getElementById("currentDay")
    .textContent =
    currentPlayer.currentDay;

}
function saveCurrentPlayer(){

    if(!currentPlayer)
    return;

    const players =
    getPlayers();

    const index =
    players.findIndex(

        p=>

        p.username===
        currentPlayer.username

    );

    if(index===-1)
    return;

    players[index] =
    currentPlayer;

    savePlayers(players);

}
document
.getElementById("logoutBtn")
.addEventListener(
"click",
logout
);

function logout(){

    sessionStorage.removeItem(
        "cbp_current"
    );

    location.reload();

}
const AudioManager = {

    bgm:
    document.getElementById("bgm"),

    click:
    document.getElementById("clickSound"),

    correct:
    document.getElementById("correctSound"),

    wrong:
    document.getElementById("wrongSound"),

    angry:
    document.getElementById("angrySound"),

    day:
    document.getElementById("dayCompleteSound"),

    play(sound){

        if(
            !currentPlayer
        ) return;

        if(
            currentPlayer.sound
            === false
        ) return;

        sound.currentTime = 0;

        sound.play();

    }

};
document
.getElementById("playBtn")
.addEventListener(

"click",

()=>{

    AudioManager.play(
        AudioManager.click
    );

    AudioManager.bgm.volume =
    0.3;

    AudioManager.bgm.play();

}

);
window.addEventListener(

"beforeunload",

()=>{

    saveCurrentPlayer();

}

);
/* ==========================================
   CUSTOMER DATABASE
========================================== */

const customerNames = [

"Agus",
"Budi",
"Joko",
"Rudi",
"Fahmi",
"Dimas",
"Rizky",
"Rian",
"Fajar",
"Arga",

"Putri",
"Nabila",
"Siti",
"Rina",
"Ayu",
"Citra",
"Sarah",
"Rahma",
"Vina",
"Nadya",

"Kevin",
"Aldo",
"Rafi",
"Bagas",
"Galih",
"Yusuf",
"Raka",
"Dion",
"Fikri",
"Ilham",

"Tiara",
"Lala",
"Shafa",
"Anisa",
"Zahra",
"Bella",
"Kayla",
"Rara",
"Jihan",
"Alma",

"Pak Slamet",
"Pak Hendra",
"Pak Yanto",
"Pak Bambang",
"Pak Wahyu",

"Bu Lina",
"Bu Sari",
"Bu Yanti",
"Bu Tuti",
"Bu Dewi"

];
/* ==========================================
   PATIENCE TYPES
========================================== */

const patienceLevels = [

{
    name:"Sangat Sabar",
    seconds:80
},

{
    name:"Sabar",
    seconds:65
},

{
    name:"Terburu-buru",
    seconds:50
},

{
    name:"Sangat Terburu-buru",
    seconds:35
},

{
    name:"Terburu-buru Mencurigakan",
    seconds:20
}

];
/* ==========================================
   ARRIVAL DIALOGS
========================================== */

const arrivalDialogs = [

"Halo kak, mau bayar ya.",
"Misi kak checkout.",
"Gas bayar dulu nih.",
"Antrian aman kan kak?",
"Kak jangan lama-lama ya hehe.",
"Aku cuma bentar kok.",
"Mampir beli beberapa barang aja.",
"Semoga cepet ya kak.",
"Hari ini rame banget ya.",
"Belanja dikit doang kok."

];
const genZDialogs = [

"Gas checkout kak 🔥",

"Anjay rame banget hari ini.",

"Aku cuma speedrun belanja.",

"Semoga nggak lama ya 😭",

"Kak aku lagi ngejar waktu.",

"Aku harus cabut bentar lagi.",

"Take your time tapi jangan lama-lama 😭",

"Belanja dulu sebelum dompet nangis.",

"Semoga saldo aman.",

"Semoga nggak ada plot twist."

];
const patientDialogs = [

"Silakan diperiksa dulu.",

"Tidak apa-apa, saya menunggu.",

"Memastikan uang asli itu penting.",

"Pelan-pelan saja ya.",

"Saya masih ada waktu.",

"Yang penting teliti.",

"Tidak perlu terburu-buru.",

"Silakan dicek semuanya.",

"Lebih baik aman.",

"Saya mengerti prosedurnya."

];
const hurryDialogs = [

"Maaf ya saya agak buru-buru.",

"Bisa agak cepat kak?",

"Saya ada urusan setelah ini.",

"Antriannya lumayan panjang ya.",

"Saya masih harus pergi lagi.",

"Boleh dipercepat sedikit?",

"Saya sedang dikejar waktu.",

"Semoga cepat selesai.",

"Masih ada agenda lain nih.",

"Tolong agak cepat ya."

];
const suspiciousDialogs = [

"Gak usah dicek lama-lama.",

"Langsung diterima aja kak.",

"Aman kok uangnya.",

"Santai aja kak.",

"Udah biasa kok.",

"Gak perlu diterawang segala.",

"Kayaknya gak perlu dicek.",

"Cepet aja ya.",

"Saya buru-buru banget.",

"Langsung masukin aja."

];
const angryDialogs = [

"Kok lama banget sih?",

"Saya jadi telat nih!",

"Ini kasir apa ujian?",

"Aduh saya buru-buru!",

"Serius masih diperiksa?",

"Saya udah nunggu lama.",

"Antrian makin panjang.",

"Kenapa lama sekali?",

"Tolong dipercepat.",

"Saya mulai kesal."

];
const fakeMoneyResponses = [

"Serius? Saya tidak tahu kalau itu palsu.",

"Saya dapat uang itu dari kembalian.",

"Wah saya juga baru sadar.",

"Terima kasih sudah memberi tahu.",

"Saya kira itu asli.",

"Pantas terasa aneh.",

"Saya akan menukarnya nanti.",

"Waduh saya tidak sengaja.",

"Terima kasih sudah teliti.",

"Saya akan lebih hati-hati."

];
const rejectedRealMoneyResponses = [

"Loh ini uang asli.",

"Saya ambil dari ATM tadi.",

"Kenapa ditolak?",

"Saya keberatan dengan keputusan ini.",

"Uangnya masih bagus kok.",

"Saya tidak setuju.",

"Padahal itu uang asli.",

"Kasirnya salah ya?",

"Ngaco lo ngab.",

"Wah nyawit ni kasir."

];

/* ==========================================
   RANDOM HELPER
========================================== */

function randomItem(array){

    return array[
        Math.floor(
            Math.random() * array.length
        )
    ];

}
/* ==========================================
   CURRENT CUSTOMER
========================================== */

let currentCustomer = null;

/* ==========================================
   GENERATE CUSTOMER
========================================== */

function generateCustomer(){

    const customerName =
    randomItem(customerNames);

    let patience =
    randomItem(patienceLevels);

    let dialog = "";

    if(
        patience.name ===
        "Sangat Sabar"
    ){

        dialog =
        randomItem(patientDialogs);

    }

    else if(
        patience.name ===
        "Sabar"
    ){

        dialog =
        randomItem(patientDialogs);

    }

    else if(
        patience.name ===
        "Terburu-buru"
    ){

        dialog =
        randomItem(hurryDialogs);

    }

    else if(
        patience.name ===
        "Sangat Terburu-buru"
    ){

        dialog =
        randomItem(genZDialogs);

    }

    else{

        dialog =
        randomItem(
            suspiciousDialogs
        );

    }

    const bonusTime =
    currentPlayer
    ?
    currentPlayer.patienceUpgrade * 4
    :
    0;

    currentCustomer = {

        name:customerName,

        patienceType:
        patience.name,

        patience:

        patience.seconds
        +
        bonusTime,

        dialog

    };

    renderCustomer();

}
function renderCustomer(){

    document
    .getElementById(
        "customerName"
    )
    .textContent =
    currentCustomer.name;

    document
    .getElementById(
        "customerPatience"
    )
    .textContent =

    "Kesabaran: " +

    currentCustomer.patienceType;

    document
    .getElementById(
        "customerDialog"
    )
    .textContent =
    currentCustomer.dialog;

}
/* ==========================================
   CUSTOMER TIMER
========================================== */

let customerTimer = null;

function startCustomerTimer(){

    clearInterval(
        customerTimer
    );

    let timeLeft =
    currentCustomer.patience;

    document
    .getElementById(
        "timerDisplay"
    )
    .textContent =
    timeLeft;

    customerTimer =
    setInterval(()=>{

        timeLeft--;

        document
        .getElementById(
            "timerDisplay"
        )
        .textContent =
        timeLeft;

        if(timeLeft <= 10){

            document
            .getElementById(
                "timerDisplay"
            )
            .style.color =
            "red";
        }

        if(timeLeft <= 0){

            customerLeave();

        }

    },1000);

}
function customerLeave(){

    clearInterval(
        customerTimer
    );

    AudioManager.play(
        AudioManager.angry
    );

    currentPlayer.mistakes++;

    saveCurrentPlayer();

    alert(

        randomItem(
            angryDialogs
        )

    );

}
function startCustomer(){

    generateCustomer();

    startCustomerTimer();

}
/* ==========================================
   BAGIAN 5
   DATABASE BARANG + SISTEM BELANJA
========================================== */


/* ==========================================
   ITEM DATABASE
========================================== */

const storeItems = [

    {name:"Beras 5kg",price:68000},
    {name:"Beras Premium",price:79000},
    {name:"Gula Pasir",price:17000},
    {name:"Tepung Terigu",price:14000},
    {name:"Minyak Goreng",price:22000},
    {name:"Mie Instan",price:3500},
    {name:"Telur Ayam",price:32000},
    {name:"Susu UHT",price:18000},
    {name:"Kopi Sachet",price:2500},
    {name:"Teh Celup",price:9000},

    {name:"Air Mineral",price:5000},
    {name:"Roti Tawar",price:18000},
    {name:"Roti Coklat",price:9000},
    {name:"Biskuit Kaleng",price:38000},
    {name:"Wafer Coklat",price:12000},
    {name:"Keripik Kentang",price:16000},
    {name:"Sosis Frozen",price:28000},
    {name:"Nugget Ayam",price:47000},
    {name:"Bakso Frozen",price:35000},
    {name:"Es Krim Cup",price:12000},

    {name:"Sabun Mandi",price:7000},
    {name:"Shampoo",price:27000},
    {name:"Pasta Gigi",price:15000},
    {name:"Sikat Gigi",price:11000},
    {name:"Detergen",price:25000},
    {name:"Pewangi Pakaian",price:18000},
    {name:"Pembersih Lantai",price:24000},
    {name:"Tisu Wajah",price:10000},
    {name:"Tisu Gulung",price:14000},
    {name:"Hand Sanitizer",price:19000},

    {name:"Saus Sambal",price:13000},
    {name:"Kecap Manis",price:16000},
    {name:"Mayones",price:18000},
    {name:"Mentega",price:15000},
    {name:"Keju Slice",price:29000},
    {name:"Yogurt",price:13000},
    {name:"Sereal",price:37000},
    {name:"Coklat Batang",price:15000},
    {name:"Permen Mint",price:4000},
    {name:"Jus Kotak",price:8000},

    {name:"Power Bank",price:120000},
    {name:"Kabel Charger",price:35000},
    {name:"Lampu LED",price:28000},
    {name:"Baterai AA",price:12000},
    {name:"Pulpen",price:4000},
    {name:"Buku Tulis",price:6000},
    {name:"Map Plastik",price:5000},
    {name:"Masker",price:10000},
    {name:"Payung Lipat",price:59000},
    {name:"Botol Minum",price:45000},

    {name:"Boneka Mini",price:35000},
    {name:"Mobil Mainan",price:42000},
    {name:"Puzzle Anak",price:30000},
    {name:"Kartu Uno",price:27000},
    {name:"Snack Pedas",price:11000},
    {name:"Snack Rumput Laut",price:13000},
    {name:"Kurma",price:38000},
    {name:"Madu",price:65000},
    {name:"Vitamin C",price:28000},
    {name:"Obat Flu",price:19000},

    {name:"Rice Cooker Mini",price:199000},
    {name:"Setrika",price:145000},
    {name:"Blender",price:225000},
    {name:"Kipas Meja",price:169000},
    {name:"Headset",price:99000},
    {name:"Mouse Wireless",price:89000},
    {name:"Keyboard",price:149000},
    {name:"Flashdisk 32GB",price:85000},
    {name:"Speaker Mini",price:135000},
    {name:"Tripod HP",price:75000},

    {name:"Matcha Latte",price:22000},
    {name:"Cold Brew Coffee",price:25000},
    {name:"Protein Bar",price:18000},
    {name:"Granola",price:37000},
    {name:"Kimchi",price:45000},
    {name:"Mochi",price:28000},
    {name:"Takoyaki Frozen",price:42000},
    {name:"Ramen Instan",price:19000},
    {name:"Croissant",price:17000},
    {name:"Cheesecake Slice",price:26000}

];


/* ==========================================
   CURRENT SHOPPING
========================================== */

let currentShopping = [];
let currentTotal = 0;


/* ==========================================
   FORMAT RUPIAH
========================================== */

function formatRupiah(number){

    return "Rp" +
    number.toLocaleString("id-ID");

}


/* ==========================================
   RANDOM UNIQUE ITEM
========================================== */

function getRandomItems(total){

    const pool = [...storeItems];

    const result = [];

    for(let i=0;i<total;i++){

        if(pool.length <= 0){
            break;
        }

        const index =
        Math.floor(
            Math.random() *
            pool.length
        );

        result.push(
            pool[index]
        );

        pool.splice(index,1);

    }

    return result;

}


/* ==========================================
   CART SIZE BY UPGRADE
========================================== */

function getCartSize(){

    let upgrade =
    currentPlayer
    ?
    currentPlayer.cartUpgrade
    :
    0;

    if(upgrade === 0){

        return randomBetween(2,4);

    }

    if(upgrade === 1){

        return randomBetween(3,5);

    }

    if(upgrade === 2){

        return randomBetween(4,7);

    }

    if(upgrade === 3){

        return randomBetween(5,9);

    }

    if(upgrade === 4){

        return randomBetween(7,12);

    }

    return randomBetween(9,15);

}


/* ==========================================
   RANDOM BETWEEN
========================================== */

function randomBetween(min,max){

    return Math.floor(
        Math.random() *
        (max - min + 1)
    ) + min;

}


/* ==========================================
   GENERATE SHOPPING
========================================== */

function generateShopping(){

    currentShopping = [];

    currentTotal = 0;

    const totalItems =
    getCartSize();

    const selectedItems =
    getRandomItems(
        totalItems
    );

    selectedItems.forEach(item=>{

        const quantity =
        randomBetween(1,3);

        const subtotal =
        item.price *
        quantity;

        currentShopping.push({

            name:item.name,

            quantity,

            price:item.price,

            subtotal

        });

        currentTotal += subtotal;

    });

    renderShopping();

}


/* ==========================================
   RENDER SHOPPING
========================================== */

function renderShopping(){

    const shoppingList =
    document.getElementById(
        "shoppingList"
    );

    shoppingList.innerHTML = "";

    currentShopping.forEach(item=>{

        const row =
        document.createElement("div");

        row.className =
        "shopping-row";

        row.innerHTML = `

        <div class="item-name">

            ${item.name}

        </div>

        <div class="item-qty">

            x${item.quantity}

        </div>

        <div class="item-price">

            ${formatRupiah(
                item.subtotal
            )}

        </div>

        `;

        shoppingList.appendChild(
            row
        );

    });

    document
    .getElementById(
        "totalPrice"
    )
    .textContent =
    formatRupiah(
        currentTotal
    );

}


/* ==========================================
   CUSTOMER START FLOW
========================================== */

function startCustomer(){

    generateCustomer();

    generateShopping();

    startCustomerTimer();

}


/* ==========================================
   SHOPPING ROW STYLE HELPER
========================================== */

function createShoppingDivider(){

    const shoppingList =
    document.getElementById(
        "shoppingList"
    );

    const divider =
    document.createElement(
        "hr"
    );

    shoppingList.appendChild(
        divider
    );

}


/* ==========================================
   CUSTOMER COUNTER
========================================== */

let customersToday = 0;


/* ==========================================
   NEXT CUSTOMER
========================================== */

function nextCustomer(){

    customersToday++;

    if(customersToday >= 12){

        closeStoreDay();

        return;
    }

    startCustomer();

}


/* ==========================================
   CLOSE STORE DAY
========================================== */

function closeStoreDay(){

    clearInterval(
        customerTimer
    );

    document
    .getElementById(
        "dayReportModal"
    )
    .classList.remove(
        "hidden"
    );

}


/* ==========================================
   START FIRST CUSTOMER
========================================== */

document
.getElementById(
    "playBtn"
)
.addEventListener(

"click",

()=>{

    customersToday = 0;

    startCustomer();

}

);
/* ==========================================
   BAGIAN 6
   GENERATOR UANG
   SISTEM UANG PALSU
========================================== */


/* ==========================================
   NOMINAL UANG
========================================== */

const moneyDenominations = [

    1000,
    2000,
    5000,
    10000,
    20000,
    50000,
    100000

];


/* ==========================================
   CURRENT MONEY
========================================== */

let currentMoney = [];

let selectedMoney = null;


/* ==========================================
   FAKE MONEY CHANCE
========================================== */

function getFakeMoneyCount(){

    const day =
    currentPlayer.currentDay;

    if(day <= 4){

        return Math.random() < 0.01
        ? 1
        : 0;

    }

    if(day <= 10){

        const roll =
        Math.random();

        if(roll < 0.02){

            return 1;

        }

        return 0;

    }

    const roll =
    Math.random();

    if(roll < 0.03){

        return 1;

    }

    if(roll < 0.038){

        return 2;

    }

    if(roll < 0.04){

        return 3;

    }

    return 0;

}


/* ==========================================
   DIFFICULTY
========================================== */

function getDifficultyLevel(){

    const day =
    currentPlayer.currentDay;

    if(day <= 4){

        return 1;

    }

    if(day <= 15){

        return 2;

    }

    return 3;

}


/* ==========================================
   CREATE REAL MONEY
========================================== */

function createRealMoney(
    id,
    value
){

    return {

        id,

        value,

        fake:false,

        difficulty:getDifficultyLevel(),

        clues:{

            lihat:
            generateLihatClue(false),

            raba:
            generateRabaClue(false),

            terawang:
            generateTerawangClue(false)

        }

    };

}


/* ==========================================
   CREATE FAKE MONEY
========================================== */

function createFakeMoney(
    id,
    value
){

    return {

        id,

        value,

        fake:true,

        difficulty:getDifficultyLevel(),

        clues:{

            lihat:
            generateLihatClue(true),

            raba:
            generateRabaClue(true),

            terawang:
            generateTerawangClue(true)

        }

    };

}


/* ==========================================
   GENERATE PAYMENT
========================================== */

function generatePayment(){

    currentMoney = [];

    let remaining =
    currentTotal;

    let moneyId = 1;

    while(remaining > 0){

        const possible =
        moneyDenominations.filter(

            n=>n <= remaining

        );

        let value =
        possible[
            Math.floor(
                Math.random() *
                possible.length
            )
        ];

        currentMoney.push(

            createRealMoney(
                moneyId++,
                value
            )

        );

        remaining -= value;

    }

    const bonusMoney =
    randomBetween(0,3);

    for(

        let i = 0;

        i < bonusMoney;

        i++

    ){

        currentMoney.push(

            createRealMoney(

                moneyId++,

                randomItem(
                    moneyDenominations
                )

            )

        );

    }

    injectFakeMoney();

    shuffleMoney();

    renderMoney();

    generateSuspectList();

}


/* ==========================================
   SHUFFLE MONEY
========================================== */

function shuffleMoney(){

    for(

        let i =
        currentMoney.length - 1;

        i > 0;

        i--

    ){

        const j =
        Math.floor(
            Math.random() *
            (i + 1)
        );

        [
            currentMoney[i],
            currentMoney[j]

        ] = [

            currentMoney[j],
            currentMoney[i]

        ];

    }

}


/* ==========================================
   INJECT FAKE MONEY
========================================== */

function injectFakeMoney(){

    let fakeCount =
    getFakeMoneyCount();

    if(
        fakeCount <= 0
    ){
        return;
    }

    const indexes = [];

    while(

        indexes.length <
        fakeCount

    ){

        const index =
        Math.floor(

            Math.random() *

            currentMoney.length

        );

        if(
            !indexes.includes(index)
        ){

            indexes.push(index);

        }

    }

    indexes.forEach(index=>{

        const money =
        currentMoney[index];

        currentMoney[index] =

        createFakeMoney(

            money.id,

            money.value

        );

    });

}


/* ==========================================
   RENDER MONEY
========================================== */

function renderMoney(){

    const grid =
    document.getElementById(
        "moneyGrid"
    );

    grid.innerHTML = "";

    currentMoney.forEach(money=>{

        const card =
        document.createElement(
            "div"
        );

        card.className =

        "money-card " +

        getMoneyClass(
            money.value
        );

        card.dataset.id =
        money.id;

        card.innerHTML =

        `
        <div class="money-number">
            #${money.id}
        </div>

        <div class="money-value">
            ${formatRupiah(
                money.value
            )}
        </div>
        `;

        card.addEventListener(

            "click",

            ()=>{

                selectMoney(
                    money.id
                );

            }

        );

        grid.appendChild(
            card
        );

    });

}


/* ==========================================
   MONEY COLOR
========================================== */

function getMoneyClass(value){

    switch(value){

        case 1000:
        return "rp1000";

        case 2000:
        return "rp2000";

        case 5000:
        return "rp5000";

        case 10000:
        return "rp10000";

        case 20000:
        return "rp20000";

        case 50000:
        return "rp50000";

        case 100000:
        return "rp100000";

    }

}


/* ==========================================
   SELECT MONEY
========================================== */

function selectMoney(id){

    selectedMoney =

    currentMoney.find(

        money=>

        money.id === id

    );

    document

    .querySelectorAll(
        ".money-card"
    )

    .forEach(card=>{

        card.classList.remove(
            "selected"
        );

    });

    document

    .querySelector(

        `[data-id="${id}"]`

    )

    .classList.add(
        "selected"
    );

}


/* ==========================================
   SUSPECT LIST
========================================== */

let selectedSuspects = [];


/* ==========================================
   GENERATE SUSPECT
========================================== */

function generateSuspectList(){

    selectedSuspects = [];

    const container =

    document.getElementById(
        "suspectList"
    );

    container.innerHTML = "";

    currentMoney.forEach(money=>{

        const label =
        document.createElement(
            "label"
        );

        label.className =
        "suspect-item";

        label.innerHTML =

        `
        <input
        type="checkbox"
        value="${money.id}">

        Uang #${money.id}
        `;

        const checkbox =

        label.querySelector(
            "input"
        );

        checkbox.addEventListener(

            "change",

            ()=>{

                if(
                    checkbox.checked
                ){

                    selectedSuspects.push(
                        money.id
                    );

                }else{

                    selectedSuspects =

                    selectedSuspects
                    .filter(

                        id=>

                        id !== money.id

                    );

                }

            }

        );

        container.appendChild(
            label
        );

    });

}


/* ==========================================
   START CUSTOMER OVERRIDE
========================================== */

function startCustomer(){

    generateCustomer();

    generateShopping();

    generatePayment();

    startCustomerTimer();

}
/* ==========================================
   BAGIAN 7
   SISTEM 3D
   DILIHAT
   DIRABA
   DITERAWANG
========================================== */


/* ==========================================
   CLUE DATABASE
========================================== */


/* ==========================================
   DILIHAT ASLI
========================================== */

const lihatRealClues = [

"Nomor seri terlihat sangat jelas dan rapi.",
"Warna uang terlihat tajam dan konsisten.",
"Gambar pahlawan tercetak dengan detail yang baik.",
"Tidak ada noda tinta yang mencurigakan.",
"Cetakan terlihat presisi dan tidak bergeser.",
"Warna dasar uang tampak normal.",
"Nomor seri memiliki jarak yang konsisten.",
"Detail ornamen terlihat jelas.",
"Tulisan kecil masih dapat dibaca.",
"Gambar utama tampak tajam.",

"Nomor seri tercetak dengan baik.",
"Tinta terlihat menyatu dengan kertas.",
"Cetak warna tampak berkualitas.",
"Tidak terlihat kejanggalan pada sisi uang.",
"Garis desain terlihat rapi.",

"Warna terlihat sedikit pudar karena usia pemakaian namun masih wajar.",
"Sudut uang agak kusut tetapi cetakan tetap jelas.",
"Terdapat lipatan bekas penggunaan normal.",
"Uang tampak sudah lama beredar namun ciri visual masih baik.",
"Terdapat noda ringan akibat penggunaan sehari-hari."

];


/* ==========================================
   DILIHAT PALSU MUDAH
========================================== */

const lihatFakeEasy = [

"Nomor seri terlihat buram dan tidak rapi.",
"Warna tampak terlalu pudar.",
"Cetakan terlihat pecah di beberapa bagian.",
"Gambar utama terlihat agak blur.",
"Tinta terlihat terlalu mengkilap.",
"Nomor seri tampak tidak sejajar.",
"Detail ornamen terlihat kabur.",
"Sebagian tulisan kecil sulit dibaca.",
"Warna tampak tidak merata.",
"Ada kejanggalan pada hasil cetakan."

];


/* ==========================================
   DILIHAT PALSU SULIT
========================================== */

const lihatFakeHard = [

"Nomor seri terlihat normal tetapi tinta sedikit terlalu tebal.",
"Warna tampak hampir sama dengan uang asli.",
"Ada perbedaan kecil pada ketajaman cetakan.",
"Sebagian detail tampak sedikit kurang presisi.",
"Ornamen terlihat baik namun ada ketidakkonsistenan kecil.",
"Terdapat perbedaan tipis pada warna tertentu.",
"Cetakan tampak sangat baik tetapi terasa kurang tajam jika diamati lama.",
"Hampir tidak ada kejanggalan visual.",
"Perlu pengamatan teliti untuk menemukan perbedaannya.",
"Visual uang tampak meyakinkan."

];


/* ==========================================
   DIRABA ASLI
========================================== */

const rabaRealClues = [

"Bagian tertentu terasa kasar.",
"Terdapat tekstur timbul yang jelas.",
"Cetakan utama terasa menonjol.",
"Permukaan memiliki tekstur khas uang Rupiah.",
"Tekstur terasa konsisten.",
"Terdapat area yang terasa lebih kasar.",
"Cetakan timbul mudah dirasakan.",
"Kertas terasa kokoh.",
"Tekstur tidak terlalu halus.",
"Permukaan terasa normal untuk uang asli."

];


/* ==========================================
   DIRABA PALSU MUDAH
========================================== */

const rabaFakeEasy = [

"Permukaan terasa terlalu halus.",
"Tidak terasa adanya cetakan timbul.",
"Kertas terasa seperti hasil fotokopi.",
"Tekstur terasa aneh.",
"Permukaan terasa licin.",
"Tidak ada bagian kasar yang terasa.",
"Kertas terasa tipis.",
"Tekstur tidak konsisten.",
"Permukaan terasa datar.",
"Cetakan timbul tidak ditemukan."

];


/* ==========================================
   DIRABA PALSU SULIT
========================================== */

const rabaFakeHard = [

"Sebagian area terasa timbul tetapi tidak konsisten.",
"Tekstur hampir menyerupai uang asli.",
"Ada sedikit perbedaan pada area tertentu.",
"Kertas terasa cukup meyakinkan.",
"Perbedaan tekstur sangat tipis.",
"Permukaan terasa normal namun sedikit terlalu halus.",
"Terdapat bagian timbul tetapi kurang tegas.",
"Tekstur hampir sempurna.",
"Perlu perabaan teliti untuk menemukan kejanggalan.",
"Kesan pertama terasa normal."

];


/* ==========================================
   DITERAWANG ASLI
========================================== */

const terawangRealClues = [

"Watermark terlihat jelas.",
"Benang pengaman terlihat utuh.",
"Gambar saling isi menyatu sempurna.",
"Watermark tampak tajam.",
"Benang pengaman terlihat sesuai posisi.",
"Gambar tersembunyi terlihat normal.",
"Watermark mudah dikenali.",
"Benang pengaman tampak menyatu dengan uang.",
"Tidak ditemukan kejanggalan saat diterawang.",
"Seluruh fitur keamanan tampak baik."

];


/* ==========================================
   DITERAWANG PALSU MUDAH
========================================== */

const terawangFakeEasy = [

"Watermark tidak terlihat.",
"Benang pengaman hilang.",
"Gambar saling isi tidak menyatu.",
"Watermark terlihat sangat samar.",
"Benang pengaman tampak dicetak.",
"Fitur keamanan tidak ditemukan.",
"Watermark tampak tidak wajar.",
"Gambar saling isi bergeser.",
"Benang pengaman tidak tampak.",
"Keamanan visual gagal ditemukan."

];


/* ==========================================
   DITERAWANG PALSU SULIT
========================================== */

const terawangFakeHard = [

"Watermark terlihat namun kurang jelas.",
"Benang pengaman tampak sedikit bergeser.",
"Gambar saling isi hampir menyatu sempurna.",
"Watermark tampak sedikit berbeda.",
"Benang pengaman terlihat tetapi kurang meyakinkan.",
"Ada perbedaan kecil pada fitur keamanan.",
"Perlu ketelitian tinggi saat diterawang.",
"Watermark tampak cukup baik namun tidak sempurna.",
"Fitur keamanan terlihat hampir normal.",
"Perbedaannya sangat tipis."

];


/* ==========================================
   GENERATE CLUE
========================================== */

function generateLihatClue(isFake){

    const difficulty =
    getDifficultyLevel();

    if(!isFake){

        return randomItem(
            lihatRealClues
        );

    }

    if(difficulty === 1){

        return randomItem(
            lihatFakeEasy
        );

    }

    return randomItem(
        lihatFakeHard
    );

}


function generateRabaClue(isFake){

    const difficulty =
    getDifficultyLevel();

    if(!isFake){

        return randomItem(
            rabaRealClues
        );

    }

    if(difficulty === 1){

        return randomItem(
            rabaFakeEasy
        );

    }

    return randomItem(
        rabaFakeHard
    );

}


function generateTerawangClue(isFake){

    const difficulty =
    getDifficultyLevel();

    if(!isFake){

        return randomItem(
            terawangRealClues
        );

    }

    if(difficulty === 1){

        return randomItem(
            terawangFakeEasy
        );

    }

    return randomItem(
        terawangFakeHard
    );

}


/* ==========================================
   INSPECTION RESULT
========================================== */

const inspectionResult =

document.getElementById(
    "inspectionResult"
);


/* ==========================================
   SHOW MESSAGE
========================================== */

function showInspection(text){

    inspectionResult.innerHTML =

    `
    <strong>
    Uang #${selectedMoney.id}
    (${formatRupiah(selectedMoney.value)})
    </strong>

    <br><br>

    ${text}
    `;

}


/* ==========================================
   DILIHAT BUTTON
========================================== */

document
.getElementById(
    "lihatBtn"
)
.addEventListener(

"click",

()=>{

    if(!selectedMoney){

        alert(
            "Pilih uang terlebih dahulu."
        );

        return;

    }

    AudioManager.play(
        AudioManager.click
    );

    showInspection(

        selectedMoney
        .clues
        .lihat

    );

}

);


/* ==========================================
   DIRABA BUTTON
========================================== */

document
.getElementById(
    "rabaBtn"
)
.addEventListener(

"click",

()=>{

    if(!selectedMoney){

        alert(
            "Pilih uang terlebih dahulu."
        );

        return;

    }

    AudioManager.play(
        AudioManager.click
    );

    showInspection(

        selectedMoney
        .clues
        .raba

    );

}

);


/* ==========================================
   DITERAWANG BUTTON
========================================== */

document
.getElementById(
    "terawangBtn"
)
.addEventListener(

"click",

()=>{

    if(!selectedMoney){

        alert(
            "Pilih uang terlebih dahulu."
        );

        return;

    }

    AudioManager.play(
        AudioManager.click
    );

    showInspection(

        selectedMoney
        .clues
        .terawang

    );

}

);


/* ==========================================
   INSPECTION HISTORY
========================================== */

let inspectedMoney = {};


/* ==========================================
   TRACK INSPECTION
========================================== */

function markInspection(

    moneyId,

    method

){

    if(

        !inspectedMoney[
            moneyId
        ]

    ){

        inspectedMoney[
            moneyId
        ] = {

            lihat:false,
            raba:false,
            terawang:false

        };

    }

    inspectedMoney[
        moneyId
    ][method] = true;

}


/* ==========================================
   UPDATE BUTTONS
========================================== */

document
.getElementById(
    "lihatBtn"
)
.addEventListener(

"click",

()=>{

    if(selectedMoney){

        markInspection(
            selectedMoney.id,
            "lihat"
        );

    }

}

);

document
.getElementById(
    "rabaBtn"
)
.addEventListener(

"click",

()=>{

    if(selectedMoney){

        markInspection(
            selectedMoney.id,
            "raba"
        );

    }

}

);

document
.getElementById(
    "terawangBtn"
)
.addEventListener(

"click",

()=>{

    if(selectedMoney){

        markInspection(
            selectedMoney.id,
            "terawang"
        );

    }

}

);


/* ==========================================
   RESET INSPECTION
========================================== */

function resetInspectionData(){

    inspectedMoney = {};

    selectedMoney = null;

    inspectionResult.innerHTML =

    `
    Pilih uang lalu lakukan
    pemeriksaan Dilihat,
    Diraba, atau Diterawang.
    `;

}


/* ==========================================
   CUSTOMER START OVERRIDE
========================================== */

function startCustomer(){

    resetInspectionData();

    generateCustomer();

    generateShopping();

    generatePayment();

    startCustomerTimer();

}


/* ==========================================
   NEWS SYSTEM
========================================== */

function showFakeMoneyNews(){

    const day =
    currentPlayer.currentDay;

    if(day === 5){

        alert(
        "⚠️ Informasi: Peredaran uang palsu mulai meningkat. Kasir dihimbau memeriksa uang dengan metode 3D."
        );

    }

    if(day === 10){

        alert(
        "⚠️ Bank Indonesia mengingatkan masyarakat agar lebih teliti memeriksa uang yang diterima."
        );

    }

    if(day === 16){

        alert(
        "🚨 Peringatan: Kasus uang palsu meningkat. Tetap waspada terhadap uang yang tampak hampir seperti asli."
        );

    }

}
/* ==========================================
   BAGIAN 8
   TERIMA UANG
   TOLAK UANG
   SKOR
   KOIN
   GAME OVER
========================================== */


/* ==========================================
   PLAYER DATA DEFAULT
========================================== */

if(!currentPlayer.score){

    currentPlayer.score = 0;

}

if(!currentPlayer.coins){

    currentPlayer.coins = 0;

}

if(!currentPlayer.fakeFound){

    currentPlayer.fakeFound = 0;

}

if(!currentPlayer.correctStreak){

    currentPlayer.correctStreak = 0;

}


/* ==========================================
   UPDATE HUD
========================================== */

function updateHUD(){

    document
    .getElementById(
        "scoreDisplay"
    )
    .textContent =
    currentPlayer.score;

    document
    .getElementById(
        "coinDisplay"
    )
    .textContent =
    currentPlayer.coins;

    document
    .getElementById(
        "mistakeDisplay"
    )
    .textContent =
    currentPlayer.mistakes;

}


/* ==========================================
   GET FAKE MONEY
========================================== */

function getFakeMoney(){

    return currentMoney.filter(

        money => money.fake

    );

}


/* ==========================================
   GET REAL MONEY
========================================== */

function getRealMoney(){

    return currentMoney.filter(

        money => !money.fake

    );

}


/* ==========================================
   CHECK SUSPECTS
========================================== */

function suspectAnswerCorrect(){

    const fakeIds =

    getFakeMoney()

    .map(m=>m.id)

    .sort();

    const selected =

    [...selectedSuspects]

    .sort();

    return JSON.stringify(
        fakeIds
    ) ===

    JSON.stringify(
        selected
    );

}


/* ==========================================
   REWARD PERFECT
========================================== */

function rewardCorrect(){

    currentPlayer.correctStreak++;

    if(

        currentPlayer.correctStreak >= 5

    ){

        currentPlayer.score += 200;

        currentPlayer.coins += 50;

        currentPlayer.correctStreak = 0;

        alert(
            "🔥 Bonus Combo +200 Skor!"
        );

    }

}


/* ==========================================
   FAIL STREAK
========================================== */

function resetStreak(){

    currentPlayer.correctStreak = 0;

}


/* ==========================================
   ACCEPT MONEY
========================================== */

document
.getElementById(
    "acceptBtn"
)
.addEventListener(

"click",

acceptMoney

);


function acceptMoney(){

    clearInterval(
        customerTimer
    );

    const fakeMoney =
    getFakeMoney();

    /* ==========================
       ADA UANG PALSU
    ========================== */

    if(

        fakeMoney.length > 0

    ){

        AudioManager.play(
            AudioManager.wrong
        );

        currentPlayer.score -= 100;

        currentPlayer.mistakes++;

        resetStreak();

        alert(

        "❌ Kamu menerima uang palsu!"

        );

        angryCustomer();

        checkGameOver();

        updateHUD();

        saveCurrentPlayer();

        nextCustomer();

        return;

    }

    /* ==========================
       SEMUA ASLI
    ========================== */

    AudioManager.play(
        AudioManager.correct
    );

    currentPlayer.score += 50;

    currentPlayer.coins += 10;

    rewardCorrect();

    alert(

        "✅ Semua uang asli."

    );

    updateHUD();

    saveCurrentPlayer();

    nextCustomer();

}


/* ==========================================
   REJECT MONEY
========================================== */

document
.getElementById(
    "rejectBtn"
)
.addEventListener(

"click",

rejectMoney

);


function rejectMoney(){

    clearInterval(
        customerTimer
    );

    const fakeMoney =
    getFakeMoney();

    /* ==========================
       TIDAK ADA PALSU
    ========================== */

    if(

        fakeMoney.length === 0

    ){

        AudioManager.play(
            AudioManager.wrong
        );

        currentPlayer.score -= 50;

        currentPlayer.mistakes++;

        resetStreak();

        alert(

            randomItem(
                rejectedRealMoneyResponses
            )

        );

        checkGameOver();

        updateHUD();

        saveCurrentPlayer();

        nextCustomer();

        return;

    }

    /* ==========================
       ADA PALSU
    ========================== */

    if(

        suspectAnswerCorrect()

    ){

        AudioManager.play(
            AudioManager.correct
        );

        const totalFake =
        fakeMoney.length;

        currentPlayer.score +=

        totalFake * 100;

        currentPlayer.coins +=

        totalFake * 15;

        currentPlayer.fakeFound +=

        totalFake;

        rewardCorrect();

        alert(

            randomItem(
                fakeMoneyResponses
            )

        );

    }

    else{

        AudioManager.play(
            AudioManager.wrong
        );

        currentPlayer.score -= 75;

        currentPlayer.mistakes++;

        resetStreak();

        alert(

        "❌ Kamu salah menentukan uang palsu."

        );

        angryCustomer();

        checkGameOver();

    }

    updateHUD();

    saveCurrentPlayer();

    nextCustomer();

}


/* ==========================================
   CUSTOMER ANGRY
========================================== */

function angryCustomer(){

    AudioManager.play(
        AudioManager.angry
    );

    const dialog =

    randomItem(
        angryDialogs
    );

    alert(
        dialog
    );

}


/* ==========================================
   GAME OVER CHECK
========================================== */

function checkGameOver(){

    if(

        currentPlayer.mistakes >= 15

    ){

        gameOver();

    }

}


/* ==========================================
   GAME OVER
========================================== */

function gameOver(){

    clearInterval(
        customerTimer
    );

    document
    .getElementById(
        "gameOverModal"
    )
    .classList.remove(
        "hidden"
    );

    document
    .getElementById(
        "gameOverStats"
    )
    .innerHTML =

    `
    <p>
    Hari Tercapai:
    ${currentPlayer.currentDay}
    </p>

    <p>
    Skor:
    ${currentPlayer.score}
    </p>

    <p>
    Uang Palsu Ditemukan:
    ${currentPlayer.fakeFound}
    </p>

    <p>
    Kesalahan:
    ${currentPlayer.mistakes}/15
    </p>
    `;

}


/* ==========================================
   RESTART GAME
========================================== */

document
.getElementById(
    "restartBtn"
)
.addEventListener(

"click",

()=>{

    currentPlayer.currentDay = 1;

    currentPlayer.score = 0;

    currentPlayer.mistakes = 0;

    currentPlayer.correctStreak = 0;

    customersToday = 0;

    saveCurrentPlayer();

    location.reload();

}

);


/* ==========================================
   CUSTOMER TIMEOUT
========================================== */

function customerLeave(){

    clearInterval(
        customerTimer
    );

    AudioManager.play(
        AudioManager.angry
    );

    currentPlayer.mistakes++;

    currentPlayer.score -= 25;

    resetStreak();

    alert(

        randomItem(
            angryDialogs
        )

    );

    updateHUD();

    checkGameOver();

    saveCurrentPlayer();

    nextCustomer();

}


/* ==========================================
   DAY END MISTAKE REDUCTION
========================================== */

function reduceMistakesNextDay(){

    if(

        currentPlayer.mistakes > 0

    ){

        currentPlayer.mistakes--;

    }

}


/* ==========================================
   DAY COMPLETE
========================================== */

function finishDay(){

    AudioManager.play(
        AudioManager.day
    );

    reduceMistakesNextDay();

    currentPlayer.currentDay++;

    saveCurrentPlayer();

}


/* ==========================================
   NEXT DAY BUTTON
========================================== */

document
.getElementById(
    "nextDayBtn"
)
.addEventListener(

"click",

()=>{

    finishDay();

    document
    .getElementById(
        "dayReportModal"
    )
    .classList.add(
        "hidden"
    );

    customersToday = 0;

    showFakeMoneyNews();

    updateHUD();

    startCustomer();

}

);


/* ==========================================
   UPDATE HIGH SCORE
========================================== */

function updateHighScore(){

    if(

        currentPlayer.score >

        currentPlayer.highScore

    ){

        currentPlayer.highScore =

        currentPlayer.score;

    }

}


/* ==========================================
   OVERRIDE SAVE
========================================== */

const originalSave =
saveCurrentPlayer;

saveCurrentPlayer =
function(){

    updateHighScore();

    originalSave();

};


/* ==========================================
   INIT HUD
========================================== */

updateHUD();
/* ==========================================
   BAGIAN 9
   UPGRADE SHOP
   LEADERBOARD
   PLAYER STATS
========================================== */


/* ==========================================
   DEFAULT UPGRADE DATA
========================================== */

if(currentPlayer){

    if(currentPlayer.patienceUpgrade === undefined){

        currentPlayer.patienceUpgrade = 0;

    }

    if(currentPlayer.cartUpgrade === undefined){

        currentPlayer.cartUpgrade = 0;

    }

    if(currentPlayer.fakeFound === undefined){

        currentPlayer.fakeFound = 0;

    }

    if(currentPlayer.totalCustomers === undefined){

        currentPlayer.totalCustomers = 0;

    }

}


/* ==========================================
   UPGRADE CONFIG
========================================== */

const upgradeData = [

{

    id:"patience",

    name:"Pelatihan Pelayanan",

    description:
    "+4 detik kesabaran semua pelanggan",

    maxLevel:20,

    getCost(level){

        return 50 + (level * 40);

    }

},

{

    id:"cart",

    name:"Ekspansi Supermarket",

    description:
    "Pelanggan membeli lebih banyak barang",

    maxLevel:10,

    getCost(level){

        return 100 + (level * 75);

    }

}

];


/* ==========================================
   OPEN UPGRADE SHOP
========================================== */

document
.getElementById(
    "upgradeBtn"
)
.addEventListener(

"click",

openUpgradeShop

);


function openUpgradeShop(){

    const modal =

    document.getElementById(
        "upgradeModal"
    );

    modal.classList.remove(
        "hidden"
    );

    renderUpgradeShop();

}


/* ==========================================
   CLOSE UPGRADE SHOP
========================================== */

document
.getElementById(
    "closeUpgrade"
)
.addEventListener(

"click",

()=>{

    document
    .getElementById(
        "upgradeModal"
    )
    .classList.add(
        "hidden"
    );

}

);


/* ==========================================
   RENDER UPGRADE SHOP
========================================== */

function renderUpgradeShop(){

    const list =

    document.getElementById(
        "upgradeList"
    );

    list.innerHTML = "";

    upgradeData.forEach(upgrade=>{

        const level =

        upgrade.id === "patience"

        ?

        currentPlayer.patienceUpgrade

        :

        currentPlayer.cartUpgrade;

        const cost =
        upgrade.getCost(level);

        const card =
        document.createElement(
            "div"
        );

        card.className =
        "upgrade-card";

        card.innerHTML =

        `
        <h3>
        ${upgrade.name}
        </h3>

        <p>
        ${upgrade.description}
        </p>

        <p>
        Level:
        ${level}
        /
        ${upgrade.maxLevel}
        </p>

        <p>
        Harga:
        ${cost} Koin
        </p>

        <button
        onclick="buyUpgrade('${upgrade.id}')">

        Upgrade

        </button>
        `;

        list.appendChild(
            card
        );

    });

}


/* ==========================================
   BUY UPGRADE
========================================== */

function buyUpgrade(type){

    if(type === "patience"){

        const level =
        currentPlayer.patienceUpgrade;

        const cost =
        upgradeData[0]
        .getCost(level);

        if(

            currentPlayer.coins <
            cost

        ){

            alert(
                "Koin tidak cukup."
            );

            return;
        }

        if(level >= 20){

            alert(
                "Level maksimum."
            );

            return;
        }

        currentPlayer.coins -= cost;

        currentPlayer.patienceUpgrade++;

    }

    if(type === "cart"){

        const level =
        currentPlayer.cartUpgrade;

        const cost =
        upgradeData[1]
        .getCost(level);

        if(

            currentPlayer.coins <
            cost

        ){

            alert(
                "Koin tidak cukup."
            );

            return;
        }

        if(level >= 10){

            alert(
                "Level maksimum."
            );

            return;
        }

        currentPlayer.coins -= cost;

        currentPlayer.cartUpgrade++;

    }

    saveCurrentPlayer();

    updateHUD();

    renderUpgradeShop();

}


/* ==========================================
   PLAYER STATS
========================================== */

function addCustomerServed(){

    currentPlayer.totalCustomers++;

}


/* ==========================================
   OVERRIDE NEXT CUSTOMER
========================================== */

const oldNextCustomer =
nextCustomer;

nextCustomer = function(){

    addCustomerServed();

    oldNextCustomer();

};


/* ==========================================
   LEADERBOARD BUTTON
========================================== */

document
.getElementById(
    "leaderboardBtn"
)
.addEventListener(

"click",

openLeaderboard

);


/* ==========================================
   OPEN LEADERBOARD
========================================== */

function openLeaderboard(){

    document
    .getElementById(
        "leaderboardModal"
    )
    .classList.remove(
        "hidden"
    );

    renderLeaderboard();

}


/* ==========================================
   CLOSE LEADERBOARD
========================================== */

document
.getElementById(
    "closeLeaderboard"
)
.addEventListener(

"click",

()=>{

    document
    .getElementById(
        "leaderboardModal"
    )
    .classList.add(
        "hidden"
    );

}

);


/* ==========================================
   RENDER LEADERBOARD
========================================== */

function renderLeaderboard(){

    const container =

    document.getElementById(
        "leaderboardList"
    );

    container.innerHTML = "";

    const players =
    getPlayers();

    players.sort(

        (a,b)=>

        b.highScore -
        a.highScore

    );

    players.forEach(

        (player,index)=>{

        const card =

        document.createElement(
            "div"
        );

        card.className =
        "leaderboard-card";

        card.innerHTML =

        `
        <h3>

        #${index+1}

        ${player.username}

        </h3>

        <p>
        High Score:
        ${player.highScore || 0}
        </p>

        <p>
        Hari:
        ${player.currentDay || 1}
        </p>

        <p>
        Uang Palsu:
        ${player.fakeFound || 0}
        </p>

        <p>
        Pelanggan:
        ${player.totalCustomers || 0}
        </p>
        `;

        container.appendChild(
            card
        );

    });

}


/* ==========================================
   DAY REPORT
========================================== */

function renderDayReport(){

    const report =

    document.getElementById(
        "dayReport"
    );

    report.innerHTML =

    `
    <h3>
    Ringkasan Hari
    </h3>

    <br>

    <p>
    Hari:
    ${currentPlayer.currentDay}
    </p>

    <p>
    Skor:
    ${currentPlayer.score}
    </p>

    <p>
    Koin:
    ${currentPlayer.coins}
    </p>

    <p>
    Kesalahan:
    ${currentPlayer.mistakes}/15
    </p>

    <p>
    Uang Palsu Ditemukan:
    ${currentPlayer.fakeFound}
    </p>

    <p>
    Pelanggan Dilayani:
    ${customersToday}
    </p>

    <p>
    Upgrade Kesabaran:
    Lv.${currentPlayer.patienceUpgrade}
    </p>

    <p>
    Upgrade Keranjang:
    Lv.${currentPlayer.cartUpgrade}
    </p>
    `;

}


/* ==========================================
   OVERRIDE STORE CLOSE
========================================== */

const originalCloseStore =
closeStoreDay;

closeStoreDay =
function(){

    renderDayReport();

    originalCloseStore();

};


/* ==========================================
   PLAYER PROFILE
========================================== */

function getPlayerRank(){

    const score =
    currentPlayer.highScore;

    if(score < 1000){

        return "Kasir Magang";

    }

    if(score < 3000){

        return "Kasir Junior";

    }

    if(score < 7000){

        return "Kasir Senior";

    }

    if(score < 15000){

        return "Supervisor Kasir";

    }

    return "Master CBP";

}


/* ==========================================
   SHOW PROFILE
========================================== */

function showPlayerProfile(){

    alert(

`
Nama:
${currentPlayer.username}

Rank:
${getPlayerRank()}

Skor:
${currentPlayer.score}

High Score:
${currentPlayer.highScore}

Hari:
${currentPlayer.currentDay}

Koin:
${currentPlayer.coins}

Uang Palsu:
${currentPlayer.fakeFound}

Pelanggan:
${currentPlayer.totalCustomers}
`

    );

}


/* ==========================================
   ACHIEVEMENTS
========================================== */

const achievements = [

{
    target:10,
    reward:50,
    text:"Menemukan 10 uang palsu"
},

{
    target:25,
    reward:100,
    text:"Menemukan 25 uang palsu"
},

{
    target:50,
    reward:250,
    text:"Menemukan 50 uang palsu"
},

{
    target:100,
    reward:500,
    text:"Menemukan 100 uang palsu"
}

];


/* ==========================================
   CLAIMED ACHIEVEMENTS
========================================== */

if(currentPlayer){

    if(!currentPlayer.claimedAchievements){

        currentPlayer.claimedAchievements = [];

    }

}


/* ==========================================
   CHECK ACHIEVEMENT
========================================== */

function checkAchievements(){

    achievements.forEach(

        achievement=>{

        if(

            currentPlayer.fakeFound >=

            achievement.target

        ){

            if(

                !currentPlayer
                .claimedAchievements
                .includes(
                    achievement.target
                )

            ){

                currentPlayer.coins +=

                achievement.reward;

                currentPlayer
                .claimedAchievements
                .push(
                    achievement.target
                );

                alert(

                "🏆 Achievement!\n\n" +

                achievement.text +

                "\n\n+" +

                achievement.reward +

                " Koin"

                );

            }

        }

    });

}


/* ==========================================
   OVERRIDE SAVE
========================================== */

const previousSave =
saveCurrentPlayer;

saveCurrentPlayer =
function(){

    checkAchievements();

    previousSave();

};


/* ==========================================
   INITIALIZE
========================================== */

updateHUD();
/* ==========================================
   BAGIAN 10
   EDUKASI CBP
   EVENT HARIAN
   REPUTASI TOKO
   DIALOG PROSEDURAL
========================================== */


/* ==========================================
   FAKTA EDUKASI CBP
========================================== */

const cbpFacts = [

"Metode 3D berarti Dilihat, Diraba, dan Diterawang.",
"Nomor seri yang buram dapat menjadi tanda uang palsu.",
"Cetakan timbul dapat dirasakan pada bagian tertentu uang Rupiah.",
"Watermark asli terlihat jelas saat diterawang.",
"Benang pengaman merupakan salah satu ciri keamanan Rupiah.",
"Merawat Rupiah dengan baik adalah bentuk Cinta Rupiah.",
"Jangan melipat uang secara berlebihan.",
"Jangan mencoret uang Rupiah.",
"Rupiah adalah simbol kedaulatan negara.",
"Kenali ciri keaslian Rupiah sebelum menerima uang.",

"Uang kusut belum tentu palsu.",
"Uang baru belum tentu asli.",
"Selalu periksa lebih dari satu ciri keamanan.",
"Jangan hanya mengandalkan warna uang.",
"Nomor seri pada uang asli dicetak dengan presisi.",
"Watermark tidak boleh tampak seperti hasil cetakan biasa.",
"Benang pengaman tertanam di dalam kertas uang.",
"Uang asli memiliki tekstur khas.",
"Pemeriksaan 3D membantu mendeteksi uang palsu.",
"Rupiah harus diperlakukan dengan baik.",

"Bangga Rupiah berarti menggunakan Rupiah dalam transaksi.",
"Paham Rupiah berarti mengenali keasliannya.",
"Cinta Rupiah berarti merawat fisiknya.",
"Uang palsu dapat merugikan masyarakat.",
"Laporkan temuan uang palsu kepada pihak berwenang.",
"Jangan menyebarkan uang palsu kepada orang lain.",
"Perhatikan kualitas cetakan saat memeriksa uang.",
"Benang pengaman berbeda pada setiap pecahan tertentu.",
"Watermark harus menyatu dengan desain uang.",
"Periksa uang secara teliti sebelum diterima.",

"Uang asli memiliki kualitas cetak tinggi.",
"Beberapa uang palsu sangat mirip uang asli.",
"Kasir merupakan garda depan pencegahan uang palsu.",
"Semakin sering berlatih, semakin mudah mengenali uang palsu.",
"Perhatikan detail kecil saat memeriksa uang.",
"Gunakan metode 3D setiap kali menerima uang tunai.",
"Jangan tergesa-gesa saat memeriksa uang.",
"Ketelitian lebih penting daripada kecepatan.",
"Uang palsu sering gagal meniru fitur keamanan.",
"Kenali Rupiah, lindungi transaksi Anda."

];


/* ==========================================
   SHOW EDUCATION POPUP
========================================== */

function showEducationFact(){

    const fact =

    randomItem(
        cbpFacts
    );

    const modal =

    document.getElementById(
        "educationModal"
    );

    document
    .getElementById(
        "educationText"
    )
    .innerText =
    fact;

    modal.classList.remove(
        "hidden"
    );

}


/* ==========================================
   CLOSE EDUCATION
========================================== */

document
.getElementById(
    "closeEducation"
)
.addEventListener(

"click",

()=>{

    document
    .getElementById(
        "educationModal"
    )
    .classList.add(
        "hidden"
    );

}

);


/* ==========================================
   OVERRIDE NEXT CUSTOMER
========================================== */

const previousNextCustomer =
nextCustomer;

nextCustomer = function(){

    showEducationFact();

    previousNextCustomer();

};


/* ==========================================
   REPUTATION
========================================== */

if(

    currentPlayer.reputation ===
    undefined

){

    currentPlayer.reputation = 100;

}


/* ==========================================
   CHANGE REPUTATION
========================================== */

function addReputation(value){

    currentPlayer.reputation +=
    value;

    if(

        currentPlayer.reputation > 100

    ){

        currentPlayer.reputation = 100;

    }

    if(

        currentPlayer.reputation < 0

    ){

        currentPlayer.reputation = 0;

    }

}


/* ==========================================
   UPDATE REPUTATION UI
========================================== */

function updateReputation(){

    document
    .getElementById(
        "reputationDisplay"
    )
    .textContent =

    currentPlayer.reputation;

}


/* ==========================================
   WEATHER SYSTEM
========================================== */

const weatherTypes = [

"☀️ Cerah",
"🌤 Cerah Berawan",
"🌥 Mendung",
"🌧 Hujan Ringan",
"⛈ Hujan Lebat"

];

let currentWeather =
weatherTypes[0];


/* ==========================================
   GENERATE WEATHER
========================================== */

function generateWeather(){

    currentWeather =

    randomItem(
        weatherTypes
    );

    document
    .getElementById(
        "weatherDisplay"
    )
    .textContent =
    currentWeather;

}


/* ==========================================
   DAILY EVENTS
========================================== */

const dailyEvents = [

{
title:
"Promo Besar",

effect:
"Pelanggan bertambah ramai."
},

{
title:
"Awal Bulan",

effect:
"Belanja meningkat."
},

{
title:
"Gajian",

effect:
"Transaksi besar lebih sering muncul."
},

{
title:
"Libur Nasional",

effect:
"Pelanggan lebih banyak."
},

{
title:
"Normal",

effect:
"Tidak ada efek khusus."
}

];

let currentEvent =
null;


/* ==========================================
   GENERATE EVENT
========================================== */

function generateDailyEvent(){

    currentEvent =

    randomItem(
        dailyEvents
    );

    document
    .getElementById(
        "eventDisplay"
    )
    .innerHTML =

    `
    ${currentEvent.title}
    <br>
    ${currentEvent.effect}
    `;

}


/* ==========================================
   CUSTOMER TYPES
========================================== */

const customerTypes = [

"Gen Z",

"Ibu-Ibu",

"Bapak-Bapak",

"Mahasiswa",

"Karyawan",

"Streamer",

"Guru",

"Ojol",

"Turis Lokal"

];


/* ==========================================
   CUSTOMER PERSONALITY
========================================== */

const customerMoods = [

"Santai",
"Ceria",
"Lelah",
"Kesal",
"Terburu",
"Ramah",
"Pendiam",
"Kocak"

];


/* ==========================================
   DIALOG FRAGMENTS
========================================== */

const dialogOpeners = [

"Kak",
"Bang",
"Mas",
"Mbak",
"Bro",
"Sis"

];

const dialogTopics = [

"lagi buru-buru nih",

"semoga cepet ya",

"antriannya lumayan",

"cuaca panas banget",

"dompetku nangis",

"hari ini capek banget",

"abis pulang kerja",

"abis dari kampus",

"baru gajian",

"semoga lancar"

];

const dialogEndings = [

"😭",
"🔥",
"😅",
"😂",
"🙏",
"😎",
"👍",
"😩"

];


/* ==========================================
   GENERATE AI STYLE DIALOG
========================================== */

function generateDynamicDialog(){

    return

    randomItem(
        dialogOpeners
    )

    +

    " "

    +

    randomItem(
        dialogTopics
    )

    +

    " "

    +

    randomItem(
        dialogEndings
    );

}


/* ==========================================
   ENHANCED CUSTOMER
========================================== */

function generateCustomerProfile(){

    return {

        type:
        randomItem(
            customerTypes
        ),

        mood:
        randomItem(
            customerMoods
        ),

        dialogue:
        generateDynamicDialog()

    };

}


/* ==========================================
   CURRENT PROFILE
========================================== */

let currentCustomerProfile =
null;


/* ==========================================
   OVERRIDE GENERATE CUSTOMER
========================================== */

const oldGenerateCustomer =
generateCustomer;

generateCustomer =
function(){

    oldGenerateCustomer();

    currentCustomerProfile =

    generateCustomerProfile();

    document
    .getElementById(
        "customerType"
    )
    .textContent =

    currentCustomerProfile.type;

    document
    .getElementById(
        "customerMood"
    )
    .textContent =

    currentCustomerProfile.mood;

    document
    .getElementById(
        "customerDialog"
    )
    .innerText =

    currentCustomerProfile
    .dialogue;

};


/* ==========================================
   REPUTATION EFFECTS
========================================== */

function goodService(){

    addReputation(1);

    updateReputation();

}


function badService(){

    addReputation(-2);

    updateReputation();

}


/* ==========================================
   OVERRIDE ACCEPT
========================================== */

const oldAccept =
acceptMoney;

acceptMoney = function(){

    goodService();

    oldAccept();

};


/* ==========================================
   OVERRIDE REJECT
========================================== */

const oldReject =
rejectMoney;

rejectMoney = function(){

    badService();

    oldReject();

};


/* ==========================================
   DAILY START
========================================== */

function startDaySystems(){

    generateWeather();

    generateDailyEvent();

    updateReputation();

}


/* ==========================================
   OVERRIDE NEXT DAY
========================================== */

const oldFinishDay =
finishDay;

finishDay = function(){

    oldFinishDay();

    startDaySystems();

};


/* ==========================================
   RANK BY REPUTATION
========================================== */

function getStoreRank(){

    const rep =
    currentPlayer.reputation;

    if(rep >= 95){

        return "⭐⭐⭐⭐⭐";

    }

    if(rep >= 80){

        return "⭐⭐⭐⭐";

    }

    if(rep >= 60){

        return "⭐⭐⭐";

    }

    if(rep >= 40){

        return "⭐⭐";

    }

    return "⭐";

}


/* ==========================================
   STARTUP
========================================== */

startDaySystems();
updateReputation();
/* ==========================================
   BAGIAN 11
   BERITA TV
   BOS TOKO
   INSPEKSI
   AUDIT BI
   CUSTOMER PENIPU
   MISSION SYSTEM
========================================== */


/* ==========================================
   NEWS SYSTEM
========================================== */

const newsDatabase = [

{
title:"Peredaran Uang Palsu Meningkat",
body:"Kasir dihimbau menggunakan metode 3D secara lebih teliti."
},

{
title:"Bank Indonesia Edukasi CBP",
body:"Masyarakat diminta memahami ciri keaslian Rupiah."
},

{
title:"Kasus Uang Palsu Terungkap",
body:"Ratusan lembar uang palsu berhasil diamankan aparat."
},

{
title:"Hari Belanja Nasional",
body:"Diperkirakan jumlah pelanggan meningkat."
},

{
title:"Promo Besar Supermarket",
body:"Antusiasme pelanggan diprediksi tinggi."
},

{
title:"Cuaca Buruk",
body:"Jumlah pelanggan kemungkinan sedikit menurun."
},

{
title:"Awal Bulan",
body:"Transaksi pecahan besar lebih sering muncul."
},

{
title:"Peringatan Penipuan Tunai",
body:"Kasir diminta lebih berhati-hati menerima uang."
}

];


/* ==========================================
   SHOW NEWS
========================================== */

function showDailyNews(){

    const news =

    randomItem(
        newsDatabase
    );

    document
    .getElementById(
        "newsTitle"
    )
    .innerText =
    news.title;

    document
    .getElementById(
        "newsBody"
    )
    .innerText =
    news.body;

    document
    .getElementById(
        "newsModal"
    )
    .classList.remove(
        "hidden"
    );

}


/* ==========================================
   CLOSE NEWS
========================================== */

document
.getElementById(
    "closeNews"
)
.addEventListener(

"click",

()=>{

    document
    .getElementById(
        "newsModal"
    )
    .classList.add(
        "hidden"
    );

}

);


/* ==========================================
   BOSS SYSTEM
========================================== */

const bossMessages = [

"Kerja bagus hari ini.",

"Jangan lupa periksa uang dengan teliti.",

"Kesalahan terlalu banyak bisa merugikan toko.",

"Reputasi toko harus dijaga.",

"Uang palsu makin sering beredar.",

"Pelanggan puas adalah prioritas.",

"Kamu sudah berkembang cukup baik.",

"Tetap fokus meski pelanggan ramai."

];


/* ==========================================
   BOSS MESSAGE
========================================== */

function showBossMessage(){

    document
    .getElementById(
        "bossMessage"
    )
    .innerText =

    randomItem(
        bossMessages
    );

}


/* ==========================================
   AUDIT SYSTEM
========================================== */

function shouldAuditAppear(){

    const day =
    currentPlayer.currentDay;

    if(day < 7){

        return false;

    }

    return Math.random() < 0.08;

}


/* ==========================================
   START AUDIT
========================================== */

function triggerAudit(){

    document
    .getElementById(
        "auditModal"
    )
    .classList.remove(
        "hidden"
    );

    let score =

    currentPlayer.fakeFound

    -

    currentPlayer.mistakes;

    let result = "";

    if(score >= 15){

        result =
        "Audit sangat memuaskan.";

        currentPlayer.coins += 200;

    }

    else if(score >= 5){

        result =
        "Audit memuaskan.";

        currentPlayer.coins += 100;

    }

    else{

        result =
        "Audit kurang memuaskan.";

        currentPlayer.reputation -= 5;

    }

    document
    .getElementById(
        "auditResult"
    )
    .innerText =
    result;

}


/* ==========================================
   CLOSE AUDIT
========================================== */

document
.getElementById(
    "closeAudit"
)
.addEventListener(

"click",

()=>{

    document
    .getElementById(
        "auditModal"
    )
    .classList.add(
        "hidden"
    );

}

);


/* ==========================================
   SCAMMER CUSTOMER
========================================== */

const scammerDialogs = [

"Aman kok uangnya.",

"Nggak usah dicek lama-lama.",

"Saya buru-buru banget.",

"Langsung diterima aja ya.",

"Gampang lah ini.",

"Cepet ya kak.",

"Santai aja."

];


/* ==========================================
   CURRENT CUSTOMER FLAG
========================================== */

let customerIsScammer =
false;


/* ==========================================
   SCAMMER CHANCE
========================================== */

function generateScammerChance(){

    const day =
    currentPlayer.currentDay;

    let chance = 0;

    if(day <= 5){

        chance = 0.01;

    }

    else if(day <= 15){

        chance = 0.03;

    }

    else{

        chance = 0.05;

    }

    customerIsScammer =

    Math.random() < chance;

}


/* ==========================================
   OVERRIDE CUSTOMER
========================================== */

const oldCustomerGenerate =
generateCustomer;

generateCustomer =
function(){

    oldCustomerGenerate();

    generateScammerChance();

    if(customerIsScammer){

        document
        .getElementById(
            "customerDialog"
        )
        .innerText =

        randomItem(
            scammerDialogs
        );

    }

};


/* ==========================================
   MISSION SYSTEM
========================================== */

const missionPool = [

{
id:"fake3",
title:"Temukan 3 uang palsu",
target:3,
reward:50
},

{
id:"fake5",
title:"Temukan 5 uang palsu",
target:5,
reward:100
},

{
id:"serve10",
title:"Layani 10 pelanggan",
target:10,
reward:50
},

{
id:"serve25",
title:"Layani 25 pelanggan",
target:25,
reward:100
},

{
id:"perfect5",
title:"5 pelanggan tanpa salah",
target:5,
reward:150
}

];


/* ==========================================
   DAILY MISSION
========================================== */

if(

    !currentPlayer.dailyMission

){

    currentPlayer.dailyMission =

    randomItem(
        missionPool
    );

}


/* ==========================================
   MISSION PROGRESS
========================================== */

if(

    currentPlayer.missionProgress ===
    undefined

){

    currentPlayer.missionProgress = 0;

}


/* ==========================================
   RENDER MISSION
========================================== */

function renderMission(){

    document
    .getElementById(
        "missionTitle"
    )
    .innerText =

    currentPlayer
    .dailyMission
    .title;

    document
    .getElementById(
        "missionProgress"
    )
    .innerText =

    currentPlayer
    .missionProgress

    +

    "/"

    +

    currentPlayer
    .dailyMission
    .target;

}


/* ==========================================
   COMPLETE MISSION
========================================== */

function completeMission(){

    currentPlayer.coins +=

    currentPlayer
    .dailyMission
    .reward;

    alert(

    "🎯 Misi Selesai!\n\n+" +

    currentPlayer
    .dailyMission
    .reward +

    " Koin"

    );

    currentPlayer.dailyMission =

    randomItem(
        missionPool
    );

    currentPlayer.missionProgress = 0;

    renderMission();

}


/* ==========================================
   UPDATE MISSION
========================================== */

function updateMission(value){

    currentPlayer.missionProgress +=
    value;

    renderMission();

    if(

        currentPlayer
        .missionProgress

        >=

        currentPlayer
        .dailyMission
        .target

    ){

        completeMission();

    }

}


/* ==========================================
   STORE INSPECTION
========================================== */

function randomInspection(){

    if(

        Math.random() < 0.04

    ){

        alert(

        "🏪 Inspeksi Toko Mendadak!\n\nPastikan kesalahan tetap rendah."

        );

        if(

            currentPlayer.mistakes >= 8

        ){

            currentPlayer.reputation -= 3;

        }

        else{

            currentPlayer.coins += 50;

        }

    }

}


/* ==========================================
   CUSTOMER RETURN SYSTEM
========================================== */

const recurringCustomers = [

"Kevin",
"Nabila",
"Fajar",
"Rina",
"Bagas",
"Sarah"

];


/* ==========================================
   RETURN CUSTOMER
========================================== */

function checkRecurringCustomer(){

    if(

        recurringCustomers.includes(
            currentCustomer.name
        )

    ){

        if(

            Math.random() < 0.25

        ){

            alert(

            currentCustomer.name +

            " kembali berbelanja hari ini."

            );

        }

    }

}


/* ==========================================
   DAY START EVENTS
========================================== */

function runDailyEvents(){

    showDailyNews();

    showBossMessage();

    randomInspection();

    renderMission();

    if(

        shouldAuditAppear()

    ){

        triggerAudit();

    }

}


/* ==========================================
   OVERRIDE FINISH DAY
========================================== */

const oldFinishDayPart11 =
finishDay;

finishDay = function(){

    oldFinishDayPart11();

    runDailyEvents();

};


/* ==========================================
   MISSION HOOKS
========================================== */

function missionFakeFound(){

    updateMission(1);

}


function missionServeCustomer(){

    updateMission(1);

}


/* ==========================================
   OVERRIDE CUSTOMER SERVED
========================================== */

const oldAddCustomer =
addCustomerServed;

addCustomerServed = function(){

    oldAddCustomer();

    missionServeCustomer();

};


/* ==========================================
   OVERRIDE FAKE FOUND
========================================== */

const oldRejectPart11 =
rejectMoney;

rejectMoney = function(){

    const before =

    currentPlayer.fakeFound;

    oldRejectPart11();

    if(

        currentPlayer.fakeFound >
        before

    ){

        missionFakeFound();

    }

};


/* ==========================================
   STARTUP
========================================== */

renderMission();
runDailyEvents();
saveCurrentPlayer();
/* ==========================================
   BAGIAN 12
   CUSTOMER VIP
   MEMBER
   KOMPLAIN
   EVENT MUSIMAN
   ENSIKLOPEDIA RUPIAH
   BI CHALLENGE
   ENDLESS MODE
========================================== */


/* ==========================================
   CUSTOMER VIP
========================================== */

const vipNames = [

"Pak Arif",
"Bu Ratna",
"Kevin",
"Nabila",
"Aldo",
"Sarah"

];

let currentCustomerVIP = false;


/* ==========================================
   VIP CHECK
========================================== */

function checkVIPCustomer(){

    currentCustomerVIP =

    vipNames.includes(
        currentCustomer.name
    )

    &&

    Math.random() < 0.35;

}


/* ==========================================
   VIP BONUS
========================================== */

function vipReward(){

    if(!currentCustomerVIP){
        return;
    }

    currentPlayer.coins += 20;

    currentPlayer.score += 50;

    alert(
        "⭐ Pelanggan VIP puas dengan pelayananmu!"
    );

}


/* ==========================================
   VIP UI
========================================== */

function renderVIPBadge(){

    const badge =

    document.getElementById(
        "vipBadge"
    );

    if(currentCustomerVIP){

        badge.innerHTML =
        "⭐ VIP";

        badge.style.display =
        "inline-block";

    }

    else{

        badge.style.display =
        "none";

    }

}


/* ==========================================
   MEMBER SYSTEM
========================================== */

const memberRanks = [

{
name:"Bronze",
target:0
},

{
name:"Silver",
target:50
},

{
name:"Gold",
target:150
},

{
name:"Platinum",
target:300
},

{
name:"Diamond",
target:500
}

];


/* ==========================================
   MEMBER RANK
========================================== */

function getMemberRank(){

    const total =

    currentPlayer.totalCustomers;

    let rank =
    memberRanks[0];

    memberRanks.forEach(r=>{

        if(
            total >= r.target
        ){

            rank = r;

        }

    });

    return rank.name;

}


/* ==========================================
   MEMBER BONUS
========================================== */

function getMemberBonus(){

    const rank =
    getMemberRank();

    switch(rank){

        case "Silver":
        return 1.05;

        case "Gold":
        return 1.10;

        case "Platinum":
        return 1.15;

        case "Diamond":
        return 1.20;

        default:
        return 1;
    }

}


/* ==========================================
   CUSTOMER COMPLAINT
========================================== */

const complaintDatabase = [

"Kasir terlalu lama memeriksa uang.",

"Pelayanan kurang ramah.",

"Antrian terasa lambat.",

"Pemeriksaan terlalu berlebihan.",

"Kasir kurang fokus.",

"Pelayanan hari ini kurang memuaskan.",

"Menunggu terlalu lama.",

"Proses pembayaran lambat."

];


/* ==========================================
   RANDOM COMPLAINT
========================================== */

function randomComplaint(){

    if(

        Math.random() < 0.08

    ){

        alert(

        "📢 Komplain Pelanggan\n\n" +

        randomItem(
            complaintDatabase
        )

        );

        currentPlayer.reputation--;

    }

}


/* ==========================================
   EVENT MUSIMAN
========================================== */

const seasonalEvents = [

{
name:"Ramadhan",
bonus:1.20,
description:
"Pelanggan meningkat."
},

{
name:"Tahun Baru",
bonus:1.15,
description:
"Belanja meriah."
},

{
name:"Kemerdekaan",
bonus:1.10,
description:
"Promo nasional."
},

{
name:"Back To School",
bonus:1.08,
description:
"Alat tulis lebih sering dibeli."
},

{
name:"Normal",
bonus:1.00,
description:
"Hari biasa."
}

];

let currentSeason =
seasonalEvents[4];


/* ==========================================
   GENERATE SEASON
========================================== */

function generateSeason(){

    currentSeason =

    randomItem(
        seasonalEvents
    );

    document
    .getElementById(
        "seasonDisplay"
    )
    .innerHTML =

    `
    🎉 ${currentSeason.name}

    <br>

    ${currentSeason.description}
    `;

}


/* ==========================================
   ACHIEVEMENTS 100+
========================================== */

const megaAchievements = [

{
target:250,
reward:1000,
title:"Pemburu Uang Palsu"
},

{
target:500,
reward:2500,
title:"Ahli CBP"
},

{
target:1000,
reward:5000,
title:"Master Rupiah"
},

{
target:2000,
reward:10000,
title:"Legenda Kasir"
}

];


/* ==========================================
   CHECK MEGA ACHIEVEMENT
========================================== */

function checkMegaAchievements(){

    if(

        !currentPlayer.megaClaimed

    ){

        currentPlayer
        .megaClaimed = [];

    }

    megaAchievements.forEach(

        achievement=>{

        if(

            currentPlayer.fakeFound >=

            achievement.target

        ){

            if(

                !currentPlayer
                .megaClaimed
                .includes(
                    achievement.target
                )

            ){

                currentPlayer.coins +=

                achievement.reward;

                currentPlayer
                .megaClaimed
                .push(
                    achievement.target
                );

                alert(

                "🏆 " +

                achievement.title +

                "\n\n+" +

                achievement.reward +

                " Koin"

                );

            }

        }

    });

}


/* ==========================================
   ENSIKLOPEDIA RUPIAH
========================================== */

const rupiahpedia = [

{
title:"Rp1.000",
info:"Menampilkan Tjut Meutia."
},

{
title:"Rp2.000",
info:"Menampilkan Mohammad Hoesni Thamrin."
},

{
title:"Rp5.000",
info:"Menampilkan K.H. Idham Chalid."
},

{
title:"Rp10.000",
info:"Menampilkan Frans Kaisiepo."
},

{
title:"Rp20.000",
info:"Menampilkan G.S.S.J Ratulangi."
},

{
title:"Rp50.000",
info:"Menampilkan Djuanda Kartawidjaja."
},

{
title:"Rp100.000",
info:"Menampilkan Soekarno dan Mohammad Hatta."
}

];


/* ==========================================
   OPEN ENCYCLOPEDIA
========================================== */

function openRupiahpedia(){

    const list =

    document.getElementById(
        "rupiahpediaList"
    );

    list.innerHTML = "";

    rupiahpedia.forEach(data=>{

        const card =

        document.createElement(
            "div"
        );

        card.className =
        "pedia-card";

        card.innerHTML =

        `
        <h3>
        ${data.title}
        </h3>

        <p>
        ${data.info}
        </p>
        `;

        list.appendChild(
            card
        );

    });

}


/* ==========================================
   BI CHALLENGE
========================================== */

let biChallengeActive =
false;


/* ==========================================
   START CHALLENGE
========================================== */

function startBIChallenge(){

    biChallengeActive = true;

    alert(

    "🏦 Bank Indonesia Challenge!\n\nTemukan 5 uang palsu tanpa kesalahan."

    );

}


/* ==========================================
   COMPLETE CHALLENGE
========================================== */

function completeBIChallenge(){

    if(

        !biChallengeActive

    ){

        return;
    }

    currentPlayer.coins +=
    500;

    currentPlayer.score +=
    1000;

    biChallengeActive =
    false;

    alert(

    "🏦 Challenge Selesai!\n\n+500 Koin\n+1000 Skor"

    );

}


/* ==========================================
   ENDLESS MODE
========================================== */

if(

    currentPlayer.endlessUnlocked
    === undefined

){

    currentPlayer.endlessUnlocked =
    false;

}


/* ==========================================
   UNLOCK ENDLESS
========================================== */

function unlockEndlessMode(){

    if(

        currentPlayer.currentDay >= 30

    ){

        currentPlayer
        .endlessUnlocked = true;

    }

}


/* ==========================================
   ENDLESS START
========================================== */

function startEndlessMode(){

    if(

        !currentPlayer
        .endlessUnlocked

    ){

        alert(

        "Capai Hari 30 untuk membuka Endless Mode."

        );

        return;
    }

    currentPlayer.endlessMode =
    true;

    alert(

    "♾️ Endless Mode Aktif"

    );

}


/* ==========================================
   CAREER TITLE
========================================== */

function getCareerTitle(){

    const score =
    currentPlayer.highScore;

    if(score < 5000){

        return "Kasir Pemula";

    }

    if(score < 15000){

        return "Kasir Profesional";

    }

    if(score < 50000){

        return "Supervisor Kasir";

    }

    if(score < 100000){

        return "Manager Operasional";

    }

    return "Legenda CBP Indonesia";

}


/* ==========================================
   ENDING SCREEN
========================================== */

function showCareerEnding(){

    alert(

`
🏆 KARIER KASIR

Nama:
${currentPlayer.username}

Jabatan:
${getCareerTitle()}

Hari:
${currentPlayer.currentDay}

High Score:
${currentPlayer.highScore}

Uang Palsu:
${currentPlayer.fakeFound}

Rank Member:
${getMemberRank()}
`

    );

}


/* ==========================================
   OVERRIDE CUSTOMER GENERATION
========================================== */

const oldGenerateCustomer12 =
generateCustomer;

generateCustomer = function(){

    oldGenerateCustomer12();

    checkVIPCustomer();

    renderVIPBadge();

};


/* ==========================================
   OVERRIDE DAY START
========================================== */

const oldStartDaySystems12 =
startDaySystems;

startDaySystems = function(){

    oldStartDaySystems12();

    generateSeason();

    randomComplaint();

    unlockEndlessMode();

};


/* ==========================================
   OVERRIDE SAVE
========================================== */

const oldSave12 =
saveCurrentPlayer;

saveCurrentPlayer = function(){

    checkMegaAchievements();

    oldSave12();

};


/* ==========================================
   STARTUP
========================================== */

generateSeason();
openRupiahpedia();
checkMegaAchievements();
unlockEndlessMode();
/* ==========================================
   BAGIAN 13
   FINAL EXPANSION
   CUSTOMER AI
   SHIFT
   FRAUD RING
   CABANG TOKO
   NEW GAME+
========================================== */


/* ==========================================
   CUSTOMER PERSONALITY DATABASE
========================================== */

const customerPersonalities = [

{
type:"Gen Z",
traits:[
"random",
"cepat",
"santai",
"meme"
]
},

{
type:"Mahasiswa",
traits:[
"hemat",
"ramah",
"banyak mikir"
]
},

{
type:"Ibu-Ibu",
traits:[
"teliti",
"suka diskon",
"banyak tanya"
]
},

{
type:"Bapak-Bapak",
traits:[
"pendiam",
"santai",
"cepat"
]
},

{
type:"Karyawan",
traits:[
"terburu",
"serius",
"efisien"
]
},

{
type:"Ojol",
traits:[
"buru-buru",
"cepat",
"ramah"
]
},

{
type:"Streamer",
traits:[
"heboh",
"berisik",
"random"
]
},

{
type:"Turis Lokal",
traits:[
"penasaran",
"ramah",
"santai"
]
}

];


/* ==========================================
   AI DIALOG FRAGMENTS
========================================== */

const dialogStart = [

"Bang",
"Mas",
"Mbak",
"Kak",
"Bro",
"Bestie",
"Boss",
"Min"
];

const dialogMiddle = [

"cepet ya",

"aku dikejar deadline",

"lagi hemat banget",

"ini belanja terakhir",

"semoga nggak antre lama",

"dompetku tinggal napas",

"abis pulang kerja",

"lagi marathon tugas",

"hari ini chaos banget",

"aku belum makan"

];

const dialogEnding = [

"😭",
"🔥",
"😂",
"🙏",
"😩",
"😅",
"👍",
"😎",
"💀",
"🗿"
];


/* ==========================================
   GENERATE AI DIALOG
========================================== */

function generateAIDialog(){

    return

    randomItem(
        dialogStart
    )

    +

    " "

    +

    randomItem(
        dialogMiddle
    )

    +

    " "

    +

    randomItem(
        dialogEnding
    );

}


/* ==========================================
   ADVANCED CUSTOMER PROFILE
========================================== */

function generateAdvancedProfile(){

    const base =

    randomItem(
        customerPersonalities
    );

    return {

        personality:
        base.type,

        traits:
        base.traits,

        dialogue:
        generateAIDialog()

    };

}


/* ==========================================
   SHIFT SYSTEM
========================================== */

const shifts = [

{
name:"Pagi",
customerBonus:1.0
},

{
name:"Siang",
customerBonus:1.2
},

{
name:"Malam",
customerBonus:0.8
}

];

let currentShift =
shifts[0];


/* ==========================================
   GENERATE SHIFT
========================================== */

function generateShift(){

    const hour =

    currentPlayer.currentDay % 3;

    if(hour === 0){

        currentShift =
        shifts[0];

    }

    else if(hour === 1){

        currentShift =
        shifts[1];

    }

    else{

        currentShift =
        shifts[2];

    }

    document
    .getElementById(
        "shiftDisplay"
    )
    .innerText =

    currentShift.name;

}


/* ==========================================
   FRAUD RING SYSTEM
========================================== */

let fraudRingActive =
false;


/* ==========================================
   FRAUD ALERT
========================================== */

function checkFraudRing(){

    const day =
    currentPlayer.currentDay;

    if(day < 20){

        return;
    }

    if(

        Math.random() < 0.05

    ){

        fraudRingActive =
        true;

        alert(

        "🚨 PERINGATAN!\n\nKelompok penyebar uang palsu terdeteksi di wilayah sekitar."

        );

    }

}


/* ==========================================
   FRAUD BONUS
========================================== */

function fraudReward(){

    if(!fraudRingActive){

        return;
    }

    currentPlayer.score +=
    500;

    currentPlayer.coins +=
    250;

    fraudRingActive =
    false;

    alert(

    "🚨 Sindikat berhasil digagalkan!\n\n+500 Skor\n+250 Koin"

    );

}


/* ==========================================
   EMPLOYEE SYSTEM
========================================== */

if(

    currentPlayer.staffLevel ===
    undefined

){

    currentPlayer.staffLevel =
    0;

}


/* ==========================================
   HIRE STAFF
========================================== */

function hireStaff(){

    const cost =

    500 +

    (
        currentPlayer.staffLevel
        * 500
    );

    if(

        currentPlayer.coins <
        cost

    ){

        alert(
            "Koin tidak cukup."
        );

        return;
    }

    currentPlayer.coins -=
    cost;

    currentPlayer.staffLevel++;

    alert(

    "👨‍💼 Karyawan Baru Direkrut!"

    );

}


/* ==========================================
   BRANCH SYSTEM
========================================== */

if(

    currentPlayer.branchCount ===
    undefined

){

    currentPlayer.branchCount =
    1;

}


/* ==========================================
   OPEN BRANCH
========================================== */

function openNewBranch(){

    const cost =

    currentPlayer.branchCount
    * 5000;

    if(

        currentPlayer.coins <
        cost

    ){

        alert(
            "Koin tidak cukup."
        );

        return;
    }

    currentPlayer.coins -=
    cost;

    currentPlayer.branchCount++;

    alert(

    "🏪 Cabang Baru Dibuka!"

    );

}


/* ==========================================
   BRANCH PASSIVE INCOME
========================================== */

function branchIncome(){

    const income =

    currentPlayer.branchCount
    * 20;

    currentPlayer.coins +=
    income;

}


/* ==========================================
   DETAILED STATS
========================================== */

function showStatistics(){

    alert(

`
📊 STATISTIK TOKO

Nama:
${currentPlayer.username}

Hari:
${currentPlayer.currentDay}

Skor:
${currentPlayer.score}

High Score:
${currentPlayer.highScore}

Koin:
${currentPlayer.coins}

Reputasi:
${currentPlayer.reputation}

Cabang:
${currentPlayer.branchCount}

Karyawan:
${currentPlayer.staffLevel}

Uang Palsu:
${currentPlayer.fakeFound}

Pelanggan:
${currentPlayer.totalCustomers}

Karier:
${getCareerTitle()}
`

    );

}


/* ==========================================
   NEW GAME PLUS
========================================== */

if(

    currentPlayer.newGamePlus ===
    undefined

){

    currentPlayer.newGamePlus =
    false;

}


/* ==========================================
   UNLOCK NG+
========================================== */

function unlockNewGamePlus(){

    if(

        currentPlayer.currentDay >=
        100

    ){

        currentPlayer
        .newGamePlus = true;

    }

}


/* ==========================================
   START NG+
========================================== */

function startNewGamePlus(){

    if(

        !currentPlayer
        .newGamePlus

    ){

        alert(

        "Capai Hari 100 untuk membuka New Game+."

        );

        return;
    }

    currentPlayer.currentDay =
    1;

    currentPlayer.score =
    0;

    currentPlayer.fakeFound =
    0;

    currentPlayer.mistakes =
    0;

    currentPlayer.ngLevel =

    (
        currentPlayer.ngLevel || 0
    )

    + 1;

    alert(

    "⭐ New Game+ Dimulai"

    );

}


/* ==========================================
   STORY EVENTS
========================================== */

const storyEvents = [

{
day:25,
text:
"Bank Indonesia mengadakan kampanye besar CBP."
},

{
day:50,
text:
"Kasus uang palsu meningkat di kota."
},

{
day:75,
text:
"Toko mulai dikenal masyarakat."
},

{
day:100,
text:
"Kamu dianggap ahli deteksi uang palsu."
}

];


/* ==========================================
   CHECK STORY
========================================== */

function checkStoryEvents(){

    storyEvents.forEach(

        event=>{

        if(

            currentPlayer.currentDay ===
            event.day

        ){

            alert(

            "📖 Story Event\n\n" +

            event.text

            );

        }

    });

}


/* ==========================================
   GLOBAL ACHIEVEMENT COUNT
========================================== */

function totalAchievements(){

    let count = 0;

    if(
        currentPlayer.claimedAchievements
    ){

        count +=

        currentPlayer
        .claimedAchievements
        .length;

    }

    if(
        currentPlayer.megaClaimed
    ){

        count +=

        currentPlayer
        .megaClaimed
        .length;

    }

    return count;

}


/* ==========================================
   FINAL DAILY START
========================================== */

function finalDailySystems(){

    generateShift();

    checkFraudRing();

    checkStoryEvents();

    unlockNewGamePlus();

    branchIncome();

}


/* ==========================================
   OVERRIDE DAY START
========================================== */

const oldDayStart13 =
startDaySystems;

startDaySystems =
function(){

    oldDayStart13();

    finalDailySystems();

};


/* ==========================================
   OVERRIDE REJECT
========================================== */

const oldReject13 =
rejectMoney;

rejectMoney =
function(){

    const before =

    currentPlayer.fakeFound;

    oldReject13();

    if(

        currentPlayer.fakeFound >

        before

    ){

        fraudReward();

    }

};


/* ==========================================
   FINAL PROFILE PANEL
========================================== */

function openPlayerDashboard(){

    showStatistics();

}


/* ==========================================
   INITIALIZATION
========================================== */

generateShift();

checkFraudRing();

unlockNewGamePlus();

branchIncome();

saveCurrentPlayer();
