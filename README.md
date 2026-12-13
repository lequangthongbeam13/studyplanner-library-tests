# StudyPlanner library tests

[![Tests](https://github.com/lequangthongbeam13/studyplanner-library-tests/actions/workflows/test.yml/badge.svg)](https://github.com/lequangthongbeam13/studyplanner-library-tests/actions/workflows/test.yml)
[![Coverage Status](https://coveralls.io/repos/github/lequangthongbeam13/studyplanner-library-tests/badge.svg?branch=main)](https://coveralls.io/github/lequangthongbeam13/studyplanner-library-tests?branch=main)

Unit tests for 10 functions of the JavaScript utility library
[petri-rantanen/AT00CK37-3004](https://github.com/petri-rantanen/AT00CK37-3004),
made for Exercise VIII (Deployment) of the Software Testing course at LAB University of Applied Sciences.

The functions were chosen with the MoSCoW method for an imagined app, **StudyPlanner**
(deadlines, review reminders after 2, 7 and 30 days, and a weekly view).

## Contents

- `src/` – copy of the library source code (Apache License 2.0, see `LICENSE`, © Petri Rantanen)
- `test/` – Mocha + Chai unit tests
- `.github/workflows/test.yml` – GitHub Actions workflow: runs the tests on every push to `main` and sends coverage to Coveralls

## Tested functions

`addDays`, `differenceInDays`, `isBefore`, `isSameDay`, `formatDate`, `getWeekday`,
`removeExtraSpaces`, `isEmptyString`, `sortStrings`, `groupBy`

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm test           # run the tests
npm run coverage   # run the tests with a coverage report (c8)
```

Bugs found during testing are listed in the [Issues](https://github.com/lequangthongbeam13/studyplanner-library-tests/issues) tab.
