# A project walkthrough

Start from the raw orders table. Say who loads it, which role owns it, and how late it may be. Declare it as a source. Freshness is the promise the loader makes. A model that assumes the load finished at midnight will be wrong on the day the file is late. The source declaration is where that promise is written down.

Staging selects from the source. It renames the source columns once, casts the amounts, and keeps the order id. It does not compute revenue. A reviewer looks for a select from the raw database that escaped into a mart. That is a request for changes. The staging model is the only file allowed to know the load's column names.

The orders mart refs staging. Its grain is one row per order. The status you show is the current status unless the ticket asked for history. If the ticket asked for history, a snapshot or an event table is a different model, and this mart should not pretend. The unique test is on the order id. A not-null test is on the amount. The description's first sentence is the grain.

The pull request lists the models that changed, the tests that guard them, and the warehouse the CI job will use. CI builds the changed models and runs their tests before anyone merges. A green check on a full-refresh of production from a laptop is not CI. The job uses a dev schema and a dev warehouse. Production is a later, deliberate run of the same project.

The review questions are short. What is the grain? What did you refuse to select from? Which test fails if the join fans out? Where is the secret? If those four have answers in the diff, the project is reviewable. If they do not, the SQL may still run and still be wrong.

### Try this

List the four review questions you would write on a pull request that adds an orders mart, and the schema that mart is allowed to select from.
