# -*- coding: utf-8 -*-
"""
KIIP Study App - Complete Hangul Data with Indonesian Equivalents
Covers all consonants, vowels, batchim, and syllable block structures.
"""

# Basic consonants (14)
BASIC_CONSONANTS = [
    {"char": "ㄱ", "name": "기역", "romanization": "g/k", "indonesian": "'g' seperti 'garam'", "example_word": "가방", "example_meaning": "bag/tas"},
    {"char": "ㄴ", "name": "니은", "romanization": "n", "indonesian": "'n' seperti 'nasi'", "example_word": "나라", "example_meaning": "country/negara"},
    {"char": "ㄷ", "name": "디귿", "romanization": "d/t", "indonesian": "'d' seperti 'dua'", "example_word": "다리", "example_meaning": "bridge, leg/jembatan, kaki"},
    {"char": "ㄹ", "name": "리을", "romanization": "r/l", "indonesian": "'r/l' antara 'r' dan 'l'", "example_word": "라면", "example_meaning": "ramen/mie instan"},
    {"char": "ㅁ", "name": "미음", "romanization": "m", "indonesian": "'m' seperti 'makan'", "example_word": "마음", "example_meaning": "heart, mind/hati"},
    {"char": "ㅂ", "name": "비읍", "romanization": "b/p", "indonesian": "'b' seperti 'buku'", "example_word": "바다", "example_meaning": "sea/laut"},
    {"char": "ㅅ", "name": "시옷", "romanization": "s", "indonesian": "'s' seperti 'satu'", "example_word": "사람", "example_meaning": "person/orang"},
    {"char": "ㅇ", "name": "이응", "romanization": "silent/ng", "indonesian": "diam di awal, 'ng' seperti 'ngarai' di akhir", "example_word": "아이", "example_meaning": "child/anak"},
    {"char": "ㅈ", "name": "지읒", "romanization": "j", "indonesian": "'j' seperti 'jalan'", "example_word": "자동차", "example_meaning": "car/mobil"},
    {"char": "ㅊ", "name": "치읓", "romanization": "ch", "indonesian": "'c' seperti 'cari'", "example_word": "친구", "example_meaning": "friend/teman"},
    {"char": "ㅋ", "name": "키읔", "romanization": "k", "indonesian": "'k' kuat seperti 'kuda'", "example_word": "커피", "example_meaning": "coffee/kopi"},
    {"char": "ㅌ", "name": "티읕", "romanization": "t", "indonesian": "'t' kuat seperti 'topi'", "example_word": "토끼", "example_meaning": "rabbit/kelinci"},
    {"char": "ㅍ", "name": "피읖", "romanization": "p", "indonesian": "'p' kuat seperti 'padi'", "example_word": "포도", "example_meaning": "grape/anggur"},
    {"char": "ㅎ", "name": "히읗", "romanization": "h", "indonesian": "'h' seperti 'hari'", "example_word": "하늘", "example_meaning": "sky/langit"},
]

# Double consonants (5)
DOUBLE_CONSONANTS = [
    {"char": "ㄲ", "name": "쌍기역", "romanization": "kk", "indonesian": "'k' tegas/keras, tahan napas", "example_word": "꽃", "example_meaning": "flower/bunga"},
    {"char": "ㄸ", "name": "쌍디귿", "romanization": "tt", "indonesian": "'t' tegas/keras", "example_word": "땅", "example_meaning": "land, ground/tanah"},
    {"char": "ㅃ", "name": "쌍비읍", "romanization": "pp", "indonesian": "'p' tegas/keras", "example_word": "빵", "example_meaning": "bread/roti"},
    {"char": "ㅆ", "name": "쌍시옷", "romanization": "ss", "indonesian": "'s' tegas/keras", "example_word": "쓰다", "example_meaning": "to write/menulis"},
    {"char": "ㅉ", "name": "쌍지읒", "romanization": "jj", "indonesian": "'j' tegas/keras", "example_word": "짜다", "example_meaning": "salty/asin"},
]

