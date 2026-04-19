 var qData = [
        { q: "“Arc de Trump” স্মৃতিস্তম্ভটি কোথায় নির্মাণের প্রস্তাব দেওয়া হয়েছে?", a: "Washington, D.C.", opts: ["নিউ ইয়র্ক", "Washington, D.C.", "লস অ্যাঞ্জেলেস", "শিকাগো"] },
        { q: "“Arc de Trump” এর উচ্চতা কত প্রস্তাব করা হয়েছে?", a: "২৫০ ফুট", opts: ["২০০ ফুট", "১৫০ ফুট", "২৫০ ফুট", "৩০০ ফুট"] },
        { q: "Startup India Fund of Funds 2.0 এর মোট কর্পাস কত?", a: "₹১০,০০০ কোটি", opts: ["₹১০,০০০ কোটি", "₹১২,০০০ কোটি", "₹৫,০০০ কোটি", "₹৮,০০০ কোটি"] },
        { q: "Startup India Fund of Funds 2.0 মূলত কোন ধরনের স্টার্টআপকে লক্ষ্য করে?", a: "Deep-Tech ও Early-stage", opts: ["Deep-Tech ও Early-stage", "শুধুমাত্র শিক্ষা", "শুধুমাত্র IT", "কৃষি"] },
        { q: " Delhi–Dehradun Economic Corridor কোন দুই শহরকে যুক্ত করে?", a: "Delhi–Dehradun", opts: [" কলকাতা–দুর্গাপুর", " মুম্বাই–পুনে", "দিল্লি–লখনউ", "Delhi–Dehradun"] },
        { q: "Bihar-এর নতুন মুখ্যমন্ত্রী হিসেবে কে শপথ নিয়েছেন?", a: "Samrat Choudhary", opts: ["Samrat Choudhary", "তেজস্বী যাদব", "নীতীশ কুমার", "অমিত শাহ"] },
        { q: "Samrat Choudhary কোন দলের সদস্য?", a: "Bharatiya Janata Party", opts: ["কংগ্রেস", "Bharatiya Janata Party", "AAP", "TMC"] },
        { q: "PPFAS Asset Management কে অনুমোদন দিয়েছে NPS ফান্ড পরিচালনার জন্য?",a: "Pension Fund Regulatory and Development Authority", opts: ["SEBI", "SEBI", "NABARD", "Pension Fund Regulatory and Development Authority"] },
        { q: "AQRF এর পূর্ণরূপ কী?", a: "Amaravati Quantum Reference Facility", opts: ["Amaravati Quantum Reference Facility", "Advanced Quantum Research Facility", "Applied Quantum Resource Framework", "Automated Quantum Research Fieldয"] },
        { q: "AQRF উদ্বোধন করেছেন কে?", a: "N. Chandrababu Naidu", opts: ["রাজনাথ সিং", "নরেন্দ্র মোদি", "N. Chandrababu Naidu", "অরবিন্দ কেজরিওয়াল"] },
        { q: "AQRF কোন ক্ষেত্রে ব্যবহৃত হবে?", a: "কোয়ান্টাম কম্পিউটিং", opts: ["কৃষি", "মেডিক্যাল", "পরিবহন", "কোয়ান্টাম কম্পিউটিং"] },
        { q: "Tropical Cyclone Gezani কোথায় আঘাত হেনেছে?", a: "Madagascar", opts: ["Japan", "India", "Madagascar", "Australiya"] },
        { q: "Gezani ঘূর্ণিঝড়ে কতজন মারা গেছেন?", a: "31", opts: ["21", "31", "41", "51"] },
        { q: "Toamasina কোন দেশের একটি গুরুত্বপূর্ণ বন্দর শহর?", a: "Madagascar", opts: ["কেনিয়া", "দক্ষিণ আফ্রিকা", "Madagascar", "ইজিপ্ট"] },
        { q: "Anita Chaudhary কোন ক্ষেত্রে অবদান রেখেছেন?", a: "বন্যপ্রাণ সংরক্ষণ", opts: ["বন্যপ্রাণ সংরক্ষণ", "খেলাধুলা", "রাজনীতি", " শিক্ষা"] },
        { q: " Anita Chaudhary কোথায় কর্মরত ছিলেন?", a: "Shergarh Wildlife Sanctuary", opts: ["Kaziranga", "Shergarh Wildlife Sanctuary", "Sundarbans", "Jim Corbett"] },
        { q: "Anita Chaudhary কতটি প্রাণী উদ্ধার করেছেন (প্রায়)?", a: "500", opts: ["300", "400", "500", "600"] },
        { q: "March 2026-এ ICC Women’s Player of the Month কে হয়েছেন?", a: " Melie Kerr", opts: [" Melie Kerr", "স্মৃতি মন্ধানা", "এলিস পেরি", " মেগ ল্যানিং"] },
        { q: "Melie Kerr কোন দেশের খেলোয়াড়?", a: "New Zealand", opts: ["অস্ট্রেলিয়া", "ইংল্যান্ড", "India", "New Zealand"] },
        { q: "Melie Kerr কতবার ICC Player of the Month জিতেছেন?", a: "৩ বার", opts: ["১ বার", "২ বার", "৩ বার", "৪ বার"] }
    ];

    var curQ = 0, userScore = 0, qTimer, secLeft = 15;

    function beginQuizNow() {
        document.getElementById("start-area").style.display = "none";
        document.getElementById("quiz-main-container").style.display = "block";
        displayNextQuestion();
    }

    function displayNextQuestion() {
        if (curQ >= qData.length) { showFinalSummary(); return; }
        runTimer();
        var currentData = qData[curQ];
        document.getElementById("quiz-progress").innerHTML = "প্রশ্ন: " + (curQ + 1) + " / " + qData.length;
        document.getElementById("main-q-text").innerHTML = (curQ + 1) + ". " + currentData.q;
        var optContainer = document.getElementById("main-opt-container");
        optContainer.innerHTML = "";
        currentData.opts.forEach(function(val) {
            var b = document.createElement("button");
            b.className = "opt-btn";
            b.innerHTML = val;
            b.onclick = function() { validateUserChoice(b, val); };
            optContainer.appendChild(b);
        });
    }

    function runTimer() {
        secLeft = 15;
        document.getElementById("timer-box").innerHTML = secLeft;
        clearInterval(qTimer);
        qTimer = setInterval(function() {
            secLeft--;
            document.getElementById("timer-box").innerHTML = secLeft;
            if(secLeft <= 0) { clearInterval(qTimer); revealCorrectAns(); }
        }, 1000);
    }

    function validateUserChoice(btn, selected) {
        clearInterval(qTimer);
        var allButtons = document.querySelectorAll(".opt-btn");
        allButtons.forEach(function(item) { item.disabled = true; });
        if (selected === qData[curQ].a) {
            btn.classList.add("correct-ans");
            userScore++;
            document.getElementById("score-val").innerHTML = userScore;
            document.getElementById("snd-right").play().catch(e => {});
        } else {
            btn.classList.add("wrong-ans");
            document.getElementById("snd-wrong").play().catch(e => {});
            allButtons.forEach(function(item) { if(item.innerHTML === qData[curQ].a) item.classList.add("correct-ans"); });
        }
        setTimeout(moveForward, 1200);
    }

    function revealCorrectAns() {
        var allButtons = document.querySelectorAll(".opt-btn");
        allButtons.forEach(function(item) {
            if(item.innerHTML === qData[curQ].a) item.classList.add("correct-ans");
            item.disabled = true;
        });
        document.getElementById("snd-wrong").play().catch(e => {});
        setTimeout(moveForward, 1200);
    }

    function moveForward() { curQ++; displayNextQuestion(); }

    function showFinalSummary() {
        document.getElementById("question-area").style.display = "none";
        document.getElementById("result-area").style.display = "block";
        var resScore = document.getElementById("res-score");
        resScore.innerHTML = "আপনার স্কোর: " + userScore + " / " + qData.length;
        var remark = document.getElementById("remark-box");
        var per = (userScore / qData.length) * 100;
        if(per >= 80) { remark.innerHTML = "Outstanding! 🌟"; remark.className = "remark-outstanding"; }
        else { remark.innerHTML = "Need More Practice! 📚"; remark.className = "remark-practice"; }
    }