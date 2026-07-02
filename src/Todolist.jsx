import { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import Button from "@mui/material/Button";
import SaveIcon from "@mui/icons-material/Save";
import "./App.css";

function Todolist() {
  const [todo, setTodo] = useState({
    description: "",
    date: "",
    status: ""
  });

  const [todos, setTodos] = useState([]);

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const columns = [
    { field: "description", headerName: "Description", width: 200 },
    { field: "date", headerName: "Date", width: 150 },
    { field: "status", headerName: "Status", width: 150 },
    {
      field: "delete",
      headerName: "Delete",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <Tooltip title="Delete todo">
          <IconButton
            color="error"
            onClick={() => deleteTodo(params.row.id)}
          >
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      )
    }
  ];

  const inputChanged = (event) => {
    setTodo({ ...todo, [event.target.name]: event.target.value });
  };

  const addTodo = () => {
    const newTodo = { ...todo, id: new Date().getTime() }; // UNIQUE ID
    setTodos([...todos, newTodo]);
    setTodo({ description: "", date: "", status: "" });
  };

  return (
    <>
      <h2>Todolist</h2>

      <input
        placeholder="Description"
        name="description"
        value={todo.description}
        onChange={inputChanged}
      />
      <input
        placeholder="Date"
        name="date"
        value={todo.date}
        onChange={inputChanged}
      />
      <input
        placeholder="Status"
        name="status"
        value={todo.status}
        onChange={inputChanged}
      />

      <Button
        variant="contained"
        color="primary"
        startIcon={<SaveIcon />}
        onClick={addTodo}
      >
        Add
      </Button>

      <div style={{ height: 500, width: 700, marginTop: 20 }}>
        <DataGrid
          rows={todos}
          columns={columns}
          getRowId={(row) => row.id}
        />
      </div>
    </>
  );
}

export default Todolist;
