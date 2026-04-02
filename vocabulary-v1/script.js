// 英语单词记忆工具 - 主要逻辑

// ==================== 词汇数据合并 ====================
// 将紧凑数组格式的词汇转换为详细对象格式
function convertVocabToArray(arr) {
    return arr.map(item => ({
        word: item[0],
        phonetic: item[1],
        meanings: [{ pos: item[2], definition: item[3] }],
        homophone: item[5] ? { sound: item[5].split('-')[0], tip: item[5] } : null,
        rootAnalysis: item[4] ? {
            parts: item[4].split('+').map(p => ({ part: p, meaning: '' })),
            explanation: item[4]
        } : null,
        examples: [],
        relatedWords: [],
        tags: item[3] ? item[3].split('；').concat(['扩展词库']) : ['扩展词库']
    }));
}

// 合并所有词汇数据
function mergeAllVocabulary() {
    const allVocabArrays = [];
    
    // 检查并添加各个词汇文件
    if (typeof VOCAB_A !== 'undefined') allVocabArrays.push(...VOCAB_A);
    if (typeof VOCAB_D !== 'undefined') allVocabArrays.push(...VOCAB_D);
    if (typeof VOCAB_E !== 'undefined') allVocabArrays.push(...VOCAB_E);
    if (typeof VOCAB_F !== 'undefined') allVocabArrays.push(...VOCAB_F);
    if (typeof VOCAB_G !== 'undefined') allVocabArrays.push(...VOCAB_G);
    if (typeof VOCAB_H !== 'undefined') allVocabArrays.push(...VOCAB_H);
    if (typeof VOCAB_I !== 'undefined') allVocabArrays.push(...VOCAB_I);
    if (typeof VOCAB_JLMN !== 'undefined') allVocabArrays.push(...VOCAB_JLMN);
    if (typeof VOCAB_OPQR !== 'undefined') allVocabArrays.push(...VOCAB_OPQR);
    if (typeof VOCAB_ST !== 'undefined') allVocabArrays.push(...VOCAB_ST);
    if (typeof VOCAB_UVWXYZ !== 'undefined') allVocabArrays.push(...VOCAB_UVWXYZ);
    
    // 转换并合并到vocabularyDB
    const convertedWords = convertVocabToArray(allVocabArrays);
    
    // 去重（优先保留原有vocabularyDB中的详细词条）
    const existingWords = new Set(vocabularyDB.words.map(w => w.word.toLowerCase()));
    const newWords = convertedWords.filter(w => !existingWords.has(w.word.toLowerCase()));
    
    vocabularyDB.words.push(...newWords);
    
    console.log(`词库合并完成！总计 ${vocabularyDB.words.length} 个词汇（新增 ${newWords.length} 个）`);
}

// ==================== 状态管理 ====================
const state = {
    currentWord: null,
    favorites: JSON.parse(localStorage.getItem('favorites')) || [],
    history: JSON.parse(localStorage.getItem('history')) || [],
    stats: JSON.parse(localStorage.getItem('stats')) || {
        totalSearches: 0,
        todaySearches: 0,
        lastDate: new Date().toDateString()
    },
    quiz: {
        currentQuestion: 0,
        totalQuestions: 10,
        correctAnswers: 0,
        questions: []
    }
};

// ==================== DOM 元素 ====================
const elements = {
    searchInput: document.getElementById('searchInput'),
    searchBtn: document.getElementById('searchBtn'),
    wordCard: document.getElementById('wordCard'),
    meaningResults: document.getElementById('meaningResults'),
    emptyState: document.getElementById('emptyState'),
    favoritePanel: document.getElementById('favoritePanel'),
    quizModal: document.getElementById('quizModal'),
    historyModal: document.getElementById('historyModal'),
    
    // 单词卡片元素
    wordText: document.getElementById('wordText'),
    phonetic: document.getElementById('phonetic'),
    meaningContent: document.getElementById('meaningContent'),
    homophoneContent: document.getElementById('homophoneContent'),
    rootContent: document.getElementById('rootContent'),
    exampleContent: document.getElementById('exampleContent'),
    relatedContent: document.getElementById('relatedContent'),
    
    // 统计元素
    totalSearches: document.getElementById('totalSearches'),
    totalFavorites: document.getElementById('totalFavorites'),
    todaySearches: document.getElementById('todaySearches')
};

