// ============================================================
// KIIP Study Web App - Main JavaScript
// Complete interactivity: quizzes, flashcards, tests, progress
// ============================================================

const KIIPApp = {

    // ── Constants ────────────────────────────────────────────
    TEST_DATE: new Date('2026-04-11T13:00:00+09:00'),

    LEVELS: [
        { min: 0,  max: 10,  level: 0, name: '기초 (Basic)',                hours: 15  },
        { min: 11, max: 29,  level: 1, name: '초급1 (Beginner 1)',          hours: 100 },
        { min: 30, max: 49,  level: 2, name: '초급2 (Beginner 2)',          hours: 100 },
        { min: 50, max: 69,  level: 3, name: '중급1 (Intermediate 1)',      hours: 100 },
        { min: 70, max: 84,  level: 4, name: '중급2 (Intermediate 2)',      hours: 100 },
        { min: 85, max: 100, level: 5, name: '한국사회이해 (Korean Society)', hours: 50  },
    ],

    // Runtime state
    _countdownInterval: null,
    _testTimerInterval: null,

    // ── Initialisation ───────────────────────────────────────
    init: function () {
        this.initDarkMode();
        this.initActiveNav();
        this.initCountdown();
        this.initHangulQuiz();
        this.initFlashcards();
        this.initGrammarQuiz();
        this.initCultureQuiz();
        this.initPracticeTest();
        this.initScheduleHighlight();
        this.initDashboardProgress();
    },

    // ── localStorage helpers ─────────────────────────────────
    storage: {
        get: function (key, fallback) {
            try {
                var raw = localStorage.getItem('kiip_' + key);
                return raw ? JSON.parse(raw) : (fallback !== undefined ? fallback : null);
            } catch (e) {
                return fallback !== undefined ? fallback : null;
            }
        },
        set: function (key, value) {
            try {
                localStorage.setItem('kiip_' + key, JSON.stringify(value));
            } catch (e) {
                // storage full or private mode – silently ignore
            }
        },
        remove: function (key) {
            try {
                localStorage.removeItem('kiip_' + key);
            } catch (e) { /* ignore */ }
        }
    },

    // helper: read page-embedded JSON
    getPageData: function () {
        var el = document.getElementById('page-data');
        if (!el) return null;
        try { return JSON.parse(el.textContent); } catch (e) { return null; }
    },

    // helper: shuffle array (Fisher-Yates)
    shuffle: function (arr) {
        var a = arr.slice();
        for (var i = a.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var t = a[i]; a[i] = a[j]; a[j] = t;
        }
        return a;
    },

    // helper: pick N random items from array
    pickRandom: function (arr, n) {
        return this.shuffle(arr).slice(0, n);
    },

    // helper: determine KIIP level from score (0-100)
    levelFromScore: function (score) {
        for (var i = this.LEVELS.length - 1; i >= 0; i--) {
            if (score >= this.LEVELS[i].min) return this.LEVELS[i];
        }
        return this.LEVELS[0];
    },

    // ══════════════════════════════════════════════════════════
    // A. DARK MODE
    // ══════════════════════════════════════════════════════════
    initDarkMode: function () {
        var saved = this.storage.get('darkMode', null);
        if (saved === true) {
            document.documentElement.setAttribute('data-bs-theme', 'dark');
        } else if (saved === false) {
            document.documentElement.setAttribute('data-bs-theme', 'light');
        }
        // else respect whatever the HTML already has

        var toggle = document.getElementById('darkModeToggle');
        if (!toggle) return;

        this._updateDarkModeIcon(toggle);

        var self = this;
        toggle.addEventListener('click', function () {
            var current = document.documentElement.getAttribute('data-bs-theme');
            var next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-bs-theme', next);
            self.storage.set('darkMode', next === 'dark');
            self._updateDarkModeIcon(toggle);
        });
    },

    _updateDarkModeIcon: function (btn) {
        var isDark = document.documentElement.getAttribute('data-bs-theme') === 'dark';
        var icon = btn.querySelector('i');
        if (icon) {
            icon.className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
        }
        btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    },

    // ══════════════════════════════════════════════════════════
    // B. NAVIGATION – active state
    // ══════════════════════════════════════════════════════════
    initActiveNav: function () {
        var path = window.location.pathname;

        // Desktop navbar
        document.querySelectorAll('.navbar .nav-link').forEach(function (link) {
            var href = link.getAttribute('href');
            if (!href) return;
            if (path === href || (href !== '/' && path.startsWith(href))) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Mobile bottom nav
        document.querySelectorAll('.bottom-nav-item').forEach(function (link) {
            var href = link.getAttribute('href');
            if (!href) return;
            if (path === href || (href !== '/' && path.startsWith(href))) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    },

    // ══════════════════════════════════════════════════════════
    // C. COUNTDOWN TIMER
    // ══════════════════════════════════════════════════════════
    initCountdown: function () {
        var bigEl   = document.getElementById('countdown-days');
        var detailEl = document.getElementById('countdown-detail');
        if (!bigEl) return; // not on a page with countdown

        var self = this;

        function update() {
            var now  = new Date();
            var diff = self.TEST_DATE - now;

            if (diff <= 0) {
                bigEl.textContent = '0';
                if (detailEl) detailEl.textContent = 'Test day is here!';
                clearInterval(self._countdownInterval);
                return;
            }

            var days    = Math.floor(diff / 86400000);
            var hours   = Math.floor((diff % 86400000) / 3600000);
            var minutes = Math.floor((diff % 3600000) / 60000);
            var seconds = Math.floor((diff % 60000) / 1000);

            bigEl.textContent = days;

            if (detailEl) {
                detailEl.textContent = hours + 'h ' + minutes + 'm ' + seconds + 's remaining';
            }
        }

        update();

        // On dashboard update every second, elsewhere every minute
        var isDashboard = window.location.pathname === '/' || window.location.pathname === '/dashboard';
        this._countdownInterval = setInterval(update, isDashboard ? 1000 : 60000);
    },

    // ══════════════════════════════════════════════════════════
    // D. HANGUL QUIZ ENGINE
    // ══════════════════════════════════════════════════════════
    _hangulState: null,

    initHangulQuiz: function () {
        var container = document.getElementById('hangul-quiz');
        if (!container) return;

        var data = this.getPageData();
        var characters = null;
        if (data && data.characters) {
            characters = data.characters;
        } else if (data && Array.isArray(data)) {
            characters = data;
        }

        if (!characters || characters.length === 0) {
            // try fetching from API
            var self = this;
            fetch('/api/hangul')
                .then(function (r) { return r.json(); })
                .then(function (json) {
                    if (json && json.characters) {
                        self._startHangulQuiz(container, json.characters);
                    } else if (Array.isArray(json)) {
                        self._startHangulQuiz(container, json);
                    }
                })
                .catch(function () {
                    container.innerHTML = '<p class="text-muted">Could not load Hangul data.</p>';
                });
            return;
        }

        this._startHangulQuiz(container, characters);
    },

    _startHangulQuiz: function (container, characters) {
        if (!characters || characters.length < 4) return;

        this._hangulState = {
            characters: characters,
            questions: [],
            currentIndex: 0,
            score: 0,
            total: 10,
            answered: false
        };

        this._generateHangulQuestions();
        this._renderHangulQuestion(container);
    },

    _generateHangulQuestions: function () {
        var state = this._hangulState;
        var chars = state.characters;
        var questions = [];
        var pool = this.shuffle(chars).slice(0, state.total);

        for (var i = 0; i < pool.length; i++) {
            var correct = pool[i];
            var type = Math.floor(Math.random() * 2); // 0 or 1

            var distractors = this.shuffle(
                chars.filter(function (c) { return c.char !== correct.char; })
            ).slice(0, 3);

            var options = this.shuffle(distractors.concat([correct]));

            if (type === 0) {
                // "What sound does this character make?"
                questions.push({
                    type: 'char_to_sound',
                    prompt: correct.char,
                    promptLabel: 'What sound does this character make?',
                    options: options.map(function (o) { return { text: o.romanization || o.roman || o.name, char: o.char }; }),
                    correctChar: correct.char
                });
            } else {
                // "Which character makes this sound?"
                questions.push({
                    type: 'sound_to_char',
                    prompt: correct.romanization || correct.roman || correct.name,
                    promptLabel: 'Which character makes this sound?',
                    options: options.map(function (o) { return { text: o.char, char: o.char }; }),
                    correctChar: correct.char
                });
            }
        }

        state.questions = questions;
    },

    _renderHangulQuestion: function (container) {
        var state = this._hangulState;
        if (!state) return;

        // quiz finished
        if (state.currentIndex >= state.questions.length) {
            this._showHangulResults(container);
            return;
        }

        var q = state.questions[state.currentIndex];
        state.answered = false;

        var html = '';
        html += '<div class="text-center mb-2">';
        html += '<span class="badge bg-secondary">' + (state.currentIndex + 1) + ' / ' + state.questions.length + '</span>';
        html += ' <span class="badge bg-success ms-1">Score: ' + state.score + '</span>';
        html += '</div>';
        html += '<p class="text-center mb-1">' + this._escapeHtml(q.promptLabel) + '</p>';

        if (q.type === 'char_to_sound') {
            html += '<div class="text-center korean-xlarge mb-3">' + this._escapeHtml(q.prompt) + '</div>';
        } else {
            html += '<div class="text-center korean-large mb-3">' + this._escapeHtml(q.prompt) + '</div>';
        }

        html += '<div id="hangul-options">';
        for (var i = 0; i < q.options.length; i++) {
            html += '<button class="quiz-option" data-char="' + this._escapeHtml(q.options[i].char) + '">';
            html += this._escapeHtml(q.options[i].text);
            html += '</button>';
        }
        html += '</div>';

        container.innerHTML = html;

        // bind option clicks
        var self = this;
        container.querySelectorAll('.quiz-option').forEach(function (btn) {
            btn.addEventListener('click', function () {
                if (state.answered) return;
                state.answered = true;
                self._handleHangulAnswer(container, btn.getAttribute('data-char'));
            });
        });
    },

    _handleHangulAnswer: function (container, selectedChar) {
        var state = this._hangulState;
        var q = state.questions[state.currentIndex];
        var isCorrect = selectedChar === q.correctChar;

        if (isCorrect) state.score++;

        // highlight options
        container.querySelectorAll('.quiz-option').forEach(function (btn) {
            btn.classList.add('disabled');
            if (btn.getAttribute('data-char') === q.correctChar) {
                btn.classList.add('correct');
            } else if (btn.getAttribute('data-char') === selectedChar && !isCorrect) {
                btn.classList.add('incorrect');
            }
        });

        // advance after short delay
        var self = this;
        setTimeout(function () {
            state.currentIndex++;
            self._renderHangulQuestion(container);
        }, 1000);
    },

    _showHangulResults: function (container) {
        var state = this._hangulState;
        var pct = Math.round((state.score / state.questions.length) * 100);

        // save progress
        var progress = this.storage.get('hangul_progress', { studied: [], quiz_score: 0, quiz_total: 0 });
        progress.quiz_score = Math.max(progress.quiz_score || 0, state.score);
        progress.quiz_total = state.questions.length;
        this.storage.set('hangul_progress', progress);

        var html = '';
        html += '<div class="text-center py-4">';
        html += '<div class="result-score">' + pct + '%</div>';
        html += '<p class="fs-5">' + state.score + ' / ' + state.questions.length + ' correct</p>';

        if (pct === 100) {
            html += '<p class="text-success fw-bold">Perfect score!</p>';
        } else if (pct >= 70) {
            html += '<p class="text-primary fw-bold">Great job!</p>';
        } else {
            html += '<p class="text-warning fw-bold">Keep practicing!</p>';
        }

        html += '<button class="btn btn-primary mt-3" id="hangul-quiz-restart">Try Again</button>';
        html += '</div>';

        container.innerHTML = html;

        var self = this;
        document.getElementById('hangul-quiz-restart').addEventListener('click', function () {
            self._hangulState.currentIndex = 0;
            self._hangulState.score = 0;
            self._generateHangulQuestions();
            self._renderHangulQuestion(container);
        });
    },

    // ══════════════════════════════════════════════════════════
    // E. VOCABULARY FLASHCARDS
    // ══════════════════════════════════════════════════════════
    _vocabState: null,

    initFlashcards: function () {
        var container = document.getElementById('flashcard-area');
        if (!container) return;

        var data = this.getPageData();
        var words = null;
        if (data && data.words) {
            words = data.words;
        } else if (data && data.vocabulary) {
            words = data.vocabulary;
        } else if (data && Array.isArray(data)) {
            words = data;
        }

        if (!words || words.length === 0) {
            var self = this;
            fetch('/api/vocabulary')
                .then(function (r) { return r.json(); })
                .then(function (json) {
                    var w = json.words || json.vocabulary || (Array.isArray(json) ? json : null);
                    if (w) self._startFlashcards(container, w);
                })
                .catch(function () {
                    container.innerHTML = '<p class="text-muted">Could not load vocabulary data.</p>';
                });
            return;
        }

        this._startFlashcards(container, words);
    },

    _startFlashcards: function (container, words) {
        if (!words || words.length === 0) return;

        this._vocabState = {
            allWords: words,
            words: words,
            currentIndex: 0,
            flipped: false,
            quizMode: false,
            quizScore: 0,
            quizTotal: 0,
            quizAnswered: false,
            studied: this.storage.get('vocab_progress', { studied: [], quiz_score: 0 }).studied || []
        };

        this._initFlashcardControls();
        this._renderFlashcard(container);
    },

    _initFlashcardControls: function () {
        var self = this;

        // category filter
        var catFilter = document.getElementById('vocab-category-filter');
        if (catFilter) {
            catFilter.addEventListener('change', function () {
                var cat = catFilter.value;
                if (!cat || cat === 'all') {
                    self._vocabState.words = self._vocabState.allWords;
                } else {
                    self._vocabState.words = self._vocabState.allWords.filter(function (w) {
                        return w.category === cat;
                    });
                }
                self._vocabState.currentIndex = 0;
                self._vocabState.flipped = false;
                var fc = document.getElementById('flashcard-area');
                if (fc) self._renderFlashcard(fc);
            });
        }

        // prev/next buttons
        var prevBtn = document.getElementById('flashcard-prev');
        var nextBtn = document.getElementById('flashcard-next');

        if (prevBtn) {
            prevBtn.addEventListener('click', function () {
                if (self._vocabState.currentIndex > 0) {
                    self._vocabState.currentIndex--;
                    self._vocabState.flipped = false;
                    var fc = document.getElementById('flashcard-area');
                    if (fc) self._renderFlashcard(fc);
                }
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', function () {
                if (self._vocabState.currentIndex < self._vocabState.words.length - 1) {
                    self._vocabState.currentIndex++;
                    self._vocabState.flipped = false;
                    var fc = document.getElementById('flashcard-area');
                    if (fc) self._renderFlashcard(fc);
                }
            });
        }

        // quiz mode toggle
        var quizToggle = document.getElementById('vocab-quiz-toggle');
        if (quizToggle) {
            quizToggle.addEventListener('click', function () {
                self._vocabState.quizMode = !self._vocabState.quizMode;
                self._vocabState.quizScore = 0;
                self._vocabState.quizTotal = 0;
                self._vocabState.currentIndex = 0;
                self._vocabState.flipped = false;
                if (self._vocabState.quizMode) {
                    self._vocabState.words = self.shuffle(self._vocabState.words);
                }
                quizToggle.textContent = self._vocabState.quizMode ? 'Flashcard Mode' : 'Quiz Mode';
                var fc = document.getElementById('flashcard-area');
                if (fc) self._renderFlashcard(fc);
            });
        }
    },

    _renderFlashcard: function (container) {
        var state = this._vocabState;
        if (!state || state.words.length === 0) {
            container.innerHTML = '<p class="text-muted text-center">No vocabulary words to display.</p>';
            return;
        }

        var word = state.words[state.currentIndex];
        var korean   = word.korean   || word.word || '';
        var english  = word.english  || word.meaning || '';
        var indo     = word.indonesian || word.indo || '';
        var roman    = word.romanization || word.roman || '';

        // update counter
        var counterEl = document.getElementById('flashcard-counter');
        if (counterEl) {
            counterEl.textContent = (state.currentIndex + 1) + ' / ' + state.words.length;
        }

        if (state.quizMode) {
            this._renderVocabQuiz(container, word);
            return;
        }

        // mark as studied
        var wordId = word.id || korean;
        if (state.studied.indexOf(wordId) === -1) {
            state.studied.push(wordId);
            var progress = this.storage.get('vocab_progress', { studied: [], quiz_score: 0 });
            progress.studied = state.studied;
            this.storage.set('vocab_progress', progress);
        }

        var html = '';
        html += '<div class="flashcard-container" id="flashcard-flip-target">';
        html += '  <div class="flashcard' + (state.flipped ? ' flipped' : '') + '">';
        html += '    <div class="flashcard-front">';
        html += '      <div class="korean-word">' + this._escapeHtml(korean) + '</div>';
        html += '      <div class="text-muted mt-2" style="font-size:0.85rem;">Tap to reveal</div>';
        html += '    </div>';
        html += '    <div class="flashcard-back">';
        html += '      <div class="english-word">' + this._escapeHtml(english) + '</div>';
        if (indo) {
            html += '      <div class="indonesian-word mt-1">' + this._escapeHtml(indo) + '</div>';
        }
        if (roman) {
            html += '      <div class="romanization mt-1">' + this._escapeHtml(roman) + '</div>';
        }
        html += '    </div>';
        html += '  </div>';
        html += '</div>';

        container.innerHTML = html;

        // bind flip
        var self = this;
        document.getElementById('flashcard-flip-target').addEventListener('click', function () {
            state.flipped = !state.flipped;
            var card = this.querySelector('.flashcard');
            if (card) card.classList.toggle('flipped');
        });

        // update prev/next button states
        var prevBtn = document.getElementById('flashcard-prev');
        var nextBtn = document.getElementById('flashcard-next');
        if (prevBtn) prevBtn.disabled = state.currentIndex === 0;
        if (nextBtn) nextBtn.disabled = state.currentIndex >= state.words.length - 1;
    },

    _renderVocabQuiz: function (container, correctWord) {
        var state = this._vocabState;
        state.quizAnswered = false;

        var korean  = correctWord.korean || correctWord.word || '';
        var english = correctWord.english || correctWord.meaning || '';

        // pick 3 distractors
        var distractors = this.shuffle(
            state.allWords.filter(function (w) {
                return (w.korean || w.word) !== korean;
            })
        ).slice(0, 3);

        var allOptions = this.shuffle(distractors.concat([correctWord]));

        var html = '';
        html += '<div class="text-center mb-2">';
        html += '<span class="badge bg-secondary">' + (state.currentIndex + 1) + ' / ' + state.words.length + '</span>';
        html += ' <span class="badge bg-success ms-1">Score: ' + state.quizScore + ' / ' + state.quizTotal + '</span>';
        html += '</div>';
        html += '<p class="text-center mb-1">What does this word mean?</p>';
        html += '<div class="text-center korean-large mb-3">' + this._escapeHtml(korean) + '</div>';
        html += '<div id="vocab-quiz-options">';

        for (var i = 0; i < allOptions.length; i++) {
            var opt = allOptions[i];
            var optKorean = opt.korean || opt.word || '';
            var optEnglish = opt.english || opt.meaning || '';
            html += '<button class="quiz-option" data-korean="' + this._escapeHtml(optKorean) + '">';
            html += this._escapeHtml(optEnglish);
            html += '</button>';
        }
        html += '</div>';

        container.innerHTML = html;

        var self = this;
        container.querySelectorAll('.quiz-option').forEach(function (btn) {
            btn.addEventListener('click', function () {
                if (state.quizAnswered) return;
                state.quizAnswered = true;
                state.quizTotal++;

                var selected = btn.getAttribute('data-korean');
                var isCorrect = selected === korean;
                if (isCorrect) state.quizScore++;

                container.querySelectorAll('.quiz-option').forEach(function (b) {
                    b.classList.add('disabled');
                    if ((b.getAttribute('data-korean')) === korean) {
                        b.classList.add('correct');
                    } else if (b === btn && !isCorrect) {
                        b.classList.add('incorrect');
                    }
                });

                // save progress
                var progress = self.storage.get('vocab_progress', { studied: [], quiz_score: 0 });
                progress.quiz_score = Math.max(progress.quiz_score || 0, state.quizScore);
                self.storage.set('vocab_progress', progress);

                setTimeout(function () {
                    if (state.currentIndex < state.words.length - 1) {
                        state.currentIndex++;
                        self._renderFlashcard(container);
                    } else {
                        self._showVocabQuizResults(container);
                    }
                }, 1000);
            });
        });
    },

    _showVocabQuizResults: function (container) {
        var state = this._vocabState;
        var pct = state.quizTotal > 0 ? Math.round((state.quizScore / state.quizTotal) * 100) : 0;

        var html = '';
        html += '<div class="text-center py-4">';
        html += '<div class="result-score">' + pct + '%</div>';
        html += '<p class="fs-5">' + state.quizScore + ' / ' + state.quizTotal + ' correct</p>';

        if (pct === 100) {
            html += '<p class="text-success fw-bold">Perfect!</p>';
        } else if (pct >= 70) {
            html += '<p class="text-primary fw-bold">Well done!</p>';
        } else {
            html += '<p class="text-warning fw-bold">Keep studying!</p>';
        }

        html += '<button class="btn btn-primary mt-3" id="vocab-quiz-restart">Try Again</button>';
        html += '</div>';

        container.innerHTML = html;

        var self = this;
        document.getElementById('vocab-quiz-restart').addEventListener('click', function () {
            state.quizScore = 0;
            state.quizTotal = 0;
            state.currentIndex = 0;
            state.words = self.shuffle(state.words);
            self._renderFlashcard(container);
        });
    },

    // ══════════════════════════════════════════════════════════
    // F. GRAMMAR MINI QUIZ
    // ══════════════════════════════════════════════════════════
    initGrammarQuiz: function () {
        var quizButtons = document.querySelectorAll('.grammar-quiz-option');
        if (quizButtons.length === 0) return;

        var self = this;
        var completedPatterns = this.storage.get('grammar_progress', { completed: [] }).completed || [];

        // mark already-completed patterns
        completedPatterns.forEach(function (pid) {
            var el = document.querySelector('[data-pattern-id="' + pid + '"]');
            if (el) el.classList.add('border-success');
        });

        quizButtons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var questionContainer = btn.closest('.grammar-quiz-question') || btn.closest('.grammar-quiz');
                if (!questionContainer) return;

                // check if already answered
                if (questionContainer.classList.contains('quiz-answered')) return;

                var isCorrect = btn.getAttribute('data-correct') === 'true';
                var patternId = btn.getAttribute('data-pattern-id') || questionContainer.getAttribute('data-pattern-id');

                questionContainer.classList.add('quiz-answered');

                // disable all options in this question
                questionContainer.querySelectorAll('.grammar-quiz-option').forEach(function (b) {
                    b.classList.add('disabled');
                    if (b.getAttribute('data-correct') === 'true') {
                        b.classList.add('correct');
                    }
                });

                if (!isCorrect) {
                    btn.classList.add('incorrect');
                }

                // save progress if correct
                if (isCorrect && patternId) {
                    var progress = self.storage.get('grammar_progress', { completed: [] });
                    if (!progress.completed) progress.completed = [];
                    if (progress.completed.indexOf(patternId) === -1) {
                        progress.completed.push(patternId);
                        self.storage.set('grammar_progress', progress);
                    }
                    // visual feedback on card
                    var card = btn.closest('.grammar-card');
                    if (card) card.classList.add('border-success');
                }
            });
        });
    },

    // ══════════════════════════════════════════════════════════
    // G. CULTURE QUIZ
    // ══════════════════════════════════════════════════════════
    initCultureQuiz: function () {
        var toggleBtns = document.querySelectorAll('.culture-quiz-toggle');
        if (toggleBtns.length === 0) return;

        var self = this;
        var studiedTopics = this.storage.get('culture_progress', { studied: [] }).studied || [];

        // mark already-studied
        studiedTopics.forEach(function (tid) {
            var badge = document.querySelector('[data-topic-id="' + tid + '"] .studied-badge');
            if (badge) badge.classList.remove('d-none');
        });

        // toggle quiz visibility
        toggleBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var topicId = btn.getAttribute('data-topic-id');
                var quizArea = document.getElementById('culture-quiz-' + topicId);
                if (quizArea) {
                    quizArea.classList.toggle('d-none');
                }

                // mark as studied
                if (topicId) {
                    var progress = self.storage.get('culture_progress', { studied: [] });
                    if (!progress.studied) progress.studied = [];
                    if (progress.studied.indexOf(topicId) === -1) {
                        progress.studied.push(topicId);
                        self.storage.set('culture_progress', progress);
                    }
                    var badge = document.querySelector('[data-topic-id="' + topicId + '"] .studied-badge');
                    if (badge) badge.classList.remove('d-none');
                }
            });
        });

        // culture quiz answer buttons
        document.querySelectorAll('.culture-quiz-option').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var quizArea = btn.closest('.culture-quiz-area');
                if (!quizArea || quizArea.classList.contains('quiz-answered')) return;

                quizArea.classList.add('quiz-answered');
                var isCorrect = btn.getAttribute('data-correct') === 'true';

                quizArea.querySelectorAll('.culture-quiz-option').forEach(function (b) {
                    b.classList.add('disabled');
                    if (b.getAttribute('data-correct') === 'true') {
                        b.classList.add('correct');
                    }
                });

                if (!isCorrect) {
                    btn.classList.add('incorrect');
                }
            });
        });
    },

    // ══════════════════════════════════════════════════════════
    // H. PRACTICE TEST ENGINE
    // ══════════════════════════════════════════════════════════
    _testState: null,

    initPracticeTest: function () {
        var container = document.getElementById('practice-test');
        if (!container) return;

        var data = this.getPageData();
        if (!data || !data.questions || data.questions.length === 0) return;

        this._testState = {
            questions: data.questions,
            answers: new Array(data.questions.length).fill(null),
            currentIndex: 0,
            timeLimit: (data.time_limit || 50) * 60, // seconds
            timeRemaining: (data.time_limit || 50) * 60,
            timerActive: false,
            testId: data.test_id || 'test1',
            submitted: false,
            categories: data.categories || null
        };

        this._renderTestUI(container);

        // start timer if a timer element exists
        var timerEl = document.getElementById('test-timer');
        if (timerEl) {
            this._startTestTimer(timerEl);
        }
    },

    _renderTestUI: function (container) {
        var state = this._testState;
        if (!state || state.submitted) return;

        this._renderQuestionGrid();
        this._renderTestQuestion(container);
    },

    _renderQuestionGrid: function () {
        var gridEl = document.getElementById('question-grid');
        if (!gridEl) return;

        var state = this._testState;
        var html = '';

        for (var i = 0; i < state.questions.length; i++) {
            var classes = 'q-num';
            if (state.answers[i] !== null) classes += ' answered';
            if (i === state.currentIndex) classes += ' current';
            html += '<div class="' + classes + '" data-index="' + i + '">' + (i + 1) + '</div>';
        }

        gridEl.innerHTML = html;

        // bind clicks
        var self = this;
        gridEl.querySelectorAll('.q-num').forEach(function (el) {
            el.addEventListener('click', function () {
                state.currentIndex = parseInt(el.getAttribute('data-index'));
                var tc = document.getElementById('practice-test');
                if (tc) self._renderTestUI(tc);
            });
        });
    },

    _renderTestQuestion: function (container) {
        var state = this._testState;
        var q = state.questions[state.currentIndex];
        var qArea = document.getElementById('test-question-area');
        if (!qArea) qArea = container;

        var html = '';
        html += '<div class="mb-3">';
        html += '<span class="badge bg-secondary">Question ' + (state.currentIndex + 1) + ' / ' + state.questions.length + '</span>';
        if (q.category) {
            html += ' <span class="badge bg-info ms-1">' + this._escapeHtml(q.category) + '</span>';
        }
        html += '</div>';

        // question text
        html += '<div class="fs-5 mb-3">';
        html += '<strong>' + (state.currentIndex + 1) + '.</strong> ';
        html += this._escapeHtml(q.question || q.text || '');
        html += '</div>';

        // passage / context
        if (q.passage) {
            html += '<div class="border rounded p-3 mb-3 bg-body-secondary">';
            html += this._escapeHtml(q.passage);
            html += '</div>';
        }

        // options
        var options = q.options || [];
        for (var i = 0; i < options.length; i++) {
            var selected = state.answers[state.currentIndex] === i;
            var optClass = 'quiz-option' + (selected ? ' correct' : '');
            html += '<button class="' + optClass + '" data-option="' + i + '">';
            html += String.fromCharCode(9312 + i) + ' '; // circled numbers
            html += this._escapeHtml(options[i]);
            html += '</button>';
        }

        // navigation
        html += '<div class="d-flex justify-content-between mt-3">';
        html += '<button class="btn btn-outline-secondary" id="test-prev"' + (state.currentIndex === 0 ? ' disabled' : '') + '>';
        html += '<i class="bi bi-chevron-left"></i> Previous</button>';

        if (state.currentIndex === state.questions.length - 1) {
            html += '<button class="btn btn-success" id="test-submit">Submit Test</button>';
        } else {
            html += '<button class="btn btn-primary" id="test-next">';
            html += 'Next <i class="bi bi-chevron-right"></i></button>';
        }
        html += '</div>';

        qArea.innerHTML = html;

        // bind option clicks
        var self = this;
        qArea.querySelectorAll('.quiz-option').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var idx = parseInt(btn.getAttribute('data-option'));
                state.answers[state.currentIndex] = idx;
                // re-render to show selection
                self._renderTestUI(document.getElementById('practice-test'));
            });
        });

        // nav buttons
        var prevBtn = document.getElementById('test-prev');
        var nextBtn = document.getElementById('test-next');
        var submitBtn = document.getElementById('test-submit');

        if (prevBtn) {
            prevBtn.addEventListener('click', function () {
                if (state.currentIndex > 0) {
                    state.currentIndex--;
                    self._renderTestUI(document.getElementById('practice-test'));
                }
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', function () {
                if (state.currentIndex < state.questions.length - 1) {
                    state.currentIndex++;
                    self._renderTestUI(document.getElementById('practice-test'));
                }
            });
        }

        if (submitBtn) {
            submitBtn.addEventListener('click', function () {
                var unanswered = state.answers.filter(function (a) { return a === null; }).length;
                if (unanswered > 0) {
                    if (!confirm('You have ' + unanswered + ' unanswered question(s). Submit anyway?')) {
                        return;
                    }
                }
                self._submitTest();
            });
        }
    },

    _startTestTimer: function (timerEl) {
        var state = this._testState;
        state.timerActive = true;

        var self = this;

        function tick() {
            if (!state.timerActive || state.submitted) {
                clearInterval(self._testTimerInterval);
                return;
            }

            state.timeRemaining--;

            var minutes = Math.floor(state.timeRemaining / 60);
            var seconds = state.timeRemaining % 60;
            timerEl.textContent = String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');

            // warning at 5 minutes
            if (state.timeRemaining <= 300) {
                timerEl.classList.add('warning');
            }

            if (state.timeRemaining <= 0) {
                state.timerActive = false;
                clearInterval(self._testTimerInterval);
                self._submitTest();
            }
        }

        // initial display
        var min = Math.floor(state.timeRemaining / 60);
        var sec = state.timeRemaining % 60;
        timerEl.textContent = String(min).padStart(2, '0') + ':' + String(sec).padStart(2, '0');

        this._testTimerInterval = setInterval(tick, 1000);
    },

    _submitTest: function () {
        var state = this._testState;
        if (state.submitted) return;
        state.submitted = true;
        state.timerActive = false;

        if (this._testTimerInterval) {
            clearInterval(this._testTimerInterval);
        }

        // calculate score
        var correct = 0;
        var wrongList = [];
        var categoryScores = {};

        for (var i = 0; i < state.questions.length; i++) {
            var q = state.questions[i];
            var correctAnswer = q.answer !== undefined ? q.answer : q.correct;
            var userAnswer = state.answers[i];
            var cat = q.category || 'General';

            if (!categoryScores[cat]) {
                categoryScores[cat] = { correct: 0, total: 0 };
            }
            categoryScores[cat].total++;

            if (userAnswer === correctAnswer) {
                correct++;
                categoryScores[cat].correct++;
            } else {
                wrongList.push({
                    index: i + 1,
                    question: q.question || q.text || '',
                    yourAnswer: userAnswer !== null ? (q.options[userAnswer] || 'No answer') : 'Not answered',
                    correctAnswer: correctAnswer !== undefined && correctAnswer !== null ? (q.options[correctAnswer] || '') : ''
                });
            }
        }

        var total = state.questions.length;
        var scorePercent = Math.round((correct / total) * 100);
        var levelInfo = this.levelFromScore(scorePercent);

        // save to localStorage
        var testProgress = this.storage.get('test_progress', {});
        var bestKey = state.testId + '_score';
        var levelKey = state.testId + '_level';
        var prevBest = testProgress[bestKey] || 0;
        if (scorePercent > prevBest) {
            testProgress[bestKey] = scorePercent;
            testProgress[levelKey] = levelInfo.name;
            this.storage.set('test_progress', testProgress);
        }

        this._showTestResults(correct, total, scorePercent, levelInfo, categoryScores, wrongList);
    },

    _showTestResults: function (correct, total, scorePercent, levelInfo, categoryScores, wrongList) {
        var container = document.getElementById('practice-test');
        if (!container) return;

        var html = '';
        html += '<div class="text-center py-4">';
        html += '<h2 class="mb-3">Test Results</h2>';
        html += '<div class="result-score">' + scorePercent + '%</div>';
        html += '<p class="fs-5">' + correct + ' / ' + total + ' correct</p>';
        html += '<div class="result-level mt-2">Predicted Level: ' + this._escapeHtml(levelInfo.name) + '</div>';
        html += '<p class="text-muted mt-1">Level ' + levelInfo.level + ' - ' + levelInfo.hours + ' hours of classes</p>';
        html += '</div>';

        // category breakdown
        html += '<div class="mt-4">';
        html += '<h5>Category Breakdown</h5>';
        html += '<div class="table-responsive"><table class="table table-sm">';
        html += '<thead><tr><th>Category</th><th>Score</th><th>Percentage</th></tr></thead><tbody>';

        var cats = Object.keys(categoryScores);
        for (var i = 0; i < cats.length; i++) {
            var cat = cats[i];
            var cs = categoryScores[cat];
            var catPct = Math.round((cs.correct / cs.total) * 100);
            html += '<tr>';
            html += '<td>' + this._escapeHtml(cat) + '</td>';
            html += '<td>' + cs.correct + '/' + cs.total + '</td>';
            html += '<td>';
            html += '<div class="progress" style="height:20px;">';
            html += '<div class="progress-bar" style="width:' + catPct + '%">' + catPct + '%</div>';
            html += '</div>';
            html += '</td>';
            html += '</tr>';
        }

        html += '</tbody></table></div>';
        html += '</div>';

        // wrong answers
        if (wrongList.length > 0) {
            html += '<div class="mt-4">';
            html += '<h5>Review Incorrect Answers (' + wrongList.length + ')</h5>';
            html += '<div class="accordion" id="wrongAnswersAccordion">';

            for (var j = 0; j < wrongList.length; j++) {
                var w = wrongList[j];
                html += '<div class="accordion-item">';
                html += '<h2 class="accordion-header">';
                html += '<button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#wrong-' + j + '">';
                html += 'Q' + w.index + ': ' + this._escapeHtml(w.question.substring(0, 60));
                if (w.question.length > 60) html += '...';
                html += '</button></h2>';
                html += '<div id="wrong-' + j + '" class="accordion-collapse collapse" data-bs-parent="#wrongAnswersAccordion">';
                html += '<div class="accordion-body">';
                html += '<p><strong>Question:</strong> ' + this._escapeHtml(w.question) + '</p>';
                html += '<p class="text-danger"><strong>Your answer:</strong> ' + this._escapeHtml(w.yourAnswer) + '</p>';
                html += '<p class="text-success"><strong>Correct answer:</strong> ' + this._escapeHtml(w.correctAnswer) + '</p>';
                html += '</div></div></div>';
            }

            html += '</div></div>';
        }

        // retry button
        html += '<div class="text-center mt-4">';
        html += '<button class="btn btn-primary btn-lg" id="test-retry">Try Again</button>';
        html += '</div>';

        container.innerHTML = html;

        // hide question grid and timer
        var gridEl = document.getElementById('question-grid');
        if (gridEl) gridEl.style.display = 'none';
        var timerEl = document.getElementById('test-timer');
        if (timerEl) timerEl.style.display = 'none';

        // retry
        var self = this;
        var retryBtn = document.getElementById('test-retry');
        if (retryBtn) {
            retryBtn.addEventListener('click', function () {
                window.location.reload();
            });
        }
    },

    // ══════════════════════════════════════════════════════════
    // I. SCHEDULE HIGHLIGHT
    // ══════════════════════════════════════════════════════════
    initScheduleHighlight: function () {
        var scheduleDays = document.querySelectorAll('.schedule-day');
        if (scheduleDays.length === 0) return;

        var today = new Date();
        today.setHours(0, 0, 0, 0);

        scheduleDays.forEach(function (dayEl) {
            var dateStr = dayEl.getAttribute('data-date');
            if (!dateStr) return;

            var dayDate = new Date(dateStr);
            dayDate.setHours(0, 0, 0, 0);

            // remove any existing state classes
            dayEl.classList.remove('today', 'past');

            if (dayDate.getTime() === today.getTime()) {
                dayEl.classList.add('today');
            } else if (dayDate < today) {
                dayEl.classList.add('past');
            }
        });
    },

    // ══════════════════════════════════════════════════════════
    // J. DASHBOARD PROGRESS
    // ══════════════════════════════════════════════════════════
    initDashboardProgress: function () {
        // Only run on dashboard
        if (window.location.pathname !== '/' && window.location.pathname !== '/dashboard') return;

        this._updateProgressBar('hangul');
        this._updateProgressBar('vocab');
        this._updateProgressBar('grammar');
        this._updateProgressBar('culture');
        this._updateProgressBar('test');
        this._updateOverallProgress();
    },

    _updateProgressBar: function (section) {
        var barEl = document.getElementById('progress-' + section);
        var labelEl = document.getElementById('progress-label-' + section);
        if (!barEl) return;

        var pct = this._calculateSectionProgress(section);

        barEl.style.width = pct + '%';
        barEl.setAttribute('aria-valuenow', pct);
        barEl.textContent = pct + '%';

        if (labelEl) {
            labelEl.textContent = pct + '%';
        }
    },

    _calculateSectionProgress: function (section) {
        switch (section) {
            case 'hangul': {
                var hp = this.storage.get('hangul_progress', { studied: [], quiz_score: 0, quiz_total: 0 });
                var studied = (hp.studied || []).length;
                // assume 40 characters total (14 consonants + 10 vowels + 16 double/compound)
                var totalChars = 40;
                var studyPct = Math.min(100, Math.round((studied / totalChars) * 50));
                var quizPct = hp.quiz_total > 0 ? Math.round((hp.quiz_score / hp.quiz_total) * 50) : 0;
                return Math.min(100, studyPct + quizPct);
            }
            case 'vocab': {
                var vp = this.storage.get('vocab_progress', { studied: [], quiz_score: 0 });
                var wordCount = (vp.studied || []).length;
                // progress based on number of words studied (target ~50 for basic level)
                return Math.min(100, Math.round((wordCount / 50) * 100));
            }
            case 'grammar': {
                var gp = this.storage.get('grammar_progress', { completed: [] });
                var done = (gp.completed || []).length;
                // assume ~10 grammar patterns for the level
                return Math.min(100, Math.round((done / 10) * 100));
            }
            case 'culture': {
                var cp = this.storage.get('culture_progress', { studied: [] });
                var topics = (cp.studied || []).length;
                // assume ~8 culture topics
                return Math.min(100, Math.round((topics / 8) * 100));
            }
            case 'test': {
                var tp = this.storage.get('test_progress', {});
                var score1 = tp.test1_score || 0;
                var score2 = tp.test2_score || 0;
                var best = Math.max(score1, score2);
                return best;
            }
            default:
                return 0;
        }
    },

    _updateOverallProgress: function () {
        var overallEl = document.getElementById('progress-overall');
        var overallLabelEl = document.getElementById('progress-label-overall');
        if (!overallEl) return;

        var hangul  = this._calculateSectionProgress('hangul');
        var vocab   = this._calculateSectionProgress('vocab');
        var grammar = this._calculateSectionProgress('grammar');
        var culture = this._calculateSectionProgress('culture');
        var test    = this._calculateSectionProgress('test');

        // weighted average: hangul 15%, vocab 25%, grammar 25%, culture 15%, test 20%
        var overall = Math.round(
            hangul * 0.15 +
            vocab * 0.25 +
            grammar * 0.25 +
            culture * 0.15 +
            test * 0.20
        );

        overallEl.style.width = overall + '%';
        overallEl.setAttribute('aria-valuenow', overall);
        overallEl.textContent = overall + '%';

        if (overallLabelEl) {
            overallLabelEl.textContent = overall + '%';
        }
    },

    // ══════════════════════════════════════════════════════════
    // UTILITY: HTML escape
    // ══════════════════════════════════════════════════════════
    _escapeHtml: function (str) {
        if (!str) return '';
        var div = document.createElement('div');
        div.appendChild(document.createTextNode(str));
        return div.innerHTML;
    }
};

// ── Bootstrap the app ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
    KIIPApp.init();
});
