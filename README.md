# SCMS ML Service

AI microservice for SCMS, providing category classification, duplicate detection, and fake complaint analysis.

## Setup and Running

To run this service, follow these steps:

1. **Create a Virtual Environment:**
   ```bash
   python -m venv venv
   ```

2. **Activate the Environment:**
   - **Windows:** `venv\Scripts\activate`
   - **Linux/Mac:** `source venv/bin/activate`

3. **Install Dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the Service:**
   ```bash
   uvicorn app.main:app --reload
   ```

The API will be available at `http://127.0.0.1:8000`. You can view the interactive documentation at `http://127.0.0.1:8000/docs`.

## Project Structure

- `app/`: Main FastAPI application.
  - `models/`: Trained model files and indices.
  - `routers/`: API endpoints.
- `train/`: Scripts for training and data generation.
- `data/`: Datasets used for training.
