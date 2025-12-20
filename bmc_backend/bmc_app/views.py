# bmc_app/views.py
import pandas as pd
import os
from django.core.exceptions import ObjectDoesNotExist
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view
from .models import Ward2017, Candidate2017, BMCElection2017, Ward, Candidate
from .serializers import WardCandidatesSerializer

# --------------------------------------------------------------------
# 1. Your existing CandidateExcelDataView (unchanged)
# --------------------------------------------------------------------
class CandidateExcelDataView(APIView):
    def get(self, request):
        try:
            base_dir = os.path.dirname(os.path.abspath(__file__))
            csv_path = os.path.join(base_dir, "data", "bmc_candidates.csv")

            if not os.path.exists(csv_path):
                return Response(
                    {"error": f"CSV file not found at {csv_path}"},
                    status=status.HTTP_500_INTERNAL_SERVER_ERROR,
                )

            # Load CSV and clean it
            df = pd.read_csv(csv_path)
            df = df.fillna("")
            df["Ward_No"] = pd.to_numeric(df["Ward_No"], errors="coerce").fillna(0).astype(int)
            df["Ward_Name"] = df["Ward_Name"].astype(str).str.strip()
            df["Votes"] = pd.to_numeric(df["Votes"], errors="coerce").fillna(0)
            
            # Remove duplicates
            df = df.drop_duplicates(subset=["Ward_No", "Candidate_Name", "Votes"], keep="first")

            # Find winners
            winners = df.loc[df.groupby("Ward_No")["Votes"].idxmax()].reset_index(drop=True)
            winners = winners.drop_duplicates(subset=["Ward_No"])

            data = []

            for _, winner in winners.iterrows():
                ward_no = winner["Ward_No"]

                # Sort by votes descending
                ward_candidates = (
                    df[df["Ward_No"] == ward_no]
                    .sort_values(by="Votes", ascending=False)
                    .reset_index(drop=True)
                )

                # Assign new position numbers dynamically
                ward_candidates["Position"] = ward_candidates.index + 1

                # Get top 2 for margin calculation
                winner_votes = ward_candidates.iloc[0]["Votes"] if len(ward_candidates) > 0 else 0
                runnerup_votes = ward_candidates.iloc[1]["Votes"] if len(ward_candidates) > 1 else 0
                total_votes = ward_candidates["Votes"].sum()

                vote_margin = int(winner_votes - runnerup_votes)
                margin_percent = round((vote_margin / total_votes * 100), 2) if total_votes > 0 else 0

                # Winner info (top of sorted list)
                top_winner = ward_candidates.iloc[0]

                data.append({
                    "Ward_No": ward_no,
                    "Ward_Name": top_winner["Ward_Name"],
                    "Winner": {
                        "Candidate_Name": top_winner["Candidate_Name"],
                        "Party_Name": top_winner["Party_Name"],
                        "Votes": int(top_winner["Votes"]),
                        "Vote_Share_Percentage": top_winner.get("Vote_Share_Percentage", ""),
                        "Position": int(top_winner["Position"]),
                        "Margin": vote_margin,
                        "Margin_Percentage": margin_percent,
                    },
                    "Candidates": ward_candidates.to_dict(orient="records"),
                })


            return Response(data, status=status.HTTP_200_OK)

        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

