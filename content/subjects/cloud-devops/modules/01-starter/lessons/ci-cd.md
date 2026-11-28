# CI and CD

Continuous integration runs the checks on a pull request before the change reaches the branch people deploy. The job should use the same test command a developer can run. A red check blocks the merge. A green check is the tests you wrote, not a promise that production is safe.

Do not print secrets in the log. A token echoed to debug a failed step is now in the job history. Store the secret in the runner's secret store and pass it as an environment variable. Mask it. A cache of dependencies is for speed. It is not a place to hide a key, and it is not a substitute for a lockfile.

Split the pipeline. CI builds and tests on the pull request. Continuous delivery promotes a build that already passed. Production is not the first place the tests run. A deploy job on every commit to main is a choice. It still should refuse to deploy the build that failed CI.

Required checks are part of the contract. Skipping them for a hurry is how a broken migration reaches the database. Name an owner for the workflow. A pipeline nobody can repair becomes a ritual people click through.

Keep a way back. A deploy that cannot be rolled back is not finished. Tag the artifact CI built and deploy that tag. Do not rebuild from a moving branch at deploy time and hope it matches what CI tested. The artifact and the checks should be the same bits.

### Try this

Name the check that must be green before a merge, and the secret that must not appear in the job log.