# Basic vowels (10)
BASIC_VOWELS = [
    {"char": "ㅏ", "name": "아", "romanization": "a", "indonesian": "'a' seperti 'apa'", "example_word": "아버지", "example_meaning": "father/ayah"},
    {"char": "ㅑ", "name": "야", "romanization": "ya", "indonesian": "'ya' seperti 'yang'", "example_word": "야구", "example_meaning": "baseball/bisbol"},
    {"char": "ㅓ", "name": "어", "romanization": "eo", "indonesian": "'o' terbuka seperti 'orang' (mulut lebih buka)", "example_word": "어머니", "example_meaning": "mother/ibu"},
    {"char": "ㅕ", "name": "여", "romanization": "yeo", "indonesian": "'yo' terbuka", "example_word": "여자", "example_meaning": "woman/perempuan"},
    {"char": "ㅗ", "name": "오", "romanization": "o", "indonesian": "'o' bulat seperti 'oleh' (bibir bulat)", "example_word": "오늘", "example_meaning": "today/hari ini"},
    {"char": "ㅛ", "name": "요", "romanization": "yo", "indonesian": "'yo' bulat", "example_word": "요리", "example_meaning": "cooking/masak"},
    {"char": "ㅜ", "name": "우", "romanization": "u", "indonesian": "'u' seperti 'untuk'", "example_word": "우유", "example_meaning": "milk/susu"},
    {"char": "ㅠ", "name": "유", "romanization": "yu", "indonesian": "'yu' seperti 'yuk'", "example_word": "유학", "example_meaning": "study abroad/kuliah di luar negeri"},
    {"char": "ㅡ", "name": "으", "romanization": "eu", "indonesian": "'e pepet' seperti 'pelan' (tidak ada padanan persis)", "example_word": "으른", "example_meaning": "adult/dewasa"},
    {"char": "ㅣ", "name": "이", "romanization": "i", "indonesian": "'i' seperti 'ini'", "example_word": "이름", "example_meaning": "name/nama"},
]

# Compound vowels (11)
COMPOUND_VOWELS = [
    {"char": "ㅐ", "name": "애", "romanization": "ae", "indonesian": "'e' terbuka seperti 'enak'", "example_word": "개", "example_meaning": "dog/anjing"},
    {"char": "ㅒ", "name": "얘", "romanization": "yae", "indonesian": "'ye' terbuka", "example_word": "얘기", "example_meaning": "story, talk/cerita"},
    {"char": "ㅔ", "name": "에", "romanization": "e", "indonesian": "'e' seperti 'enak' (praktis sama dengan ㅐ)", "example_word": "세계", "example_meaning": "world/dunia"},
    {"char": "ㅖ", "name": "예", "romanization": "ye", "indonesian": "'ye' seperti 'yes'", "example_word": "예쁘다", "example_meaning": "pretty/cantik"},
    {"char": "ㅘ", "name": "와", "romanization": "wa", "indonesian": "'wa' seperti 'waktu'", "example_word": "과일", "example_meaning": "fruit/buah"},
    {"char": "ㅙ", "name": "왜", "romanization": "wae", "indonesian": "'we' terbuka", "example_word": "왜", "example_meaning": "why/kenapa"},
    {"char": "ㅚ", "name": "외", "romanization": "oe", "indonesian": "'we' (praktis sama dengan ㅙ)", "example_word": "외국", "example_meaning": "foreign country/luar negeri"},
    {"char": "ㅝ", "name": "워", "romanization": "wo", "indonesian": "'wo' seperti 'wo!' (seru)", "example_word": "원", "example_meaning": "won (currency)/won"},
    {"char": "ㅞ", "name": "웨", "romanization": "we", "indonesian": "'we' seperti 'wet' (Inggris)", "example_word": "웨이터", "example_meaning": "waiter/pelayan"},
    {"char": "ㅟ", "name": "위", "romanization": "wi", "indonesian": "'wi' seperti 'wifi'", "example_word": "위", "example_meaning": "top, above/atas"},
    {"char": "ㅢ", "name": "의", "romanization": "ui", "indonesian": "'ui' seperti cepat bilang 'u-i'", "example_word": "의사", "example_meaning": "doctor/dokter"},
]

