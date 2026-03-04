const churches = [
    { name: "Chiesa di San Pietro", distance: "500 m", times: "Lunedi-Venerdi 9:00-11:00" },
    { name: "Duomo di Santa Maria", distance: "1,2 km", times: "Martedi-Sabato 16:00-18:00" },
    { name: "Parrocchia San Paolo", distance: "2 km", times: "Sabato 10:00-12:00" }
];
const translations = {
    it: { title: "Aprite il vostro cuore", subtitle: "La Chiesa e sempre vicina per ascoltarti.", start: "Trova una chiesa vicina", loc: "Chiese vicine a te", time: "Orari di confessione", book: "Prenota un appuntamento", booked: "Richiesta inviata con successo" },
    en: { title: "Open your heart", subtitle: "The Church is always near to listen.", start: "Find a nearby church", loc: "Nearby churches", time: "Confession times", book: "Book an appointment", booked: "Your request has been successfully sent" }
};
let currentLang = "it";
function startApp() {
    document.getElementById("landing").style.display = "none";
    document.getElementById("app").classList.remove("hidden");
    loadChurches();
}
function loadChurches() {
    const list = document.getElementById("churchList");
    const times = document.getElementById("confessionTimes");
    churches.forEach(church => {
        const li = document.createElement("li");
        li.textContent = church.name + " - " + church.distance;
        list.appendChild(li);
        const p = document.createElement("p");
        p.textContent = church.name + ": " + church.times;
        times.appendChild(p);
    });
}
function bookAppointment(e) {
    e.preventDefault();
    document.getElementById("confirmation").textContent = translations[currentLang].booked;
}
function setLanguage(lang) {
    currentLang = lang;
    document.getElementById("title").textContent = translations[lang].title;
    document.getElementById("subtitle").textContent = translations[lang].subtitle;
    document.getElementById("startBtn").textContent = translations[lang].start;
    document.getElementById("locTitle").textContent = translations[lang].loc;
    document.getElementById("timeTitle").textContent = translations[lang].time;
    document.getElementById("bookTitle").textContent = translations[lang].book;
}
