# spec-drift example

A tiny shop whose business rules live in [`docs/rules.md`](docs/rules.md) and are referenced from the code (`// BR-02`).

[spec-drift](https://github.com/SaintsLuis/spec-drift) runs on every pull request. See the open pull request for the comment it leaves when a PR changes the spec without the code, changes the code without the spec, or references a rule nobody wrote.
