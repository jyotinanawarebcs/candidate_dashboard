# bmc_app/serializers.py
from rest_framework import serializers
from .models import Candidate2017, Ward2017

class CandidateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Candidate2017
        fields = ['rank', 'name', 'party', 'total_votes', 'status']

class WardCandidatesSerializer(serializers.ModelSerializer):
    candidates = CandidateSerializer(many=True, read_only=True)
    
    class Meta:
        model = Ward2017
        fields = ['ward_number', 'candidates']