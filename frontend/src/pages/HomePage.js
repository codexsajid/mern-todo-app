import { useEffect, useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';

import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";


const HomePage = () => {

    const [text, setText] = useState("");
    const [todo, setTodo] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState("");

    const handleAddTodo = async () => {
        const trimmed = text.trim();
        if (!trimmed) return;
        try {
            setLoading(true);
            setError(null);
            const result = await axios.post("http://localhost:5000/api/todo/create", { text: trimmed }, { withCredentials: true });
            // const result = await axios.post("http://192.168.0.105:5000/api/todo/create", { text: trimmed }, { withCredentials: true });
            if (!result) {
                setError('Unable to add todo');
                return;
            }
            setText("");
            await fetchTodos();
        } catch (err) {
            console.log("error while adding todo", err);
            setError(err?.message || 'Error adding todo');
        } finally {
            setLoading(false);
        }
    }
    const fetchTodos = async () => {
        try {
            setLoading(true);
            setError(null);
            const res = await axios.get("http://localhost:5000/api/todo/fetch", { withCredentials: true });
            // const res = await axios.get("http://192.168.0.105:5000/api/todo/fetch", { withCredentials: true });
            if (!res || !res.data) {
                setError('Unable to fetch todos');
                setTodo([]);
            } else {
                // keep original backend ids in keys, but display sequential numbering (1..N)
                setTodo(res.data.todos || []);
            }
        } catch (err) {
            console.log("error fetching todos", err);
            setError(err?.message || 'Error fetching todos');
            setTodo([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTodos();
    }, []);

    const handleToDoDelete = async (id) => {
        const res = await axios.delete(`http://localhost:5000/api/todo/delete/${id}`, { withCredentials: true });

        //  const res = await axios.delete(`http://192.168.0.105:5000/api/todo/delete/${id}`, { withCredentials: true });
        if (!res || !res.data) {
            setError('Unable to fetch todos');
        } else {
            await fetchTodos();
        }
    }

    const handleEditStart = (item) => {
        setEditingId(item._id);
        setEditText(item.text);
    };

    const handleEditCancel = () => {
        setEditingId(null);
        setEditText("");
    };

    const handleEditSave = async (id) => {
        const trimmed = editText.trim();
        if (!trimmed) return;
        try {
            setLoading(true);
            setError(null);
            const result = await axios.put(`http://localhost:5000/api/todo/update/${id}`, 
                { text: trimmed }, 
                { withCredentials: true }
            );
            // const result = await axios.put(`http://192.168.0.105:5000/api/todo/update/${id}`, 
            //     { text: trimmed }, 
            //     { withCredentials: true }
            // );
            if (!result) {
                setError('Unable to update todo');
                return;
            }
            setEditingId(null);
            setEditText("");
            await fetchTodos();
        } catch (err) {
            console.log("error updating todo", err);
            setError(err?.message || 'Error updating todo');
        } finally {
            setLoading(false);
        }
    };
    return (
        <Container>
            <div className='header'><h1>Todo List</h1></div>
            <div className='todo-inp'>
                <input
                    type="text"
                    placeholder="Enter your Todo"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleAddTodo(); }}
                />
                <button onClick={handleAddTodo} disabled={loading || text.trim().length === 0}>{loading ? 'Please wait' : 'Add Todo'}</button>
            </div>

            <div className='listall'>
                {loading && todo.length === 0 ? (
                    <h3>Loading...</h3>
                ) : error ? (
                    <h3>{error}</h3>
                ) : todo.length === 0 ? (
                    <h2>No Record</h2>
                ) : (
                    <div>
                        {todo.map((item, index) => (
                            <div className='todo-item' key={item._id}>
                                <span className='num'>{index + 1}</span>
                                <span className='sep'>&nbsp;</span>
                                {editingId === item._id ? (
                                    <div className='edit-group'>
                                        <input
                                            type="text"
                                            value={editText}
                                            onChange={(e) => setEditText(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') handleEditSave(item._id);
                                                if (e.key === 'Escape') handleEditCancel();
                                            }}
                                            className="edit-input"
                                            autoFocus
                                        />
                                        <button onClick={() => handleEditSave(item._id)} className="save-btn">
                                            Save
                                        </button>
                                        <button onClick={handleEditCancel} className="cancel-btn">
                                            Cancel
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <span className='txt'>{item.text}</span>
                                        <MdDelete
                                            size={20}
                                            color='#fb0000ff'
                                            onClick={() => {
                                                if (window.confirm("Do you want to delete?")) {
                                                    return handleToDoDelete(item._id)
                                                }
                                            }}
                                            className="action-icon"
                                        />
                                        <MdEdit
                                            size={20}
                                            color='#ff6200ff'
                                            onClick={() => handleEditStart(item)}
                                            className="action-icon"
                                        />
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

        </Container>
    )
}

export default HomePage


const Container = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    max-width: 900px;
    margin: auto;
    padding: 20px;
    height:100vh;
    border: 2px solid black;
    background-color: #e08181ff;
    flex-direction: column;
    
    .header{
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-bottom: 12px;
    }
    .header h1{
        color: #ffffff;
        text-align: center;
        margin: 0;
        padding: 6px 0;
    }
    .todo-inp{
        display: flex;
        gap: 10px;
        margin-bottom: 20px;
        input{
            padding: 10px;
            border-radius: 5px;
            border: none;
            width: clamp(200px, 20.2vw, 520px);
            font-size: 16px;
        }
        button{
            padding: 10px 20px;
            border: none;
            border-radius: 5px;
            background-color: #4CAF50;
            color: white;
            font-size: 16px;
            cursor: pointer;
            &:hover{
                background-color: #45a049;
            }
        }
    }
        .listall{
            display: flex;
            flex-direction: column;
            gap: 10px;
            width: 50%;
            max-width: 860px;
                div{
                    padding: 10px;
                    border-radius: 5px;
                    background-color: #f2f2f2;
                }
                .todo-item{
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 10px;
                    border-radius: 6px;
                    background: #ffffffcc;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
                    word-break: break-word;
                }
                .num{
                    min-width: 28px;
                    height: 28px;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    background: #4CAF50;
                    color: #fff;
                    border-radius: 4px;
                    font-weight: 600;
                }
                .txt{
                    flex: 1 1 auto;
                    font-size: 16px;
                    color: #222;
                }
                .edit-group {
                    display: flex;
                    gap: 8px;
                    flex: 1;
                    align-items: center;
                }
                .edit-input {
                    flex: 1;
                    padding: 8px;
                    border: 1px solid #ddd;
                    border-radius: 4px;
                    font-size: 16px;
                }
                .save-btn, .cancel-btn {
                    padding: 6px 12px;
                    border: none;
                    border-radius: 4px;
                    font-size: 14px;
                    cursor: pointer;
                    transition: background-color 0.2s;
                    white-space: nowrap;
                }
                .save-btn {
                    background-color: #4CAF50;
                    color: white;
                    &:hover { background-color: #45a049; }
                }
                .cancel-btn {
                    background-color: #f44336;
                    color: white;
                    &:hover { background-color: #da190b; }
                }
                .action-icon {
                    cursor: pointer;
                    opacity: 0.8;
                    transition: opacity 0.2s;
                    &:hover { opacity: 1; }
                }
        }

        /* Responsive tweaks */
        @media (max-width: 600px){
            max-width: 100%;
            padding: 16px;
            height: 100vh;
            .todo-inp{
                flex-direction: column;
                align-items: stretch;
                input{ width: 100%; }
                button{ width: 100%; }
            }
            .listall{ 
                width: 100%; 
                .todo-item {
                    padding: 12px;
                    .edit-group {
                        flex-direction: column;
                        width: 100%;
                        gap: 8px;
                        .edit-input {
                            width: 100%;
                            margin-bottom: 4px;
                        }
                        .save-btn, .cancel-btn {
                            width: 100%;
                            padding: 8px;
                        }
                    }
                }
            }
        }


`;