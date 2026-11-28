# Cloud Run basics

Cloud Run runs a container when a request arrives and can scale the number of instances with traffic. A revision is one deployed configuration: an image, environment, and limits. Traffic can move between revisions. That is how you roll forward or back without editing the running disk.

The instance disk is temporary. Do not store orders, sessions, or uploads on it and expect them after a scale-down. Put durable state in a database or an object store. A second instance will not see a file the first instance wrote locally.

Configuration comes from the environment and from a secret manager. The image stays the same across dev and prod. The environment changes. Do not bake the project id, the database password, or a customer key into the image. A secret mounted at runtime is not the same as a secret committed beside the Dockerfile.

Concurrency is how many requests one instance handles at once. A CPU-heavy or non-thread-safe process may need concurrency of one. A small web service can share an instance. Minimum instances keep a process warm and also keep a bill. Set them on purpose. Maximum instances are a safety cap, not a guess you leave unlimited on a first deploy.

Ingress says who can call the service. A public service is public. A service that should only be reached by another service in the project should not invite the internet. The Cloud SQL connection is a configuration on the service, a socket path, not a password in the image. Run the database migration as a job before you send traffic to the new revision.

The container must listen on the port Cloud Run sets, and it should answer a health check without doing heavy work. A process that only works on a laptop port will not receive traffic. Log to stdout. The platform collects that log. A log file on the local disk disappears with the instance.

### Try this

Name where the durable data lives, and one setting that should differ between dev and prod without a new image.
