# Capstone — The Copilot Prompts I Actually Used

The golden rule of the whole course still holds:
> **AI output is a suspect until your test run proves it innocent.** Run it, read it, correct it.

Every prompt below follows the course formula: **ROLE + CONTEXT + TASK + CONSTRAINTS + OUTPUT FORMAT.**

## 1. Generate a Page Object
```
You are a senior test automation engineer. Here is the HTML of the SauceDemo login page
[paste]. Write a TypeScript Playwright Page Object class LoginPage with resilient locators
(role/placeholder/id, never positional XPath). Expose goto() and login(user, pass). Do NOT
put any expect() inside the page object. Explain each locator choice in a comment.
```

## 2. Turn a test into a data-driven one
```
Here is a login test [paste]. Refactor it to be data-driven: read rows from
test-data/logins.json, and create ONE named test per row. Each row has user, password,
outcome ("success"/"error") and the text the error should contain. One reported test per row.
```

## 3. Make a locator resilient (AI as a risk analyst)
```
Here is a button's HTML and its container [paste]. Give me (1) the most resilient Playwright
locator, (2) two ranked fallbacks, and (3) for EACH, exactly what UI change would break it.
```

## 4. Heal a broken test (the repair prompt pattern)
```
This test failed. Here is (1) the error, (2) what the test was trying to do, and (3) the
current DOM at the point of failure. Classify the failure, propose the fix, and give your
confidence. If the feature genuinely changed, say so — I will decide whether to heal or rewrite.
```

## 5. Explain / diagnose a CI run
```
Explain this GitHub Actions workflow line by line, as if I'm new to CI. Then, given this
failing log [paste], tell me the FIRST thing that went wrong (not the last line), the one-line
fix, and where I'd download the report.
```

## 6. Choose the smoke subset
```
Here are my tests [list]. Which 3–5 are the best @smoke tests — fast, high-value, unlikely to
flake — to gate every merge? Explain why each earns its place and which to leave out.
```

> Be ready to name, in your demo, **one AI output you REJECTED and why** — that judgement is
> what the capstone is really testing.
