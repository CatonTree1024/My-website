// --- 内容数据 (JSON) ---
const translations = {
    en: {
        role: "Bioinformatics Researcher",
        hero_title: "Decoding the 3D Genome<br>with Mathematics & AI.",
        hero_desc: "Specializing in deep learning frameworks for chromatin structure prediction. M.S. in Biology at UESTC.",
        research_title: "Selected Research",
        proj1_title: "TF-Loop Framework",
        proj1_desc: "Deciphering Transcription Factor regulatory language using BERT. Treating DNA sequences as a grammatical language.",
        proj2_title: "YY1 Loop Anchor",
        proj2_desc: "Investigating enhancer-promoter looping mechanisms. Identified CTCF/SMC3/RAD21 co-binding drivers.",
        proj3_title: "PCBERT-Kla",
        proj3_desc: "High-efficiency prediction for lysine lactylation sites combining physicochemical features.",
        edu_title: "Education",
        edu1_school: "UESTC",
        edu1_degree: "M.S. in Biology (2024-Present)",
        edu2_school: "Hainan Normal Univ.",
        edu2_degree: "B.S. in Data Science (2020-2024)",
        skills_title: "Technical Skills",
        award_title: "Honors",
        award_main: "National Scholarship (Top 0.5%)",
        award_sub: "5x First-Class University Scholarships"
    },
    zh: {
        role: "生物信息学研究员",
        hero_title: "以数学与 AI<br>解码三维基因组。",
        hero_desc: "专注于染色质结构预测的深度学习框架。电子科技大学生物学硕士。",
        research_title: "精选研究",
        proj1_title: "TF-Loop 框架",
        proj1_desc: "基于 BERT 解码转录因子调控语言。将 DNA 序列视为语法语言，揭示潜在的语言逻辑。",
        proj2_title: "YY1 Loop Anchor",
        proj2_desc: "研究增强子-启动子环化机制。确定 CTCF/SMC3/RAD21 共结合为主要驱动因素。",
        proj3_title: "PCBERT-Kla",
        proj3_desc: "结合理化特征的高效赖氨酸乳酸化位点预测方法。",
        edu_title: "教育背景",
        edu1_school: "电子科技大学",
        edu1_degree: "生物学硕士 (2024-至今)",
        edu2_school: "海南师范大学",
        edu2_degree: "数据科学与大数据技术学士 (2020-2024)",
        skills_title: "技术栈",
        award_title: "荣誉奖项",
        award_main: "国家奖学金 (Top 0.5%)",
        award_sub: "连续5次获得校一等奖学金"
    }
};

// --- 状态与逻辑 ---
let currentLang = 'en';

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. 初始化动效观察器 (Intersection Observer)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // 2. 语言切换逻辑
    const langBtn = document.getElementById('lang-toggle');
    
    langBtn.addEventListener('click', () => {
        // 切换状态
        currentLang = currentLang === 'en' ? 'zh' : 'en';
        updateContent();
    });
});

function updateContent() {
    const data = translations[currentLang];
    
    // 遍历所有带有 data-i18n 属性的元素
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (data[key]) {
            // 如果包含 HTML 标签（如 <br>），使用 innerHTML
            el.innerHTML = data[key];
        }
    });
}