
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const API_URL = "http://localhost:8080/api/exercises";

  const [exercises, setExercises] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    muscleGroup: "",
    equipment: "",
    difficulty: "",
    sets: "",
    reps: "",
    description: ""
  });

  const fetchExercises = async () => {
    try {
      const response = await axios.get(API_URL);
      setExercises(response.data);
    } catch (error) {
      console.error("Error fetching exercises:", error);
    }
  };

  useEffect(() => {
    const loadExercises = async () => {
      try {
        const response = await axios.get(API_URL);
        setExercises(response.data);
      } catch (error) {
        console.error("Error fetching exercises:", error);
      }
    };

    loadExercises();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setFormData({
      name: "",
      muscleGroup: "",
      equipment: "",
      difficulty: "",
      sets: "",
      reps: "",
      description: ""
    });

    setEditId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const exerciseData = {
      ...formData,
      sets: Number(formData.sets),
      reps: Number(formData.reps)
    };

    try {
      if (editId !== null) {
        await axios.put(`${API_URL}/${editId}`, exerciseData);
        alert("Exercise updated successfully!");
      } else {
        await axios.post(API_URL, exerciseData);
        alert("Exercise added successfully!");
      }

      resetForm();
      fetchExercises();

    } catch (error) {
      console.error("Error saving exercise:", error);
      alert("Could not save exercise. Please check your backend.");
    }
  };

  const handleEdit = (exercise) => {
    setFormData({
      name: exercise.name || "",
      muscleGroup: exercise.muscleGroup || "",
      equipment: exercise.equipment || "",
      difficulty: exercise.difficulty || "",
      sets: exercise.sets ?? "",
      reps: exercise.reps ?? "",
      description: exercise.description || ""
    });

    setEditId(exercise.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this exercise?"
    );

    if (!confirmed) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      alert("Exercise deleted successfully!");
      fetchExercises();
    } catch (error) {
      console.error("Error deleting exercise:", error);
      alert("Could not delete exercise.");
    }
  };

  const filteredExercises = exercises.filter((exercise) =>
    (exercise.name || "").toLowerCase().includes(search.toLowerCase())
  );

  const totalExercises = exercises.length;

  const beginnerCount = exercises.filter(
    (exercise) => exercise.difficulty?.toLowerCase() === "beginner"
  ).length;

  const intermediateCount = exercises.filter(
    (exercise) => exercise.difficulty?.toLowerCase() === "intermediate"
  ).length;

  const advancedCount = exercises.filter(
    (exercise) => exercise.difficulty?.toLowerCase() === "advanced"
  ).length;

  return (
    <div className="app">

      <div className="header">
        <div>
          <h1>Gym Exercise Library</h1>
          <p>Manage your workout exercises</p>
        </div>

        <button
          className="add-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Add Exercise
        </button>
      </div>

      <div className="dashboard">

        <div className="dashboard-card">
          <h3>Total Exercises</h3>
          <p>{totalExercises}</p>
        </div>

        <div className="dashboard-card">
          <h3>Beginner</h3>
          <p>{beginnerCount}</p>
        </div>

        <div className="dashboard-card">
          <h3>Intermediate</h3>
          <p>{intermediateCount}</p>
        </div>

        <div className="dashboard-card">
          <h3>Advanced</h3>
          <p>{advancedCount}</p>
        </div>

      </div>

      {showForm && (
        <form className="exercise-form" onSubmit={handleSubmit}>

          <h2>
            {editId !== null ? "Edit Exercise" : "Add New Exercise"}
          </h2>

          <input
            name="name"
            placeholder="Exercise Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <select
            name="muscleGroup"
            value={formData.muscleGroup}
            onChange={handleChange}
            required
          >
            <option value="">Select Muscle Group</option>
            <option value="Chest">Chest</option>
            <option value="Back">Back</option>
            <option value="Shoulders">Shoulders</option>
            <option value="Biceps">Biceps</option>
            <option value="Triceps">Triceps</option>
            <option value="Legs">Legs</option>
            <option value="Abs">Abs</option>
          </select>

          <select
            name="equipment"
            value={formData.equipment}
            onChange={handleChange}
            required
          >
            <option value="">Select Equipment</option>
            <option value="Barbell">Barbell</option>
            <option value="Dumbbell">Dumbbell</option>
            <option value="Machine">Machine</option>
            <option value="Cable">Cable</option>
            <option value="Bodyweight">Bodyweight</option>
            <option value="Other">Other</option>
          </select>

          <select
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
            required
          >
            <option value="">Select Difficulty</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          <input
            name="sets"
            type="number"
            placeholder="Sets"
            min="1"
            value={formData.sets}
            onChange={handleChange}
            required
          />

          <input
            name="reps"
            type="number"
            placeholder="Reps"
            min="1"
            value={formData.reps}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Exercise Description"
            value={formData.description}
            onChange={handleChange}
          />

          <div className="form-buttons">
            <button type="submit" className="add-btn">
              {editId !== null ? "Update Exercise" : "Save Exercise"}
            </button>

            <button type="button" className="cancel-btn" onClick={resetForm}>
              Cancel
            </button>
          </div>

        </form>
      )}

      <input
        className="search"
        type="text"
        placeholder="Search exercises..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="exercise-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>Exercise Name</th>
            <th>Muscle Group</th>
            <th>Equipment</th>
            <th>Difficulty</th>
            <th>Sets</th>
            <th>Reps</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredExercises.map((exercise) => (
            <tr key={exercise.id}>
              <td>{exercise.id}</td>
              <td>{exercise.name}</td>
              <td>{exercise.muscleGroup}</td>
              <td>{exercise.equipment}</td>
              <td>
                <span className={`difficulty ${exercise.difficulty?.toLowerCase()}`}>
                  {exercise.difficulty}
                </span>
              </td>
              <td>{exercise.sets}</td>
              <td>{exercise.reps}</td>

              <td>
                <button
                  className="action-btn edit"
                  onClick={() => handleEdit(exercise)}
                >
                  Edit
                </button>

                <button
                  className="action-btn delete"
                  onClick={() => handleDelete(exercise.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {filteredExercises.length === 0 && (
            <tr>
              <td colSpan="8" className="empty-message">
                No exercises found.
              </td>
            </tr>
          )}
        </tbody>

      </table>

    </div>
  );
}

export default App;
