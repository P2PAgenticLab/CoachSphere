# Load test

A short Locust script hits the health check, the capstone list, and the cached catalog. It does not sign in and it does not write.

```bash
pip install locust
locust -f locustfile.py --headless -u 10 -r 2 -t 30s --host http://127.0.0.1:8080
```

Start the API first (`uvicorn` on port 8080) and, for `/api/catalog`, the Next server on the host you pass. Point `--host` at whichever process you are measuring. Ten users for thirty seconds is enough to see whether pagination and the catalog cache stay responsive on a laptop.
