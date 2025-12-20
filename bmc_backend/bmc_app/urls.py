# bmc_app/urls.py
from django.urls import path
from .views import (
    CandidateExcelDataView,
    AllCandidateResultAPI,
    LoadBMC2017Data,
    ward_results
)

urlpatterns = [
    # For your existing Excel data view
    path("candidates/", CandidateExcelDataView.as_view(), name="candidate-excel-data"),
    
    # New API for AllCandidateResult.jsx
    path("candidates/ward/", AllCandidateResultAPI.as_view(), name="all-candidates"),
    
    # API to load sample data
    path("load-bmc-data/", LoadBMC2017Data.as_view(), name="load-bmc-data"),
    
    # Your existing ward_results API
    path("ward/<int:ward_number>/", ward_results, name="ward-results"),
]