// ==================== 初始化 ====================
function init() {
    // 合并所有词汇数据
    mergeAllVocabulary();
    updateStats();
    bindEvents();
    checkDailyReset();
}

// 检查是否需要重置每日统计
function checkDailyReset() {
    const today = new Date().toDateString();
    if (state.stats.lastDate !== today) {
        state.stats.todaySearches = 0;
        state.stats.lastDate = today;
        saveStats();
    }
}

// ==================== 事件绑定 ====================
function bindEvents() {
    // 搜索事件
    elements.searchBtn.addEventListener('click', handleSearch);
    elements.searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    
    // 发音按钮
    document.getElementById('speakBtn').addEventListener('click', speakWord);
    
    // 收藏按钮
    document.getElementById('favoriteBtn').addEventListener('click', toggleFavorite);
    
    // 分享按钮
    document.getElementById('shareBtn').addEventListener('click', shareWord);
    
    // 工具栏按钮
    document.getElementById('showFavorite').addEventListener('click', showFavoritePanel);
    document.getElementById('closeFavorite').addEventListener('click', hideFavoritePanel);
    document.getElementById('randomWord').addEventListener('click', showRandomWord);
    document.getElementById('quizMode').addEventListener('click', startQuiz);
    document.getElementById('historyBtn').addEventListener('click', showHistory);
    
    // 快捷词汇点击
    document.querySelectorAll('.quick-word').forEach(btn => {
        btn.addEventListener('click', () => {
            const word = btn.dataset.word;
            elements.searchInput.value = word;
            handleSearch();
        });
    });
    
    // 模态框关闭
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            closeAllModals();
        });
    });
    
    // 点击模态框外部关闭
    elements.quizModal.addEventListener('click', (e) => {
        if (e.target === elements.quizModal) closeAllModals();
    });
    
    elements.historyModal.addEventListener('click', (e) => {
        if (e.target === elements.historyModal) closeAllModals();
    });
    
    // 测验下一题按钮
    document.getElementById('nextQuiz').addEventListener('click', nextQuizQuestion);
    document.getElementById('restartQuiz').addEventListener('click', startQuiz);
}

// ==================== 搜索功能 ====================
function handleSearch() {
    const query = elements.searchInput.value.trim().toLowerCase();
    if (!query) return;
    
    const searchMode = document.querySelector('input[name="searchMode"]:checked').value;
    
    if (searchMode === 'word') {
        searchByWord(query);
    } else {
        searchByMeaning(query);
    }
    
    // 更新统计
    state.stats.totalSearches++;
    state.stats.todaySearches++;
    saveStats();
    updateStats();
    
    // 添加到历史记录
    addToHistory(query, searchMode);
}

function searchByWord(word) {
    const wordData = vocabularyDB.words.find(w => w.word.toLowerCase() === word);
    
    if (wordData) {
        state.currentWord = wordData;
        displayWordCard(wordData);
    } else {
        // 如果找不到精确匹配，尝试模糊搜索
        const similarWords = vocabularyDB.words.filter(w => 
            w.word.toLowerCase().includes(word) || 
            word.includes(w.word.toLowerCase())
        );
        
        if (similarWords.length > 0) {
            state.currentWord = similarWords[0];
            displayWordCard(similarWords[0]);
        } else {
            showNotFound(word);
        }
    }
}