# --------------------------------------------------------------------
# 2. New API for AllCandidateResult.jsx
# --------------------------------------------------------------------
class AllCandidateResultAPI(APIView):
    """
    API for AllCandidateResult.jsx - Ward-wise candidate details
    Endpoint: /api/candidates/ward/?ward={ward_number}
    Returns: Rank, Candidate, Party, Total Votes, Status
    """
    
    def get(self, request):
        ward_number = request.GET.get('ward')
        
        if not ward_number:
            return Response(
                {"error": "Ward number is required. Use /api/candidates/ward/?ward=1"},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        try:
            # Convert to integer
            ward_number = int(ward_number)
            
            # Check if data exists in new model
            try:
                ward = Ward2017.objects.get(ward_number=ward_number)
                candidates = ward.candidates.all().order_by('rank')
                
                if candidates.exists():
                    # Prepare data from database
                    data = {
                        "ward_number": ward.ward_number,
                        "candidates": [
                            {
                                "rank": candidate.rank,
                                "name": candidate.name,
                                "party": candidate.party,
                                "total_votes": candidate.total_votes,
                                "status": candidate.status
                            }
                            for candidate in candidates
                        ]
                    }
                    return Response(data, status=status.HTTP_200_OK)
                    
            except Ward2017.DoesNotExist:
                pass
            
            # Fallback: Return sample data for Ward 1
            if ward_number == 1:
                sample_data = {
                    "ward_number": 1,
                    "candidates": [
                        {"rank": 1, "name": "TEJASVEE ABHISHEK GHOSALKAR", "party": "Shivsena", "total_votes": 4913, "status": "Winner"},
                        {"rank": 2, "name": "REKHA RAMPRAKASH YADAV", "party": "Independent", "total_votes": 3089, "status": "Trailing"},
                        {"rank": 3, "name": "Sheetal Ashok Mhatre", "party": "Indian National Congress", "total_votes": 2719, "status": "Lost"},
                        {"rank": 4, "name": "Suchi Dinbandhu Yadav", "party": "Bharatiya Janata Party", "total_votes": 2584, "status": "Lost"},
                        {"rank": 5, "name": "KIRAN RAMPRATAP CHAUDHARY", "party": "Independent", "total_votes": 283, "status": "Lost"},
                        {"rank": 6, "name": "NOTA", "party": "", "total_votes": 207, "status": "Lost"},
                        {"rank": 7, "name": "Jyoti Baban Wadekar", "party": "Maharashtra Navnirman Sena", "total_votes": 179, "status": "Lost"},
                        {"rank": 8, "name": "LAXMI SHANKAR KUNCHIKORVE", "party": "Bahujan Samaj Party", "total_votes": 130, "status": "Lost"},
                        {"rank": 9, "name": "NISHA CHANDRAKANT MISHRA", "party": "Independent", "total_votes": 127, "status": "Lost"},
                        {"rank": 10, "name": "KAMRUNISHA ABDUL QUREISHI", "party": "Samajwadi Party", "total_votes": 101, "status": "Lost"},
                        {"rank": 11, "name": "Sangeeta Raviraj Salve", "party": "Independent", "total_votes": 84, "status": "Lost"},
                        {"rank": 12, "name": "Saritadevi Vijay Pandey", "party": "Nationalist Congress Party", "total_votes": 29, "status": "Lost"},
                    ]
                }
                return Response(sample_data, status=status.HTTP_200_OK)
            else:
                return Response(
                    {"error": f"No data found for ward {ward_number}"},
                    status=status.HTTP_404_NOT_FOUND
                )
            
        except ValueError:
            return Response(
                {"error": "Invalid ward number"},
                status=status.HTTP_400_BAD_REQUEST
            )

# --------------------------------------------------------------------
# 3. API to load sample data
# --------------------------------------------------------------------
class LoadBMC2017Data(APIView):
    """
    API to load BMC 2017 sample data
    POST /api/load-bmc-data/
    """
    
    def post(self, request):
        try:
            # Get or create election
            election, created = BMCElection2017.objects.get_or_create(
                year=2017,
                defaults={'name': 'BMC Election 2017'}
            )
            
            # Sample data for Ward 1 (complete data as per your example)
            ward1_candidates = [
                {"rank": 1, "name": "TEJASVEE ABHISHEK GHOSALKAR", "party": "Shivsena", "total_votes": 4913, "status": "Winner"},
                {"rank": 2, "name": "REKHA RAMPRAKASH YADAV", "party": "Independent", "total_votes": 3089, "status": "Trailing"},
                {"rank": 3, "name": "Sheetal Ashok Mhatre", "party": "Indian National Congress", "total_votes": 2719, "status": "Lost"},
                {"rank": 4, "name": "Suchi Dinbandhu Yadav", "party": "Bharatiya Janata Party", "total_votes": 2584, "status": "Lost"},
                {"rank": 5, "name": "KIRAN RAMPRATAP CHAUDHARY", "party": "Independent", "total_votes": 283, "status": "Lost"},
                {"rank": 6, "name": "NOTA", "party": "", "total_votes": 207, "status": "Lost"},
                {"rank": 7, "name": "Jyoti Baban Wadekar", "party": "Maharashtra Navnirman Sena", "total_votes": 179, "status": "Lost"},
                {"rank": 8, "name": "LAXMI SHANKAR KUNCHIKORVE", "party": "Bahujan Samaj Party", "total_votes": 130, "status": "Lost"},
                {"rank": 9, "name": "NISHA CHANDRAKANT MISHRA", "party": "Independent", "total_votes": 127, "status": "Lost"},
                {"rank": 10, "name": "KAMRUNISHA ABDUL QUREISHI", "party": "Samajwadi Party", "total_votes": 101, "status": "Lost"},
                {"rank": 11, "name": "Sangeeta Raviraj Salve", "party": "Independent", "total_votes": 84, "status": "Lost"},
                {"rank": 12, "name": "Saritadevi Vijay Pandey", "party": "Nationalist Congress Party", "total_votes": 29, "status": "Lost"},
            ]
            
            # Create Ward 1
            ward1, created = Ward2017.objects.get_or_create(
                election=election,
                ward_number=1
            )
            
            # Create candidates for Ward 1
            candidates_created = 0
            for candidate_data in ward1_candidates:
                candidate, created = Candidate2017.objects.get_or_create(
                    ward=ward1,
                    rank=candidate_data['rank'],
                    defaults={
                        'name': candidate_data['name'],
                        'party': candidate_data['party'],
                        'total_votes': candidate_data['total_votes'],
                        'status': candidate_data['status']
                    }
                )
                if created:
                    candidates_created += 1
            
            return Response({
                "message": "Sample data loaded successfully",
                "ward_created": "Ward 1",
                "candidates_created": candidates_created,
                "total_candidates": len(ward1_candidates),
                "api_url": f"/api/candidates/ward/?ward=1"
            }, status=status.HTTP_201_CREATED)
            
        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

# --------------------------------------------------------------------
# 4. Your existing ward_results API (unchanged)
# --------------------------------------------------------------------
@api_view(['GET'])
def ward_results(request, ward_number):
    # First get the ward
    try:
        ward = Ward.objects.get(ward_no=ward_number)
    except Ward.DoesNotExist:
        return Response({"error": "Ward not found"}, status=404)

    # Get all candidates + results for this ward
    results = (
        ElectionResult.objects
        .filter(candidate__ward=ward)
        .select_related('candidate', 'candidate__party')
        .order_by('-votes')
    )

    if not results:
        return Response({"error": "No result data"}, status=404)

    winner = results[0]
    runnerups = results[1:3]   # top 2 only

    # --- ⚠ IMPORTANT ---
    # YOU DO NOT HAVE A MODEL FOR BOOTH-WISE RESULTS.
    # So I am returning empty booth data for now.
    # Tell me the booth table name and fields and I will fix it.
    booth_data = []

    return Response({
        "ward_no": ward_number,
        "ward_name": ward.name,
        "winner": {
            "name": winner.candidate.name,
            "party": winner.candidate.party.name if winner.candidate.party else "IND",
            "votes": winner.votes,
            "status": winner.status,
        },
        "runnerups": [
            {
                "position": r.position,
                "name": r.candidate.name,
                "party": r.candidate.party.name if r.candidate.party else "IND",
                "votes": r.votes,
                "status": r.status,
            }
            for r in runnerups
        ],
        "booths": booth_data
    })