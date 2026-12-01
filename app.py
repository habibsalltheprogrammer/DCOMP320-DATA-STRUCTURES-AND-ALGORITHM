
from pathlib import Path

from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from pydantic import BaseModel, Field


# ==========================================
# APPLICATION CONFIGURATION
# ==========================================

BASE_DIR = Path(__file__).resolve().parent

app = FastAPI(
    title="DSA – Data Stack and Algorithm",
    description="Interactive learning and algorithm visualization platform",
    version="0.8.0",
)

app.mount(
    "/static",
    StaticFiles(directory=BASE_DIR / "static"),
    name="static"
)

templates = Jinja2Templates(directory=BASE_DIR / "templates")


# ==========================================
# DASHBOARD
# ==========================================

@app.get("/", response_class=HTMLResponse)
async def dashboard(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={
            "request": request,
            "page_title": "Dashboard"
        }
    )


# ==========================================
# TOWER OF HANOI PAGE
# ==========================================

@app.get("/tower-of-hanoi", response_class=HTMLResponse)
async def tower_of_hanoi_page(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="tower_of_hanoi.html",
        context={
            "request": request,
            "page_title": "Tower of Hanoi"
        }
    )


# ==========================================
# TOWER OF HANOI API
# ==========================================

class HanoiRequest(BaseModel):
    disks: int = Field(ge=1, le=8)


@app.post("/api/hanoi")
async def generate_hanoi_moves(data: HanoiRequest):

    moves = []

    def solve_hanoi(number_of_disks, source, auxiliary, destination):

        if number_of_disks == 1:
            moves.append({
                "disk": 1,
                "from": source,
                "to": destination
            })

        else:
            solve_hanoi(
                number_of_disks - 1,
                source,
                destination,
                auxiliary
            )

            moves.append({
                "disk": number_of_disks,
                "from": source,
                "to": destination
            })

            solve_hanoi(
                number_of_disks - 1,
                auxiliary,
                source,
                destination
            )

    solve_hanoi(data.disks, "A", "B", "C")

    return {
        "disks": data.disks,
        "total_moves": len(moves),
        "moves": moves
    }


# ==========================================
# BINARY TREE PAGE
# ==========================================

@app.get("/binary-tree", response_class=HTMLResponse)
async def binary_tree_page(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="binary_tree.html",
        context={
            "request": request,
            "page_title": "Binary Tree Traversals"
        }
    )


# ==========================================
# HUFFMAN CODING PAGE
# ==========================================

@app.get("/huffman-coding", response_class=HTMLResponse)
async def huffman_coding_page(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="huffman_coding.html",
        context={
            "request": request,
            "page_title": "Huffman Coding"
        }
    )


# ==========================================
# DIJKSTRA'S ALGORITHM PAGE
# ==========================================

@app.get("/dijkstra", response_class=HTMLResponse)
async def dijkstra_page(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="dijkstra_algorithm.html",
        context={
            "request": request,
            "page_title": "Dijkstra's Algorithm"
        }
    )


# ==========================================
# ADJACENCY MATRICES PAGE
# ==========================================

@app.get("/adjacency-matrices", response_class=HTMLResponse)
async def adjacency_matrices_page(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="adjacency_matrices.html",
        context={
            "request": request,
            "page_title": "Adjacency Matrices"
        }
    )


# ==========================================
# PRIM'S ALGORITHM PAGE
# ==========================================

@app.get("/prim", response_class=HTMLResponse)
async def prim_algorithm_page(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="prim_algorithm.html",
        context={
            "request": request,
            "page_title": "Prim's Algorithm"
        }
    )


# ==========================================
# STACK DATA STRUCTURE PAGE
# ==========================================

@app.get("/stack", response_class=HTMLResponse)
async def stack_page(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="stack.html",
        context={
            "request": request,
            "page_title": "Stack Data Structure"
        }
    )


# ==========================================
# DOCUMENTATION PAGE
# ==========================================

@app.get("/documentation", response_class=HTMLResponse)
async def documentation_page(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="documentation.html",
        context={
            "request": request,
            "page_title": "Documentation"
        }
    )


# ==========================================
# ABOUT PAGE
# ==========================================

@app.get("/about", response_class=HTMLResponse)
async def about_page(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="about.html",
        context={
            "request": request,
            "page_title": "About DSA"
        }
    )


# ==========================================
# SETTINGS PAGE
# ==========================================

@app.get("/settings", response_class=HTMLResponse)
async def settings_page(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="settings.html",
        context={
            "request": request,
            "page_title": "Application Settings"
        }
    )


# ==========================================
# APPLICATION HEALTH CHECK
# ==========================================

@app.get("/api/health")
async def health():
    return {
        "status": "ok",
        "application": "DSA – Data Stack and Algorithm",
        "version": "0.8.0"
    }
