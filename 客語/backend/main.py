from __future__ import annotations

import os
from pathlib import Path
from typing import Generator

from fastapi import Depends, FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from sqlalchemy import Integer, String, create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, sessionmaker

ROOT = Path(__file__).resolve().parents[1]
DATABASE_URL = os.getenv("DATABASE_URL", f"sqlite:///{ROOT / 'hakkaflow.db'}")
if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql+psycopg://", 1)
elif DATABASE_URL.startswith("postgresql://"):
    DATABASE_URL = DATABASE_URL.replace("postgresql://", "postgresql+psycopg://", 1)
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {})
SessionLocal = sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


class CardProgress(Base):
    __tablename__ = "card_progress"
    card_id: Mapped[int] = mapped_column(Integer, primary_key=True)
    reviews: Mapped[int] = mapped_column(Integer, default=0)
    mastery: Mapped[int] = mapped_column(Integer, default=0)
    last_rating: Mapped[str] = mapped_column(String(24), default="new")


Base.metadata.create_all(engine)

app = FastAPI(title="HakkaFlow API", version="1.0.0")

CARDS = [
    {"id": 1, "category": "職場商務", "zh": "專案進度", "hak": "專案進度", "sixian": "zongˊ ienˇ gin cu", "hailu": "zhungˇ rhienˇ gin ci", "example": "這隻專案進度當順。", "translation": "這個專案進度很順利。"},
    {"id": 2, "category": "職場商務", "zh": "開會討論", "hak": "開會討論", "sixian": "koi fiˊ toˋ lun", "hailu": "koi fuiˇ toˊ lun", "example": "下晝兩點來開會討論。", "translation": "下午兩點來開會討論。"},
    {"id": 3, "category": "職場商務", "zh": "合作夥伴", "hak": "合作夥伴", "sixian": "foˋ hogˋ foˋ ban", "hailu": "foˇ hog foˇ ban", "example": "𠊎兜同合作夥伴聯絡。", "translation": "我們和合作夥伴聯絡。"},
    {"id": 4, "category": "職場商務", "zh": "報告成果", "hak": "報告成果", "sixian": "bo goˋ sungˇ go", "hailu": "bo goˇ sungˇ go", "example": "𠊎來報告這禮拜个成果。", "translation": "我來報告這週的成果。"},
    {"id": 5, "category": "職場商務", "zh": "提案", "hak": "提案", "sixian": "tiˇ on", "hailu": "ti on", "example": "這隻提案有幾下合用。", "translation": "這個提案很實用。"},
    {"id": 6, "category": "職場商務", "zh": "截止日期", "hak": "到期日", "sixian": "doˋ kiˇ ngid", "hailu": "doˇ ki ngid", "example": "到期日係禮拜五。", "translation": "截止日期是星期五。"},
    {"id": 7, "category": "科技新知", "zh": "人工智慧", "hak": "人工智慧", "sixian": "nginˇ gungˊ zii fi", "hailu": "ngin gungˋ zhi fui", "example": "人工智慧做得分人較方便。", "translation": "人工智慧能讓生活更方便。"},
    {"id": 8, "category": "科技新知", "zh": "遠端視訊", "hak": "遠距視訊", "sixian": "ienˋ kiˊ sii sin", "hailu": "rhenˊ kiˋ shi sin", "example": "𠊎兜用遠距視訊開會。", "translation": "我們用遠端視訊開會。"},
    {"id": 9, "category": "科技新知", "zh": "雲端資料", "hak": "雲端資料", "sixian": "iunˇ tonˊ zi liau", "hailu": "rhun tonˋ zii liau", "example": "檔案放在雲端資料庫。", "translation": "檔案放在雲端資料庫。"},
    {"id": 10, "category": "科技新知", "zh": "網路安全", "hak": "網路安全", "sixian": "miongˋ luˊ on con", "hailu": "miongˊ lu on con", "example": "網路安全愛細義。", "translation": "網路安全要小心。"},
    {"id": 11, "category": "科技新知", "zh": "數位工具", "hak": "數位工具", "sixian": "suˋ viˊ gungˊ ki", "hailu": "suˇ vuiˋ gungˋ ki", "example": "這兜數位工具當好用。", "translation": "這些數位工具很好用。"},
    {"id": 12, "category": "科技新知", "zh": "資料備份", "hak": "資料備份", "sixian": "zi liau piˋ fun", "hailu": "zi liau pi fun", "example": "重要資料愛記得備份。", "translation": "重要資料要記得備份。"},
    {"id": 13, "category": "中級認證必考", "zh": "通貨膨脹", "hak": "物價起價", "sixian": "vudˋ gaˋ hiˋ ga", "hailu": "vud gaˇ hiˊ ga", "example": "這駁仔物價起價。", "translation": "最近物價上漲。"},
    {"id": 14, "category": "中級認證必考", "zh": "高鐵通勤", "hak": "坐高鐵上班", "sixian": "co goˊ tied songˊ ban", "hailu": "co goˋ tied shong ban", "example": "𠊎逐日坐高鐵上班。", "translation": "我每天搭高鐵上班。"},
    {"id": 15, "category": "中級認證必考", "zh": "環境保護", "hak": "環境保護", "sixian": "fanˇ ginˋ boˋ fu", "hailu": "fan ginˇ bo fu", "example": "大家共下來保護環境。", "translation": "大家一起來保護環境。"},
    {"id": 16, "category": "中級認證必考", "zh": "健康檢查", "hak": "健康檢查", "sixian": "kien kongˊ gien ca", "hailu": "kien kong gien ca", "example": "公司每年有健康檢查。", "translation": "公司每年有健康檢查。"},
    {"id": 17, "category": "中級認證必考", "zh": "交通方便", "hak": "交通方便", "sixian": "giauˊ tungˊ fungˋ pien", "hailu": "giau tung fung pien", "example": "這位交通當方便。", "translation": "這裡交通很方便。"},
    {"id": 18, "category": "中級認證必考", "zh": "節約能源", "hak": "節省能源", "sixian": "ziedˋ siangˋ ngienˇ rhien", "hailu": "zied siangˊ ngien rhien", "example": "隨手關電係節省能源。", "translation": "隨手關燈就是節約能源。"},
]