function searchByMeaning(meaning) {
    const words = [];
    
    // 在词汇数据库中搜索
    vocabularyDB.words.forEach(word => {
        const matchMeaning = word.meanings.some(m => 
            m.definition.includes(meaning)
        );
        const matchTags = word.tags.some(t => 
            t.includes(meaning)
        );
        
        if (matchMeaning || matchTags) {
            words.push({
                word: word.word,
                meaning: word.meanings.map(m => m.definition).join('；')
            });
        }
    });
    
    // 在意思映射表中搜索
    for (const [key, wordList] of Object.entries(meaningToWords)) {
        if (key.includes(meaning) || meaning.includes(key)) {
            wordList.forEach(w => {
                if (!words.find(item => item.word === w)) {
                    const wordData = vocabularyDB.words.find(wd => wd.word === w);
                    if (wordData) {
                        words.push({
                            word: wordData.word,
                            meaning: wordData.meanings.map(m => m.definition).join('；')
                        });
                    } else {
                        words.push({
                            word: w,
                            meaning: meaning
                        });
                    }
                }
            });
        }
    }
    
    if (words.length > 0) {
        displayMeaningResults(words);
    } else {
        showNotFound(meaning);
    }
}

// ==================== 显示功能 ====================
function displayWordCard(wordData) {
    elements.emptyState.classList.add('hidden');
    elements.meaningResults.classList.add('hidden');
    elements.wordCard.classList.remove('hidden');
    
    // 单词和音标
    elements.wordText.textContent = wordData.word;
    elements.phonetic.textContent = wordData.phonetic;
    
    // 释义
    let meaningHTML = '';
    wordData.meanings.forEach(m => {
        meaningHTML += `
            <div class="meaning-item">
                <span class="pos">${m.pos}</span>
                <span class="definition">${m.definition}</span>
            </div>
        `;
    });
    elements.meaningContent.innerHTML = meaningHTML;
    
    // 谐音记忆
    if (wordData.homophone) {
        elements.homophoneContent.innerHTML = `
            <p class="homophone-text">🎵 ${wordData.homophone.sound}</p>
            <p class="homophone-tip">💡 ${wordData.homophone.tip}</p>
        `;
    }
    
    // 词根分析
    if (wordData.rootAnalysis) {
        let rootHTML = '<div class="root-breakdown">';
        wordData.rootAnalysis.parts.forEach(part => {
            rootHTML += `
                <div class="root-part">
                    <span class="part">${part.part}</span>
                    <span class="meaning"> = ${part.meaning}</span>
                </div>
            `;
        });
        rootHTML += '</div>';
        rootHTML += `<p class="root-explanation">${wordData.rootAnalysis.explanation}</p>`;
        elements.rootContent.innerHTML = rootHTML;
    }
    
    // 例句
    if (wordData.examples) {
        let exampleHTML = '';
        wordData.examples.forEach(ex => {
            exampleHTML += `
                <div class="example-item">
                    <p class="example-en">${ex.en}</p>
                    <p class="example-cn">${ex.cn}</p>
                </div>
            `;
        });
        elements.exampleContent.innerHTML = exampleHTML;
    }
    
    // 相关词汇
    if (wordData.relatedWords) {
        let relatedHTML = '<div class="related-words">';
        wordData.relatedWords.forEach(word => {
            relatedHTML += `<span class="related-word" data-word="${word}">${word}</span>`;
        });
        relatedHTML += '</div>';
        elements.relatedContent.innerHTML = relatedHTML;
        
        // 绑定相关词汇点击事件
        document.querySelectorAll('.related-word').forEach(btn => {
            btn.addEventListener('click', () => {
                const word = btn.dataset.word;
                elements.searchInput.value = word;
                searchByWord(word);
            });
        });
    }
    
    // 更新收藏状态
    updateFavoriteButton();
}

