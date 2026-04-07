# -*- coding: utf-8 -*-
"""
KIIP Study App - Culture & Society Topics Data (10 topics)
Each topic includes facts in English and Indonesian, Korean terms, and test questions.
"""

CULTURE_TOPICS = [
    {
        "id": 1,
        "title_ko": "대한민국 상징",
        "title_en": "Symbols of Korea",
        "title_id": "Simbol Korea",
        "icon": "🇰🇷",
        "facts": [
            {"fact_en": "National flag: 태극기 (Taegeukgi) - yin-yang symbol with 4 trigrams", "fact_id": "Bendera nasional: 태극기 - simbol yin-yang dengan 4 trigram", "korean_term": "태극기"},
            {"fact_en": "National flower: 무궁화 (Mugunghwa) - Rose of Sharon", "fact_id": "Bunga nasional: 무궁화 - Bunga Sepatu Sharon", "korean_term": "무궁화"},
            {"fact_en": "National anthem: 애국가 (Aegukga) - 'Patriotic Song'", "fact_id": "Lagu kebangsaan: 애국가 - 'Lagu Patriotik'", "korean_term": "애국가"},
            {"fact_en": "National animal: Tiger (호랑이) - symbolizes courage", "fact_id": "Hewan nasional: Harimau (호랑이) - simbol keberanian", "korean_term": "호랑이"},
        ],
        "test_questions": [
            {"question": "한국의 국기는 무엇입니까?", "question_en": "What is Korea's national flag?", "options": ["무궁화", "태극기", "애국가", "호랑이"], "answer": 1},
            {"question": "한국의 국화는 무엇입니까?", "question_en": "What is Korea's national flower?", "options": ["장미", "벚꽃", "무궁화", "해바라기"], "answer": 2},
        ]
    },
    {
        "id": 2,
        "title_ko": "공휴일",
        "title_en": "Public Holidays",
        "title_id": "Hari Libur Nasional",
        "icon": "🎉",
        "facts": [
            {"fact_en": "설날 (Seollal) - Lunar New Year (Jan/Feb), 3-day holiday, eat 떡국", "fact_id": "설날 - Tahun Baru Imlek (Jan/Feb), libur 3 hari, makan 떡국 (sup kue beras)", "korean_term": "설날"},
            {"fact_en": "추석 (Chuseok) - Harvest Festival (Sep/Oct), 3-day holiday, like Thanksgiving", "fact_id": "추석 - Festival Panen (Sep/Okt), libur 3 hari, seperti Thanksgiving", "korean_term": "추석"},
            {"fact_en": "삼일절 (March 1) - Independence Movement Day (1919)", "fact_id": "삼일절 (1 Maret) - Hari Gerakan Kemerdekaan (1919)", "korean_term": "삼일절"},
            {"fact_en": "광복절 (August 15) - Liberation Day (1945, from Japan)", "fact_id": "광복절 (15 Agustus) - Hari Kemerdekaan (1945, dari Jepang)", "korean_term": "광복절"},
            {"fact_en": "한글날 (October 9) - Hangul Day, celebrating King Sejong's creation of Korean alphabet", "fact_id": "한글날 (9 Oktober) - Hari Hangul, merayakan pembuatan alfabet Korea oleh Raja Sejong", "korean_term": "한글날"},
            {"fact_en": "어린이날 (May 5) - Children's Day", "fact_id": "어린이날 (5 Mei) - Hari Anak", "korean_term": "어린이날"},
            {"fact_en": "개천절 (October 3) - National Foundation Day (2333 BC, Dangun myth)", "fact_id": "개천절 (3 Oktober) - Hari Berdirinya Bangsa (2333 SM, mitos Dangun)", "korean_term": "개천절"},
        ],
        "test_questions": [
            {"question": "한국의 추수감사절과 비슷한 명절은?", "question_en": "Which holiday is similar to Thanksgiving?", "options": ["설날", "추석", "한글날", "삼일절"], "answer": 1},
            {"question": "한글날은 몇 월 며칠입니까?", "question_en": "When is Hangul Day?", "options": ["3월 1일", "8월 15일", "10월 9일", "5월 5일"], "answer": 2},
        ]
    },
    {
        "id": 3,
        "title_ko": "한국 예절",
        "title_en": "Korean Etiquette",
        "title_id": "Etika Korea",
        "icon": "🙇",
        "facts": [
            {"fact_en": "Bow when greeting (angle shows respect level), deeper bow = more respect", "fact_id": "Membungkuk saat menyapa (sudut menunjukkan tingkat hormat)", "korean_term": "인사"},
            {"fact_en": "Remove shoes when entering homes and some restaurants", "fact_id": "Lepas sepatu saat masuk rumah dan beberapa restoran", "korean_term": "신발"},
            {"fact_en": "Use both hands when giving/receiving from elders", "fact_id": "Gunakan dua tangan saat memberi/menerima dari yang lebih tua", "korean_term": "두 손"},
            {"fact_en": "존댓말 (honorific speech) - must use with elders, strangers, superiors", "fact_id": "존댓말 (bahasa hormat) - wajib digunakan dengan orang tua, orang asing, atasan", "korean_term": "존댓말"},
            {"fact_en": "Don't pour your own drink in social settings; pour for others, they pour for you", "fact_id": "Jangan menuangkan minuman sendiri; tuangkan untuk orang lain, mereka menuangkan untuk Anda", "korean_term": "술자리 예절"},
            {"fact_en": "Wait for elders to eat first before starting your meal", "fact_id": "Tunggu yang lebih tua makan duluan sebelum mulai makan", "korean_term": "식사 예절"},
        ],
        "test_questions": [
            {"question": "한국에서 어른에게 물건을 줄 때 어떻게 합니까?", "question_en": "How do you give something to an elder in Korea?", "options": ["한 손으로", "두 손으로", "왼손으로", "던져서"], "answer": 1},
        ]
    },
    {
        "id": 4,
        "title_ko": "음식 문화",
        "title_en": "Food Culture",
        "title_id": "Budaya Makanan",
        "icon": "🥢",
        "facts": [
            {"fact_en": "김치 (Kimchi) - fermented vegetables, served with almost every meal, UNESCO heritage", "fact_id": "김치 - sayuran fermentasi, disajikan hampir setiap makan, warisan UNESCO", "korean_term": "김치"},
            {"fact_en": "반찬 (Banchan) - multiple small side dishes served with rice", "fact_id": "반찬 - beberapa lauk kecil disajikan dengan nasi", "korean_term": "반찬"},
            {"fact_en": "Use metal chopsticks (젓가락) and spoon (숟가락)", "fact_id": "Gunakan sumpit logam (젓가락) dan sendok (숟가락)", "korean_term": "젓가락, 숟가락"},
            {"fact_en": "Say 잘 먹겠습니다 before eating, 잘 먹었습니다 after", "fact_id": "Bilang 잘 먹겠습니다 sebelum makan, 잘 먹었습니다 sesudah makan", "korean_term": "잘 먹겠습니다"},
            {"fact_en": "Rice is the staple food; a meal without rice isn't considered a proper meal", "fact_id": "Nasi adalah makanan pokok; makan tanpa nasi tidak dianggap makan yang layak", "korean_term": "밥"},
        ],
        "test_questions": [
            {"question": "한국에서 밥을 먹기 전에 뭐라고 합니까?", "question_en": "What do you say before eating in Korea?", "options": ["잘 먹겠습니다", "잘 먹었습니다", "감사합니다", "안녕하세요"], "answer": 0},
        ]
    },
    {
        "id": 5,
        "title_ko": "대한민국 정부",
        "title_en": "Korean Government",
        "title_id": "Pemerintah Korea",
        "icon": "🏛️",
        "facts": [
            {"fact_en": "President (대통령) is head of state, elected for 5 years, no re-election", "fact_id": "Presiden (대통령) adalah kepala negara, dipilih untuk 5 tahun, tidak bisa dipilih lagi", "korean_term": "대통령"},
            {"fact_en": "National Assembly (국회) - unicameral legislature with 300 members", "fact_id": "Majelis Nasional (국회) - legislatif satu kamar dengan 300 anggota", "korean_term": "국회"},
            {"fact_en": "Capital city: 서울 (Seoul)", "fact_id": "Ibu kota: 서울 (Seoul)", "korean_term": "서울"},
            {"fact_en": "Administrative capital (some functions): 세종시 (Sejong City)", "fact_id": "Ibu kota administratif (beberapa fungsi): 세종시 (Kota Sejong)", "korean_term": "세종시"},
            {"fact_en": "Official name: 대한민국 (Republic of Korea / ROK)", "fact_id": "Nama resmi: 대한민국 (Republik Korea)", "korean_term": "대한민국"},
        ],
        "test_questions": [
            {"question": "대한민국의 수도는 어디입니까?", "question_en": "What is the capital of Korea?", "options": ["부산", "인천", "서울", "세종"], "answer": 2},
            {"question": "대한민국 대통령의 임기는 몇 년입니까?", "question_en": "How many years is the president's term?", "options": ["3년", "4년", "5년", "6년"], "answer": 2},
        ]
    },
    {
        "id": 6,
        "title_ko": "한국 지리",
        "title_en": "Korean Geography",
        "title_id": "Geografi Korea",
        "icon": "🗺️",
        "facts": [
            {"fact_en": "Korean Peninsula divided: South (대한민국) and North (조선민주주의인민공화국)", "fact_id": "Semenanjung Korea terbagi: Selatan (대한민국) dan Utara (Korea Utara)", "korean_term": "한반도"},
            {"fact_en": "Major river through Seoul: 한강 (Han River)", "fact_id": "Sungai utama melalui Seoul: 한강 (Sungai Han)", "korean_term": "한강"},
            {"fact_en": "Highest mountain: 한라산 (Hallasan) on Jeju Island, 1,947m", "fact_id": "Gunung tertinggi: 한라산 di Pulau Jeju, 1.947m", "korean_term": "한라산"},
            {"fact_en": "독도 (Dokdo) - Korean territory in East Sea, important sovereignty issue", "fact_id": "독도 - wilayah Korea di Laut Timur, isu kedaulatan penting", "korean_term": "독도"},
            {"fact_en": "Major cities: 서울, 부산, 인천, 대구, 대전, 광주, 수원", "fact_id": "Kota-kota utama: Seoul, Busan, Incheon, Daegu, Daejeon, Gwangju, Suwon", "korean_term": "도시"},
            {"fact_en": "제주도 (Jeju Island) - largest island, popular tourist destination, UNESCO site", "fact_id": "제주도 (Pulau Jeju) - pulau terbesar, destinasi wisata populer, situs UNESCO", "korean_term": "제주도"},
        ],
        "test_questions": [
            {"question": "서울을 지나는 큰 강의 이름은?", "question_en": "What is the name of the big river through Seoul?", "options": ["낙동강", "한강", "금강", "영산강"], "answer": 1},
            {"question": "한국에서 가장 높은 산은?", "question_en": "What is the highest mountain in Korea?", "options": ["설악산", "지리산", "한라산", "북한산"], "answer": 2},
        ]
    },
    {
        "id": 7,
        "title_ko": "비자와 체류",
        "title_en": "Visa & Residency",
        "title_id": "Visa & Tinggal",
        "icon": "📋",
        "facts": [
            {"fact_en": "외국인등록증 (ARC) - Alien Registration Card, must carry at all times", "fact_id": "외국인등록증 (ARC) - Kartu Registrasi Orang Asing, wajib dibawa setiap saat", "korean_term": "외국인등록증"},
            {"fact_en": "출입국관리사무소 - Immigration Office, handles visa extensions and changes", "fact_id": "출입국관리사무소 - Kantor Imigrasi, mengurus perpanjangan dan perubahan visa", "korean_term": "출입국관리사무소"},
            {"fact_en": "체류자격 - Status of stay (visa type), e.g., E-7 (professional), F-2 (resident)", "fact_id": "체류자격 - Status tinggal (jenis visa), contoh: E-7 (profesional), F-2 (penduduk)", "korean_term": "체류자격"},
            {"fact_en": "Must report address changes within 14 days at 주민센터 or immigration", "fact_id": "Wajib melaporkan perubahan alamat dalam 14 hari di 주민센터 atau imigrasi", "korean_term": "전입신고"},
            {"fact_en": "KIIP (사회통합프로그램) helps earn points for F-2-7 visa and citizenship", "fact_id": "KIIP (사회통합프로그램) membantu mendapatkan poin untuk visa F-2-7 dan kewarganegaraan", "korean_term": "사회통합프로그램"},
        ],
        "test_questions": [
            {"question": "외국인이 항상 가지고 다녀야 하는 것은?", "question_en": "What must foreigners always carry?", "options": ["여권", "외국인등록증", "건강보험증", "운전면허증"], "answer": 1},
        ]
    },
    {
        "id": 8,
        "title_ko": "생활 정보",
        "title_en": "Living Information",
        "title_id": "Informasi Kehidupan",
        "icon": "📞",
        "facts": [
            {"fact_en": "112 - Police emergency", "fact_id": "112 - Darurat polisi", "korean_term": "112"},
            {"fact_en": "119 - Fire/Ambulance emergency", "fact_id": "119 - Darurat pemadam/ambulans", "korean_term": "119"},
            {"fact_en": "1345 - Foreigner helpline (immigration questions, multilingual)", "fact_id": "1345 - Hotline orang asing (pertanyaan imigrasi, multibahasa)", "korean_term": "1345"},
            {"fact_en": "건강보험 (National Health Insurance) - mandatory for all residents, employer shares cost", "fact_id": "건강보험 (Asuransi Kesehatan Nasional) - wajib untuk semua penduduk, perusahaan berbagi biaya", "korean_term": "건강보험"},
            {"fact_en": "주민센터 (Community Center) - resident registration, civil documents", "fact_id": "주민센터 (Balai Warga) - pendaftaran penduduk, dokumen sipil", "korean_term": "주민센터"},
            {"fact_en": "Garbage must be sorted: general (종량제봉투), recyclable, food waste", "fact_id": "Sampah harus dipisah: umum (종량제봉투), daur ulang, sampah makanan", "korean_term": "분리수거"},
        ],
        "test_questions": [
            {"question": "화재가 났을 때 전화하는 번호는?", "question_en": "What number to call for fire?", "options": ["110", "112", "119", "1345"], "answer": 2},
            {"question": "외국인을 위한 전화 상담 번호는?", "question_en": "What is the foreigner helpline number?", "options": ["112", "119", "1345", "120"], "answer": 2},
        ]
    },
    {
        "id": 9,
        "title_ko": "교육 제도",
        "title_en": "Education System",
        "title_id": "Sistem Pendidikan",
        "icon": "🎓",
        "facts": [
            {"fact_en": "초등학교 (Elementary) - 6 years (ages 7-12)", "fact_id": "초등학교 (SD) - 6 tahun (usia 7-12)", "korean_term": "초등학교"},
            {"fact_en": "중학교 (Middle School) - 3 years (ages 13-15)", "fact_id": "중학교 (SMP) - 3 tahun (usia 13-15)", "korean_term": "중학교"},
            {"fact_en": "고등학교 (High School) - 3 years (ages 16-18)", "fact_id": "고등학교 (SMA) - 3 tahun (usia 16-18)", "korean_term": "고등학교"},
            {"fact_en": "대학교 (University) - 4 years (대학원 for graduate school)", "fact_id": "대학교 (Universitas) - 4 tahun (대학원 untuk pascasarjana)", "korean_term": "대학교"},
            {"fact_en": "Education system: 6-3-3-4 structure, mandatory through middle school", "fact_id": "Sistem pendidikan: struktur 6-3-3-4, wajib sampai SMP", "korean_term": "교육 제도"},
            {"fact_en": "수능 (CSAT) - College Scholastic Ability Test, extremely important national exam", "fact_id": "수능 (CSAT) - Ujian Masuk Universitas, ujian nasional yang sangat penting", "korean_term": "수능"},
        ],
        "test_questions": [
            {"question": "한국 교육 순서가 맞는 것은?", "question_en": "What is the correct order of Korean education?", "options": ["중학교→초등학교→고등학교→대학교", "초등학교→중학교→고등학교→대학교", "초등학교→고등학교→중학교→대학교", "고등학교→중학교→초등학교→대학교"], "answer": 1},
        ]
    },
    {
        "id": 10,
        "title_ko": "한국 역사 기초",
        "title_en": "Basic Korean History",
        "title_id": "Sejarah Korea Dasar",
        "icon": "📜",
        "facts": [
            {"fact_en": "세종대왕 (King Sejong the Great) - created 한글 (Hangul) in 1443", "fact_id": "세종대왕 (Raja Sejong Agung) - menciptakan 한글 (Hangul) pada tahun 1443", "korean_term": "세종대왕"},
            {"fact_en": "한글 was published in 훈민정음 (1446) - designed to be easy to learn", "fact_id": "한글 diterbitkan dalam 훈민정음 (1446) - dirancang agar mudah dipelajari", "korean_term": "훈민정음"},
            {"fact_en": "대한민국 founded: 1948년 8월 15일 (August 15, 1948)", "fact_id": "대한민국 didirikan: 15 Agustus 1948", "korean_term": "대한민국 건국"},
            {"fact_en": "6.25 전쟁 (Korean War): 1950-1953, divided Korea at 38th parallel", "fact_id": "6.25 전쟁 (Perang Korea): 1950-1953, membagi Korea di garis paralel ke-38", "korean_term": "6.25 전쟁"},
            {"fact_en": "조선 (Joseon Dynasty): 1392-1897, Korea's longest dynasty", "fact_id": "조선 (Dinasti Joseon): 1392-1897, dinasti terlama Korea", "korean_term": "조선"},
            {"fact_en": "일제강점기 (Japanese occupation): 1910-1945", "fact_id": "일제강점기 (Pendudukan Jepang): 1910-1945", "korean_term": "일제강점기"},
        ],
        "test_questions": [
            {"question": "한글을 만든 사람은 누구입니까?", "question_en": "Who created Hangul?", "options": ["이순신", "세종대왕", "광개토대왕", "단군"], "answer": 1},
            {"question": "대한민국은 몇 년에 세워졌습니까?", "question_en": "What year was the Republic of Korea founded?", "options": ["1945년", "1948년", "1950년", "1953년"], "answer": 1},
        ]
    },
]