SCENARIOS = {
    "office": {"label": "辦公室專案進度匯報", "reply": "𠊎這禮拜完成兩項工作，下禮拜會繼續測試。", "hint": ["專案進度", "完成", "下禮拜", "繼續"]},
    "family": {"label": "跟南部長輩解釋遠端工作", "reply": "𠊎在屋下用電腦做事，逐日會同公司開視訊會議。", "hint": ["屋下", "用電腦", "做事", "視訊會議"]},
    "cafe": {"label": "咖啡廳點餐與商務社交", "reply": "𠊎想愛一杯咖啡，還有一份蛋糕。", "hint": ["咖啡", "一杯", "還有", "多謝"]},
}


class RatingInput(BaseModel):
    rating: str = Field(pattern="^(forgot|hard|known)$")


class ChatInput(BaseModel):
    scenario: str
    message: str = Field(min_length=1, max_length=1000)
    accent: str = "sixian"


def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/api/health")
def health() -> dict:
    return {"ok": True, "service": "HakkaFlow"}


@app.get("/api/cards")
def get_cards(category: str | None = None) -> list[dict]:
    return [card for card in CARDS if not category or card["category"] == category]


@app.get("/api/progress")
def get_progress(db: Session = Depends(get_db)) -> dict:
    rows = db.scalars(select(CardProgress)).all()
    return {str(row.card_id): {"reviews": row.reviews, "mastery": row.mastery, "rating": row.last_rating} for row in rows}


@app.post("/api/progress/{card_id}")
def update_progress(card_id: int, payload: RatingInput, db: Session = Depends(get_db)) -> dict:
    if not any(card["id"] == card_id for card in CARDS):
        raise HTTPException(status_code=404, detail="找不到這張卡片")
    row = db.get(CardProgress, card_id)
    if row is None:
        row = CardProgress(card_id=card_id, reviews=0, mastery=0, last_rating="new")
    row.reviews += 1
    row.last_rating = payload.rating
    row.mastery = 0 if payload.rating == "forgot" else min(5, row.mastery + (2 if payload.rating == "known" else 1))
    db.add(row)
    db.commit()
    return {"card_id": card_id, "reviews": row.reviews, "mastery": row.mastery, "rating": row.last_rating}


@app.post("/api/chat")
def chat(payload: ChatInput) -> dict:
    scenario = SCENARIOS.get(payload.scenario)
    if not scenario:
        raise HTTPException(status_code=404, detail="找不到這個情境")
    reply = scenario["reply"]
    return {
        "scenario": scenario["label"],
        "user_message": payload.message,
        "reply": reply,
        "reply_translation": "很好！你可以再補充一個細節，讓對話更自然。",
        "hint": scenario["hint"],
        "feedback": {"title": "敢開口就是好開始", "pronunciation": "試著把每個詞尾的聲調唸清楚，語速放慢一點。", "alternative": "可以用「當順」表示很順利，也可以說「𠊎來講分你知」。"},
    }


DIST = ROOT / "frontend" / "dist"
ASSETS = DIST / "assets"
if ASSETS.exists():
    app.mount("/assets", StaticFiles(directory=ASSETS), name="assets")


@app.get("/{full_path:path}")
def serve_frontend(full_path: str):
    candidate = (DIST / full_path).resolve()
    if full_path and candidate.is_relative_to(DIST.resolve()) and candidate.is_file():
        return FileResponse(candidate)
    index = DIST / "index.html"
    if index.is_file():
        return FileResponse(index)
    return {"message": "HakkaFlow API is running. Build the frontend with npm run build --prefix frontend."}
