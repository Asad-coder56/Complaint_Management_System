from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class SuggestionRequest(BaseModel):
    category: str
    description: str

class SuggestionResponse(BaseModel):
    suggestion: str

TEMPLATES = {
    'garbage': "Our sanitation team has been dispatched to the reported location for immediate waste collection. We are also reviewing the collection schedule for this area to prevent future overflows.",
    'water': "A maintenance crew from the Water Department has been assigned to investigate and repair the reported leakage/supply issue. We estimate resolution within 12-24 hours depending on the extent of damage.",
    'electricity': "Technicians are currently troubleshooting the electrical fault. Repairs are underway, and power/lighting should be restored shortly. Safety checks are being performed to ensure grid stability.",
    'roads': "Road maintenance teams have surveyed the reported damage. Repairs (pothole filling / surface restoration) have been scheduled for the next 48 hours, weather permitting.",
    'health': "Public Health inspectors have been notified. A site visit will be conducted within 24 hours to address the health hazard and ensure compliance with safety standards.",
    'safety': "The reported safety concern has been flagged for prioritized patrol/inspection. Law enforcement and community safety teams are coordinating to mitigate the risk immediately.",
    'parks': "Horticulture and groundskeeping staff have been assigned to address the park maintenance issue. We are working to restore the facility/area to its optimal condition for public use.",
    'animals': "Animal Control services have been mobilized to handle the reported situation safely and humanely. A specialist team will monitor the area until the issue is fully resolved."
}

DEFAULT_SUGGESTION = "We have acknowledged your report and a specialized team has been assigned to investigate. We are working to resolve the issue as quickly as possible and will provide updates on our progress."

@router.post("/suggest", response_model=SuggestionResponse)
def get_suggestion(req: SuggestionRequest):
    cat = req.category.lower()
    suggestion = TEMPLATES.get(cat, DEFAULT_SUGGESTION)
    return SuggestionResponse(suggestion=suggestion)
