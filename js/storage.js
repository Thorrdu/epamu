// Persistance locale (historique et suivi par question), versionnée.
(function (root, factory) {
    const storage = factory();
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = storage;
    } else {
        root.EpamuStorage = storage;
    }
})(typeof self !== 'undefined' ? self : this, function () {
    'use strict';

    const KEYS = Object.freeze({
        history: 'epamu.v2.history',
        stats: 'epamu.v2.questionStats',
        theme: 'epamu.v2.theme'
    });
    const HISTORY_LIMIT = 30;

    function createStore(backend) {
        function read(key, fallback) {
            try {
                const raw = backend.getItem(key);
                return raw === null ? fallback : JSON.parse(raw);
            } catch (error) {
                console.warn(`[EPAMU] Lecture impossible de ${key}, valeur par défaut utilisée.`, error);
                return fallback;
            }
        }

        function write(key, value) {
            try {
                backend.setItem(key, JSON.stringify(value));
                return true;
            } catch (error) {
                console.warn(`[EPAMU] Écriture impossible de ${key}.`, error);
                return false;
            }
        }

        function isValidEntry(entry) {
            return entry !== null && typeof entry === 'object' &&
                Number.isFinite(entry.score) && Number.isFinite(entry.max) &&
                Number.isFinite(entry.durationMs) && !Number.isNaN(Date.parse(entry.date));
        }

        function getHistory() {
            const history = read(KEYS.history, []);
            return Array.isArray(history) ? history.filter(isValidEntry) : [];
        }

        function addHistoryEntry(entry) {
            const next = [entry, ...getHistory()].slice(0, HISTORY_LIMIT);
            write(KEYS.history, next);
            return next;
        }

        function getQuestionStats() {
            const stats = read(KEYS.stats, {});
            return stats && typeof stats === 'object' && !Array.isArray(stats) ? stats : {};
        }

        // outcomes : [{ id, outcome }] où outcome ∈ correct | wrong | dontKnow | unanswered
        function recordOutcomes(outcomes) {
            const current = getQuestionStats();
            const next = outcomes
                .filter(({ outcome }) => outcome !== 'unanswered')
                .reduce((acc, { id, outcome }) => {
                    const stored = acc[id];
                    const previous = stored && Number.isFinite(stored.seen) ? stored : { seen: 0, correct: 0 };
                    const isCorrect = outcome === 'correct';
                    return {
                        ...acc,
                        [id]: {
                            seen: previous.seen + 1,
                            correct: previous.correct + (isCorrect ? 1 : 0),
                            lastCorrect: isCorrect
                        }
                    };
                }, current);
            write(KEYS.stats, next);
            return next;
        }

        function getMistakeIds() {
            const stats = getQuestionStats();
            return Object.keys(stats)
                .filter((id) => stats[id] && stats[id].lastCorrect === false)
                .map(Number);
        }

        function clearAll() {
            write(KEYS.history, []);
            write(KEYS.stats, {});
        }

        function getTheme() {
            return read(KEYS.theme, null);
        }

        function setTheme(theme) {
            return write(KEYS.theme, theme);
        }

        return Object.freeze({
            getHistory,
            addHistoryEntry,
            getQuestionStats,
            recordOutcomes,
            getMistakeIds,
            clearAll,
            getTheme,
            setTheme
        });
    }

    function memoryBackend() {
        const data = new Map();
        return {
            getItem: (key) => (data.has(key) ? data.get(key) : null),
            setItem: (key, value) => data.set(key, String(value))
        };
    }

    function defaultBackend() {
        try {
            const probe = '__epamu_probe__';
            window.localStorage.setItem(probe, probe);
            window.localStorage.removeItem(probe);
            return window.localStorage;
        } catch (error) {
            console.warn('[EPAMU] localStorage indisponible : la progression ne sera pas conservée.', error);
            return memoryBackend();
        }
    }

    return Object.freeze({ KEYS, HISTORY_LIMIT, createStore, memoryBackend, defaultBackend });
});