function displayMeaningResults(words) {
    elements.emptyState.classList.add('hidden');
    elements.wordCard.classList.add('hidden');
    elements.meaningResults.classList.remove('hidden');
    
    let html = '';
    words.forEach(item => {
        html += `
            <div class="word-list-item" data-word="${item.word}">
                <div class="word">${item.word}</div>
                <div class="meaning">${item.meaning}</div>
            </div>
        `;
    });
    
    document.getElementById('wordList').innerHTML = html;
    
    // 绑定点击事件
    document.querySelectorAll('.word-list-item').forEach(item => {
        item.addEventListener('click', () => {
            const word = item.dataset.word;
            elements.searchInput.value = word;
            searchByWord(word);
        });
    });
}

function showNotFound(query) {
    elements.wordCard.classList.add('hidden');
    elements.meaningResults.classList.add('hidden');
    elements.emptyState.classList.remove('hidden');
    
    elements.emptyState.innerHTML = `
        <div class="empty-icon">🔍</div>
        <h3>未找到 "${query}"</h3>
        <p>抱歉，词库中暂无此词汇。请尝试其他词汇或意思。</p>
        <div class="quick-words">
            <span>试试这些：</span>
            <button class="quick-word" data-word="success">success</button>
            <button class="quick-word" data-word="knowledge">knowledge</button>
            <button class="quick-word" data-word="challenge">challenge</button>
        </div>
    `;
    
    // 重新绑定快捷词汇点击事件
    document.querySelectorAll('.quick-word').forEach(btn => {
        btn.addEventListener('click', () => {
            const word = btn.dataset.word;
            elements.searchInput.value = word;
            handleSearch();
        });
    });
}

// ==================== 发音功能 ====================
function speakWord() {
    if (!state.currentWord) return;
    
    const utterance = new SpeechSynthesisUtterance(state.currentWord.word);
    utterance.lang = 'en-US';
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
}

// ==================== 收藏功能 ====================
function toggleFavorite() {
    if (!state.currentWord) return;
    
    const word = state.currentWord.word;
    const index = state.favorites.findIndex(f => f.word === word);
    
    if (index > -1) {
        state.favorites.splice(index, 1);
    } else {
        state.favorites.unshift({
            word: word,
            meaning: state.currentWord.meanings.map(m => m.definition).join('；'),
            timestamp: Date.now()
        });
    }
    
    saveFavorites();
    updateFavoriteButton();
    updateStats();
}

function updateFavoriteButton() {
    const btn = document.getElementById('favoriteBtn');
    if (state.currentWord && state.favorites.find(f => f.word === state.currentWord.word)) {
        btn.classList.add('active');
    } else {
        btn.classList.remove('active');
    }
}

function showFavoritePanel() {
    renderFavoriteList();
    elements.favoritePanel.classList.remove('hidden');
    elements.favoritePanel.classList.add('show');
}

function hideFavoritePanel() {
    elements.favoritePanel.classList.remove('show');
    setTimeout(() => {
        elements.favoritePanel.classList.add('hidden');
    }, 300);
}

function renderFavoriteList() {
    const list = document.getElementById('favoriteList');
    
    if (state.favorites.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: #7F8C8D;">暂无收藏词汇</p>';
        return;
    }
    
    let html = '';
    state.favorites.forEach(item => {
        html += `
            <div class="favorite-item" data-word="${item.word}">
                <div class="word">${item.word}</div>
                <div class="meaning">${item.meaning}</div>
            </div>
        `;
    });
    list.innerHTML = html;
    
    // 绑定点击事件
    document.querySelectorAll('.favorite-item').forEach(item => {
        item.addEventListener('click', () => {
            const word = item.dataset.word;
            elements.searchInput.value = word;
            searchByWord(word);
            hideFavoritePanel();
        });
    });
}

// ==================== 分享功能 ====================
function shareWord() {
    if (!state.currentWord) return;
    
    const word = state.currentWord;
    const text = `📚 ${word.word} ${word.phonetic}\n\n` +
        `📖 释义：${word.meanings.map(m => m.pos + ' ' + m.definition).join('\n')}\n\n` +
        `🎤 谐音记忆：${word.homophone.sound}\n` +
        `💡 记忆技巧：${word.homophone.tip}\n\n` +
        `—— 来自英语单词记忆工具`;
    
    if (navigator.share) {
        navigator.share({
            title: '英语单词记忆',
            text: text
        });
    } else {
        // 复制到剪贴板
        navigator.clipboard.writeText(text).then(() => {
            alert('已复制到剪贴板！');
        });
    }
}

