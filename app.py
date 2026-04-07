# -*- coding: utf-8 -*-
"""
KIIP Study App - Flask Application
사전평가 (Pre-assessment) study helper for the Korean Immigration & Integration Program.
"""

from flask import Flask, render_template, jsonify
import json

from data.hangul import (
    BASIC_CONSONANTS, DOUBLE_CONSONANTS,
    BASIC_VOWELS, COMPOUND_VOWELS,
    BATCHIM, SYLLABLE_BLOCKS,
)
from data.vocabulary import VOCABULARY
from data.grammar import GRAMMAR_PATTERNS
from data.culture import CULTURE_TOPICS
from data.practice_tests import PRACTICE_TESTS

app = Flask(__name__)


# ── Page Routes ──────────────────────────────────────────────────────────────

@app.route("/")
def index():
    """Dashboard / home page."""
    return render_template(
        "index.html",
        vocabulary=VOCABULARY,
        grammar_patterns=GRAMMAR_PATTERNS,
        culture_topics=CULTURE_TOPICS,
        practice_tests=PRACTICE_TESTS,
    )


@app.route("/about")
def about():
    """About KIIP page."""
    return render_template("about_kiip.html")


@app.route("/hangul")
def hangul():
    """Hangul study page."""
    return render_template(
        "hangul.html",
        basic_consonants=BASIC_CONSONANTS,
        double_consonants=DOUBLE_CONSONANTS,
        basic_vowels=BASIC_VOWELS,
        compound_vowels=COMPOUND_VOWELS,
        batchim=BATCHIM,
        syllable_blocks=SYLLABLE_BLOCKS,
    )


@app.route("/vocabulary")
def vocabulary():
    """Vocabulary study page."""
    return render_template(
        "vocabulary.html",
        vocabulary=VOCABULARY,
        vocabulary_json=json.dumps(VOCABULARY, ensure_ascii=False),
    )


@app.route("/grammar")
def grammar():
    """Grammar patterns page."""
    return render_template(
        "grammar.html",
        grammar_patterns=GRAMMAR_PATTERNS,
        grammar_json=json.dumps(GRAMMAR_PATTERNS, ensure_ascii=False),
    )


@app.route("/culture")
def culture():
    """Culture & society topics page."""
    return render_template(
        "culture.html",
        culture_topics=CULTURE_TOPICS,
        culture_json=json.dumps(CULTURE_TOPICS, ensure_ascii=False),
    )


@app.route("/practice")
@app.route("/practice/<int:test_id>")
def practice(test_id=None):
    """Practice test page."""
    test_data = None
    if test_id is not None:
        for t in PRACTICE_TESTS:
            if t["id"] == test_id:
                test_data = t
                break
    return render_template(
        "practice.html",
        practice_tests=PRACTICE_TESTS,
        test_data=test_data,
        test_id=test_id,
        test_json=json.dumps(test_data, ensure_ascii=False) if test_data else "null",
    )


@app.route("/schedule")
def schedule():
    """Study schedule page."""
    return render_template("schedule.html")


@app.route("/resources")
def resources():
    """Resources page."""
    return render_template("resources.html")


# ── API Routes ───────────────────────────────────────────────────────────────

@app.route("/api/hangul")
def api_hangul():
    """Return all hangul data as JSON."""
    return jsonify({
        "basic_consonants": BASIC_CONSONANTS,
        "double_consonants": DOUBLE_CONSONANTS,
        "basic_vowels": BASIC_VOWELS,
        "compound_vowels": COMPOUND_VOWELS,
        "batchim": BATCHIM,
        "syllable_blocks": SYLLABLE_BLOCKS,
    })


@app.route("/api/vocabulary")
def api_vocabulary():
    """Return all vocabulary data as JSON."""
    return jsonify(VOCABULARY)


@app.route("/api/grammar")
def api_grammar():
    """Return all grammar patterns as JSON."""
    return jsonify(GRAMMAR_PATTERNS)


@app.route("/api/culture")
def api_culture():
    """Return all culture topics as JSON."""
    return jsonify(CULTURE_TOPICS)


@app.route("/api/practice/<int:test_id>")
def api_practice(test_id):
    """Return a specific practice test as JSON."""
    for t in PRACTICE_TESTS:
        if t["id"] == test_id:
            return jsonify(t)
    return jsonify({"error": "Test not found"}), 404


# ── Entry Point ──────────────────────────────────────────────────────────────

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
