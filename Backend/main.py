from fastapi import FastAPI

app = FastAPI(
    title="Techmania 5.0",
    description="Backend for the Event Website"
)

@app.get("/")
async def health():
    return {
        "message": "Backend Working"
    }