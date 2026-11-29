"""Small load check. See docs/load-test.md."""

from locust import HttpUser, between, task


class CatalogReader(HttpUser):
    wait_time = between(0.2, 1.0)

    @task(3)
    def health(self) -> None:
        self.client.get("/healthz")

    @task(2)
    def capstones(self) -> None:
        self.client.get("/v1/capstones")

    @task(1)
    def catalog(self) -> None:
        self.client.get("/api/catalog")