// ==================== 随机单词 ====================
function showRandomWord() {
    const randomIndex = Math.floor(Math.random() * vocabularyDB.words.length);
    const randomWord = vocabularyDB.words[randomIndex];
    state.currentWord = randomWord;
    elements.searchInput.value = randomWord.word;
    displayWordCard(randomWord);
    
    // 更新统计
    state.stats.totalSearches++;
    state.stats.todaySearches++;
    saveStats();
    updateStats();
}

// ==================== 历史记录 ====================
function addToHistory(query, type) {
    state.history.unshift({
        query: query,
        type: type,
        timestamp: Date.now()
    });
    
    // 只保留最近50条记录
    if (state.history.length > 50) {
        state.history = state.history.slice(0, 50);
    }
    
    saveHistory();
}

function showHistory() {
    const list = document.getElementById('historyList');
    
    if (state.history.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: #7F8C8D; padding: 20px;">暂无搜索历史</p>';
    } else {
        let html = '';
        state.history.forEach(item => {
            const time = new Date(item.timestamp).toLocaleString('zh-CN');
            html += `
                <div class="history-item" data-query="${item.query}" data-type="${item.type}">
                    <span class="word">${item.query}</span>
                    <span class="time">${time}</span>
                </div>
            `;
        });
        list.innerHTML = html;
        
        // 绑定点击事件
        document.querySelectorAll('.history-item').forEach(item => {
            item.addEventListener('click', () => {
                const query = item.dataset.query;
                const type = item.dataset.type;
                elements.searchInput.value = query;
                
                // 设置搜索模式
                if (type === 'meaning') {
                    document.querySelector('input[name="searchMode"][value="meaning"]').checked = true;
                } else {
                    document.querySelector('input[name="searchMode"][value="word"]').checked = true;
                }
                
                handleSearch();
                closeAllModals();
            });
        });
    }
    
    elements.historyModal.classList.remove('hidden');
    elements.historyModal.classList.add('show');
}

// ==================== 测验模式 ====================
function startQuiz() {
    // 重置测验状态
    state.quiz.currentQuestion = 0;
    state.quiz.correctAnswers = 0;
    state.quiz.questions = [];
    
    // 随机选择题目
    const shuffled = [...vocabularyDB.words].sort(() => Math.random() - 0.5);
    state.quiz.questions = shuffled.slice(0, state.quiz.totalQuestions);
    
    // 显示模态框
    closeAllModals();
    elements.quizModal.classList.remove('hidden');
    elements.quizModal.classList.add('show');
    
    // 隐藏结果，显示题目
    document.querySelector('.quiz-body').classList.remove('hidden');
    document.querySelector('.quiz-result').classList.add('hidden');
    
    // 显示第一题
    showQuizQuestion();
}

