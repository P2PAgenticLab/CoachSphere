# Dependency updates

Dependabot opens pull requests every week for npm, pip, and GitHub Actions.

It ignores semver-major updates. A major is a deliberate upgrade: read the release notes, run the full CI suite, and land it in its own pull request.

Minor and patch updates are grouped. Each ecosystem (npm, pip, and GitHub Actions) opens one weekly pull request instead of one pull request per package. That grouped pull request can merge when every check is green.

Adding the ignore rule made Dependabot close the major pull requests that were already open. Reopen one from GitHub when its diff should stay visible. The ignore rule stops new major pull requests.
