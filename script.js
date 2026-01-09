// Script to handle scroll animations with error handling
window.addEventListener('error', (event) => {
    console.error('Global error caught:', event.error);
});

document.addEventListener('DOMContentLoaded', () => {
    try {
        // Select timeline items, education cards, and AI definition box
        const animatedElements = document.querySelectorAll('.timeline-item, .edu-card, .ai-definition-box');

        // Safety check
        if (animatedElements.length === 0) {
            console.warn('No animated elements found in the DOM.');
            return;
        }

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.2
        };

        const observer = new IntersectionObserver((entries, observer) => {
            try {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            } catch (observerError) {
                console.error('Error in IntersectionObserver callback:', observerError);
            }
        }, observerOptions);

        animatedElements.forEach(item => {
            try {
                observer.observe(item);
            } catch (observeError) {
                console.error('Error observing item:', item, observeError);
            }
        });

    } catch (e) {
        console.error('Critical initialization error:', e);
    }

    // --- IMPROVED RIPPLE EFFECT ---
    function createRipple(e) {
        try {
            const button = e.currentTarget;
            const circle = document.createElement("span");
            const diameter = Math.max(button.clientWidth, button.clientHeight);
            const radius = diameter / 2;

            // Get click coordinates relative to button
            const rect = button.getBoundingClientRect();
            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${e.clientX - rect.left - radius}px`;
            circle.style.top = `${e.clientY - rect.top - radius}px`;
            circle.classList.add("ripple");

            // Remove existing ripples to prevent buildup
            const existingRipple = button.querySelector(".ripple");
            if (existingRipple) {
                existingRipple.remove();
            }

            button.appendChild(circle);
        } catch (err) {
            console.error("Ripple error:", err);
        }
    }

    // Attach ripple to existing buttons initially
    try {
        const rippleButtons = document.querySelectorAll('.submit-btn, .options-grid button');
        rippleButtons.forEach(btn => {
            btn.addEventListener('click', createRipple);
        });
    } catch (e) {
        console.warn("Initial ripple attachment failed", e);
    }

    // --- 40 QUESTIONS DATA ---
    const allQuestions = [
        // Basics & History
        { q: "AI ย่อมาจากคำว่าอะไร?", options: ["Automated Intelligence", "Artificial Intelligence", "Advanced Internet", "Apple Interface"], a: 1 },
        { q: "ใครคือบิดาแห่ง AI?", options: ["Steve Jobs", "Bill Gates", "Alan Turing", "Elon Musk"], a: 2 },
        { q: "Turing Test ใช้วัดอะไร?", options: ["ความเร็วเน็ต", "ความสามารถในการคิดเสมือนมนุษย์", "พลังงานไฟฟ้า", "ความทนทาน"], a: 1 },
        { q: "การประชุม Dartmouth ปี 1956 มีความสำคัญอย่างไร?", options: ["เปิดตัว iPhone", "เลิกใช้ AI", "บัญญัติคำว่า AI ครั้งแรก", "สร้างหุ่นยนต์ตัวแรก"], a: 2 },
        { q: "Chatbot ตัวแรกของโลกชื่อว่าอะไร?", options: ["Siri", "Alexa", "ELIZA", "Cortana"], a: 2 },
        { q: "Deep Blue ของ IBM ชนะแชมป์โลกในเกมอะไร?", options: ["หมากล้อม (Go)", "หมากรุก (Chess)", "โป๊กเกอร์", "Tic-Tac-Toe"], a: 1 },
        { q: "AlphaGo พัฒนาโดยบริษัทใด?", options: ["Microsoft", "Google DeepMind", "Facebook", "OpenAI"], a: 1 },
        { q: "เหตุการณ์ AI Winter คืออะไร?", options: ["ช่วงที่ AI บูมสุดขีด", "ช่วงที่คนหมดความสนใจและทุนวิจัย AI หายไป", "ฤดูหนาวของหุ่นยนต์", "การแข่ง AI ระดับโลก"], a: 1 },

        // Machine Learning & Types
        { q: "Machine Learning เรียนรู้จากสิ่งใดเป็นหลัก?", options: ["กฎที่เขียนตายตัว (If-Else)", "ข้อมูล (Data)", "ฮาร์ดแวร์", "อินเทอร์เน็ต"], a: 1 },
        { q: "การเรียนรู้แบบมีผู้สอน เรียกว่าอะไร?", options: ["Supervised Learning", "Unsupervised Learning", "Reinforcement Learning", "Deep Learning"], a: 0 },
        { q: "การเรียนรู้แบบ 'ลองผิดลองถูก' คือแบบใด?", options: ["Supervised", "Unsupervised", "Reinforcement Learning", "Semi-supervised"], a: 2 },
        { q: "การจัดกลุ่มข้อมูลโดยไม่มีเฉลย (Clustering) คือแบบใด?", options: ["Supervised", "Unsupervised", "Reinforcement", "Regression"], a: 1 },
        { q: "ข้อใดไม่ใช่ประเภทของ Machine Learning?", options: ["Supervised", "Unsupervised", "Reinforcement", "Mechanical Learning"], a: 3 },

        // Deep Learning & Neural Networks
        { q: "Deep Learning จำลองการทำงานของอะไร?", options: ["ดวงตา", "เซลล์ประสาทในสมอง (Neurons)", "กระดูก", "หัวใจ"], a: 1 },
        { q: "ส่วนประกอบพื้นฐานของ Neural Network คืออะไร?", options: ["Node / Neuron", "Electron", "Pixel", "Query"], a: 0 },
        { q: "CNN (Convolutional Neural Network) เก่งเรื่องอะไร?", options: ["ประมวลผลข้อความ", "วิเคราะห์รูปภาพ", "พยากรณ์อากาศ", "เล่นเกม"], a: 1 },
        { q: "RNN (Recurrent Neural Network) เหมาะกับข้อมูลแบบใด?", options: ["ภาพนิ่ง", "ข้อมูลลำดับ (Sequential) เช่น ข้อความ, เสียง", "ตาราง Excel", "3D Model"], a: 1 },
        { q: "Backpropagation คืออะไร?", options: ["การส่งข้อมูลไปข้างหน้า", "อัลกอริทึมปรับค่า error ย้อนกลับเพื่อเรียนรู้", "การสำรองข้อมูล", "การลบข้อมูล"], a: 1 },

        // Generative AI & NLP
        { q: "NLP ย่อมาจากอะไร?", options: ["Neural Link Protocol", "Natural Language Processing", "National Language Program", "New Learning Platform"], a: 1 },
        { q: "ChatGPT จัดเป็น AI ประเภทใด?", options: ["Discriminative AI", "Generative AI", "Symbolic AI", "Robotics"], a: 1 },
        { q: "LLM ย่อมาจากอะไร?", options: ["Large Language Model", "Long Learning Machine", "Logic Language Method", "Low Latency Mode"], a: 0 },
        { q: "Transformer Architecture เป็นพื้นฐานของโมเดลใด?", options: ["AlphaGo", "Siri (ยุคแรก)", "GPT", "Deep Blue"], a: 2 },
        { q: "Token ในบริบทของ LLM คืออะไร?", options: ["เหรียญคริปโต", "ตั๋วรถไฟ", "หน่วยย่อยของข้อความ (คำ/พยางค์)", "รหัสผ่าน"], a: 2 },
        { q: "Hallucination ใน AI หมายถึงอะไร?", options: ["AI ฝัน", "AI มั่วข้อมูลหรือตอบผิดอย่างมั่นใจ", "AI ร้อนเกินไป", "AI ติดไวรัส"], a: 1 },
        { q: "Prompt Engineering คืออะไร?", options: ["การซ่อมคอมพิวเตอร์", "การออกแบบคำสั่งเพื่อให้ AI ตอบได้ดีที่สุด", "การเขียนโปรแกรม Python", "การสร้างหุ่นยนต์"], a: 1 },

        // Computer Vision
        { q: "Computer Vision คืออะไร?", options: ["ทำให้คอมพิวเตอร์ 'มองเห็น' และเข้าใจภาพ", "แว่นตาอัจฉริยะ", "หน้าจอคอมพิวเตอร์", "การ์ดจอ"], a: 0 },
        { q: "Face Recognition ใช้เทคโนโลยีใด?", options: ["NLP", "Computer Vision", "Blockchain", "IoT"], a: 1 },
        { q: "Object Detection คืออะไร?", options: ["การหาวัตถุในภาพ", "การลบวัตถุ", "การสร้างวัตถุ 3D", "การตรวจจับไวรัส"], a: 0 },
        { q: "YOLO ในทาง AI ย่อมาจาก?", options: ["You Only Live Once", "You Only Look Once", "Year Of Large Objects", "Yield Output Logic"], a: 1 },

        // Ethics & Modern Era
        { q: "Deepfake คืออะไร?", options: ["การดำน้ำลึก", "สื่อสังเคราะห์ที่สลับใบหน้าหรือเสียงปลอม", "การเจาะระบบขั้นสูง", "AI ที่ซื่อสัตย์"], a: 1 },
        { q: "Bias ใน AI เกิดจากอะไร?", options: ["ไฟฟ้าไม่เสถียร", "ข้อมูลที่ใช้สอนมีความลำเอียง", "โปรแกรมเมอร์ขี้เกียจ", "อากาศร้อน"], a: 1 },
        { q: "Singularity คือเหตุการณ์สมมติแบบใด?", options: ["AI ฉลาดกว่ามนุษย์จนควบคุมไม่ได้", "อินเทอร์เน็ตล่มทั่วโลก", "การสำรวจอวกาศสำเร็จ", "การค้นพบเอเลี่ยน"], a: 0 },
        { q: "IoT (Internet of Things) เกี่ยวข้องกับ AI อย่างไร?", options: ["ไม่เกี่ยวกันเลย", "AI ช่วยวิเคราะห์ข้อมูลจากอุปกรณ์ IoT", "IoT คือชื่อเก่าของ AI", "ใช้สายไฟเดียวกัน"], a: 1 },
        { q: "ประโยชน์ของ AI ในการแพทย์?", options: ["วินิจฉัยโรคจากภาพ X-ray", "ช่วยผ่าตัด", "คิดค้นยาสูตรใหม่", "ถูกทุกข้อ"], a: 3 },
        { q: "รถยนต์ไร้คนขับ (Self-driving Car) ใช้ AI ด้านใดบ้าง?", options: ["Computer Vision", "Sensor Fusion", "Decision Making", "ถูกทุกข้อ"], a: 3 },
        { q: "ใครคือ CEO ของ OpenAI (ผู้สร้าง ChatGPT)?", options: ["Mark Zuckerberg", "Sam Altman", "Satya Nadella", "Jensen Huang"], a: 1 },
        { q: "Gemini เป็น AI ของบริษัทใด?", options: ["OpenAI", "Google", "Microsoft", "Meta"], a: 1 },
        { q: "GPU มีความสำคัญกับ AI อย่างไร?", options: ["ใช้เก็บข้อมูล", "ประมวลผลแบบขนานได้ดี เหมาะกับการฝึก AI", "ทำให้เครื่องเย็น", "ใช้ต่อเน็ต"], a: 1 },
        { q: "ข้อใดคือการประยุกต์ใช้ AI ในชีวิตประจำวัน?", options: ["Face ID", "Netflix Recommendation", "Google Maps", "ถูกทุกข้อ"], a: 3 },
        { q: "RLHF ที่ใช้ฝึก ChatGPT ย่อมาจากอะไร?", options: ["Reinforcement Learning from Human Feedback", "Real Life Human Feedback", "Robot Learning High Frequency", "Random Logic Human Factor"], a: 0 }
    ];

    try {
        // Quiz State
        let currentQuestionIndex = 0;
        let score = 0;

        // DOM Elements (Safely selected)
        const quizStartScreen = document.getElementById('quiz-start-screen');
        const quizGameScreen = document.getElementById('quiz-game-screen');
        const quizResultScreen = document.getElementById('quiz-result-screen');
        const startBtn = document.getElementById('start-btn');
        const restartBtn = document.getElementById('restart-btn');

        const questionTextEl = document.getElementById('question-text');
        const optionsContainer = document.getElementById('options-container');
        const countDisplay = document.getElementById('question-count');
        const scoreDisplay = document.getElementById('score-display');
        const finalScoreDisplay = document.getElementById('final-score');
        const feedbackText = document.getElementById('feedback-text');

        // --- GAME LOGIC ---

        function showScreen(screen) {
            try {
                // Hide all
                [quizStartScreen, quizGameScreen, quizResultScreen].forEach(s => {
                    if (s) s.classList.remove('active');
                });
                // Show specific
                if (screen) screen.classList.add('active');
            } catch (err) {
                console.error("Error showing screen:", err);
            }
        }

        function startGame() {
            try {
                score = 0;
                currentQuestionIndex = 0;
                showScreen(quizGameScreen);
                loadQuestion();
            } catch (err) {
                console.error("Error starting game:", err);
            }
        }

        function loadQuestion() {
            try {
                if (currentQuestionIndex >= allQuestions.length) {
                    endGame();
                    return;
                }

                const q = allQuestions[currentQuestionIndex];

                // Update UI
                if (questionTextEl) questionTextEl.textContent = `${currentQuestionIndex + 1}. ${q.q}`;
                if (countDisplay) countDisplay.textContent = `ข้อที่ ${currentQuestionIndex + 1} / ${allQuestions.length}`;
                if (scoreDisplay) scoreDisplay.textContent = `คะแนน: ${score}`;

                // Create Options
                if (optionsContainer) {
                    optionsContainer.innerHTML = ''; // Clear old buttons

                    q.options.forEach((optText, idx) => {
                        const btn = document.createElement('button');
                        btn.className = 'quiz-option-btn';
                        btn.textContent = optText;
                        btn.onclick = (e) => handleAnswer(idx, btn, e);
                        // Add ripple listener dynamically
                        btn.addEventListener('click', createRipple);
                        optionsContainer.appendChild(btn);
                    });
                }
            } catch (err) {
                console.error("Error loading question:", err);
            }
        }

        function handleAnswer(selectedIndex, btn, e) {
            try {
                // Prevent double clicks
                if (btn.disabled) return;

                // Disable all buttons immediately
                const allBtns = optionsContainer.querySelectorAll('.quiz-option-btn');
                allBtns.forEach(b => b.disabled = true);

                const correctIndex = allQuestions[currentQuestionIndex].a;
                if (selectedIndex === correctIndex) {
                    score++;
                    btn.classList.add('correct');
                } else {
                    btn.classList.add('wrong');
                    // Highlight correct one
                    allBtns[correctIndex].classList.add('correct');
                }

                // Wait and go next
                setTimeout(() => {
                    currentQuestionIndex++;
                    loadQuestion();
                }, 1000); // 1 second delay
            } catch (err) {
                console.error("Error handling answer:", err);
            }
        }

        function endGame() {
            try {
                showScreen(quizResultScreen);
                if (finalScoreDisplay) finalScoreDisplay.textContent = `${score} / ${allQuestions.length}`;

                let msg = "";
                const percentage = (score / allQuestions.length) * 100;
                if (percentage >= 80) msg = "สุดยอด! คุณคือผู้เชี่ยวชาญ AI! 🏆";
                else if (percentage >= 50) msg = "เก่งมาก! พัฒนาต่อไปนะ 📚";
                else msg = "พยายามเข้า! ลองศึกษาเพิ่มอีกนิดนะ ✌️";

                if (feedbackText) feedbackText.textContent = msg;
            } catch (err) {
                console.error("Error ending game:", err);
            }
        }

        // --- EVENT LISTENERS ---
        if (startBtn) startBtn.addEventListener('click', startGame);
        if (restartBtn) restartBtn.addEventListener('click', startGame);

        // Initialize - Check if we need to show start screen
        if (quizStartScreen) {
            showScreen(quizStartScreen);
        }

    } catch (criticalError) {
        console.error("Critical error in Quiz initialization:", criticalError);
    }
});