function showQuizQuestion() {
    const question = state.quiz.questions[state.quiz.currentQuestion];
    
    // 更新进度
    document.getElementById('quizProgress').textContent = 
        `${state.quiz.currentQuestion + 1}/${state.quiz.totalQuestions}`;
    document.getElementById('progressFill').style.width = 
        `${((state.quiz.currentQuestion + 1) / state.quiz.totalQuestions) * 100}%`;
    
    // 显示问题（显示中文意思，选择正确单词）
    const meanings = question.meanings.map(m => m.definition).join('；');
    document.getElementById('quizQuestion').textContent = 
        `「${meanings}」对应的单词是？`;
    
    // 生成选项（正确答案 + 3个干扰项）
    const options = [question.word];
    const otherWords = vocabularyDB.words.filter(w => w.word !== question.word);
    const shuffled = otherWords.sort(() => Math.random() - 0.5);
    
    for (let i = 0; i < 3 && i < shuffled.length; i++) {
        options.push(shuffled[i].word);
    }
    
    // 打乱选项顺序
    options.sort(() => Math.random() - 0.5);
    
    // 显示选项
    const optionsContainer = document.getElementById('quizOptions');
    let optionsHTML = '';
    options.forEach(opt => {
        optionsHTML += `<div class="quiz-option" data-answer="${opt}">${opt}</div>`;
    });
    optionsContainer.innerHTML = optionsHTML;
    
    // 隐藏反馈和下一题按钮
    document.getElementById('quizFeedback').classList.add('hidden');
    document.getElementById('nextQuiz').classList.add('hidden');
    
    // 绑定选项点击事件
    document.querySelectorAll('.quiz-option').forEach(opt => {
        opt.addEventListener('click', () => handleQuizAnswer(opt, question.word));
    });
}

function handleQuizAnswer(selectedOption, correctAnswer) {
    const selected = selectedOption.dataset.answer;
    const isCorrect = selected === correctAnswer;
    
    // 禁用所有选项
    document.querySelectorAll('.quiz-option').forEach(opt => {
        opt.style.pointerEvents = 'none';
        if (opt.dataset.answer === correctAnswer) {
            opt.classList.add('correct');
        } else if (opt === selectedOption) {
            opt.classList.add('wrong');
        }
    });
    
    // 显示反馈
    const feedback = document.getElementById('quizFeedback');
    feedback.classList.remove('hidden', 'correct', 'wrong');
    
    if (isCorrect) {
        state.quiz.correctAnswers++;
        feedback.classList.add('correct');
        feedback.textContent = '🎉 回答正确！';
    } else {
        feedback.classList.add('wrong');
        feedback.textContent = `❌ 回答错误！正确答案是：${correctAnswer}`;
    }
    
    // 显示下一题按钮或结果
    if (state.quiz.currentQuestion < state.quiz.totalQuestions - 1) {
        document.getElementById('nextQuiz').classList.remove('hidden');
        document.getElementById('nextQuiz').textContent = '下一题';
    } else {
        document.getElementById('nextQuiz').classList.remove('hidden');
        document.getElementById('nextQuiz').textContent = '查看结果';
    }
}

function nextQuizQuestion() {
    state.quiz.currentQuestion++;
    
    if (state.quiz.currentQuestion >= state.quiz.totalQuestions) {
        showQuizResult();
    } else {
        showQuizQuestion();
    }
}

function showQuizResult() {
    document.querySelector('.quiz-body').classList.add('hidden');
    document.querySelector('.quiz-result').classList.remove('hidden');
    
    const rate = Math.round((state.quiz.correctAnswers / state.quiz.totalQuestions) * 100);
    document.getElementById('correctRate').textContent = `${rate}% (${state.quiz.correctAnswers}/${state.quiz.totalQuestions})`;
}

// ==================== 工具函数 ====================
function closeAllModals() {
    elements.quizModal.classList.remove('show');
    elements.historyModal.classList.remove('show');
    
    setTimeout(() => {
        elements.quizModal.classList.add('hidden');
        elements.historyModal.classList.add('hidden');
    }, 300);
}

function updateStats() {
    document.getElementById('totalVocab').textContent = vocabularyDB.words.length;
    elements.totalSearches.textContent = state.stats.totalSearches;
    elements.totalFavorites.textContent = state.favorites.length;
    elements.todaySearches.textContent = state.stats.todaySearches;
}

function saveFavorites() {
    localStorage.setItem('favorites', JSON.stringify(state.favorites));
}

function saveHistory() {
    localStorage.setItem('history', JSON.stringify(state.history));
}

function saveStats() {
    localStorage.setItem('stats', JSON.stringify(state.stats));
}

// ==================== 启动应用 ====================
document.addEventListener('DOMContentLoaded', init);