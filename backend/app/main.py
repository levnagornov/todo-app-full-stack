from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel


class Todo:
    def __init__(self, id: int, text: str, is_completed: bool):
        self.id: int = id
        self.text: str = text
        self.is_completed: bool = is_completed


class TodoUpdateRequest(BaseModel):
    text: str
    is_completed: bool


class TodoCreateRequest(BaseModel):
    text: str


app = FastAPI()
todos: list[Todo] = []


@app.get("/todos", status_code=status.HTTP_200_OK)
async def get_todos():
    return {"todos": todos}


@app.post("/todos", status_code=status.HTTP_201_CREATED)
async def create_todos(todo: TodoCreateRequest):
    new_todo = Todo(-1, todo.text, False)
    assign_todo_id(new_todo)
    todos.append(new_todo)


@app.put("/todos/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
async def update_todo(todo_id: int, todo: TodoUpdateRequest):
    is_todo_changed = False

    for i in range(len(todos)):
        if todos[i].id == todo_id:
            todos[i] = Todo(todo_id, **todo.model_dump())
            is_todo_changed = True
            break

    if not is_todo_changed:
        raise HTTPException(status_code=404, detail="Item not found.")


@app.delete("/todos/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
async def remove_todo(todo_id: int):
    is_todo_changed = False

    for i in range(len(todos)):
        if todos[i].id == todo_id:
            todos.pop(i)
            is_todo_changed = True
            break

    if not is_todo_changed:
        raise HTTPException(status_code=404, detail="Item not found.")


def assign_todo_id(todo: Todo) -> Todo:
    todo.id = 1 if len(todos) == 0 else todos[-1].id + 1
    return todo