# Batchim (final consonants) - 7 representative sounds
BATCHIM = {
    "explanation": "받침 is the final consonant in a Korean syllable. While many consonants can appear as 받침, they are all pronounced as one of 7 representative sounds.",
    "seven_sounds": [
        {"sound": "ㄱ [k]", "letters": "ㄱ, ㅋ, ㄲ", "example": "각, 부엌, 밖", "indonesian": "seperti 'k' di akhir kata 'tidak' (tahan, tidak lepas)"},
        {"sound": "ㄴ [n]", "letters": "ㄴ", "example": "산, 눈", "indonesian": "seperti 'n' di akhir 'makan'"},
        {"sound": "ㄷ [t]", "letters": "ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ, ㅎ", "example": "닫, 끝, 옷, 있, 낮, 꽃, 좋", "indonesian": "seperti 't' di akhir 'cepat' (tahan, tidak lepas)"},
        {"sound": "ㄹ [l]", "letters": "ㄹ", "example": "달, 길", "indonesian": "seperti 'l' di akhir 'awal'"},
        {"sound": "ㅁ [m]", "letters": "ㅁ", "example": "감, 봄", "indonesian": "seperti 'm' di akhir 'malam'"},
        {"sound": "ㅂ [p]", "letters": "ㅂ, ㅍ", "example": "밥, 앞", "indonesian": "seperti 'p' di akhir (tahan bibir, tidak lepas)"},
        {"sound": "ㅇ [ng]", "letters": "ㅇ", "example": "강, 공", "indonesian": "seperti 'ng' di akhir 'orang'"},
    ],
    "double_batchim": [
        {"batchim": "ㄳ", "pronounced": "ㄱ", "example": "삶 → [삼]... but 넋 → [넉]"},
        {"batchim": "ㄵ", "pronounced": "ㄴ", "example": "앉다 → [안따]"},
        {"batchim": "ㄶ", "pronounced": "ㄴ", "example": "많다 → [만타]"},
        {"batchim": "ㄺ", "pronounced": "ㄹ", "example": "읽다 → [일따]"},
        {"batchim": "ㄻ", "pronounced": "ㅁ", "example": "삶 → [삼]"},
        {"batchim": "ㄼ", "pronounced": "ㄹ", "example": "넓다 → [널따]"},
        {"batchim": "ㄾ", "pronounced": "ㄹ", "example": "핥다 → [할따]"},
        {"batchim": "ㅀ", "pronounced": "ㄹ", "example": "잃다 → [일타]... lost"},
        {"batchim": "ㅄ", "pronounced": "ㅂ", "example": "없다 → [업따]"},
    ]
}

# Syllable block structure
SYLLABLE_BLOCKS = {
    "explanation": "Korean syllables are written in blocks. Each block has 2-4 characters arranged in a specific pattern.",
    "patterns": [
        {"type": "CV (좌우)", "description": "Consonant + Vertical vowel (left-right)", "examples": ["가 = ㄱ+ㅏ", "나 = ㄴ+ㅏ", "시 = ㅅ+ㅣ"], "layout": "left-right"},
        {"type": "CV (상하)", "description": "Consonant + Horizontal vowel (top-bottom)", "examples": ["고 = ㄱ+ㅗ", "누 = ㄴ+ㅜ", "무 = ㅁ+ㅜ"], "layout": "top-bottom"},
        {"type": "CVC (좌우+받침)", "description": "Consonant + Vertical vowel + 받침", "examples": ["간 = ㄱ+ㅏ+ㄴ", "말 = ㅁ+ㅏ+ㄹ"], "layout": "left-right + bottom"},
        {"type": "CVC (상하+받침)", "description": "Consonant + Horizontal vowel + 받침", "examples": ["곤 = ㄱ+ㅗ+ㄴ", "문 = ㅁ+ㅜ+ㄴ"], "layout": "top-bottom + bottom"},
    ],
    "tips": [
        "ㅏ, ㅑ, ㅓ, ㅕ, ㅣ are VERTICAL vowels -> character goes to the RIGHT of the consonant",
        "ㅗ, ㅛ, ㅜ, ㅠ, ㅡ are HORIZONTAL vowels -> character goes BELOW the consonant",
        "Compound vowels (ㅘ, ㅙ, etc.) combine both patterns",
        "받침 ALWAYS goes at the BOTTOM of the block",
        "Every block MUST start with a consonant (use ㅇ as silent placeholder for vowel-initial syllables)",
    ]
}
