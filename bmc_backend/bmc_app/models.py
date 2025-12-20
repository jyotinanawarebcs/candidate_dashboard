""" from django.db import models

class State(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name

class District(models.Model):
    state = models.ForeignKey(State, on_delete=models.CASCADE, related_name='districts')
    name = models.CharField(max_length=100)

    class Meta:
        unique_together = ('state', 'name')

    def __str__(self):
        return f"{self.name}, {self.state.name}"

class LocalBody(models.Model):
    district = models.ForeignKey(District, on_delete=models.CASCADE, related_name='local_bodies')
    name = models.CharField(max_length=150)
    lb_type = models.CharField(max_length=50, blank=True, null=True)  # e.g., MC = Municipal Corporation
    lb_code = models.IntegerField()

    def __str__(self):
        return f"{self.name} ({self.lb_type})"


class Ward(models.Model):
    local_body = models.ForeignKey(LocalBody, on_delete=models.CASCADE, related_name='wards')
    ward_no = models.IntegerField()
    name = models.CharField(max_length=150)
    reservation = models.CharField(max_length=100, blank=True, null=True)  # e.g., OBC(W), SC, GEN

    class Meta:
        unique_together = ('local_body', 'ward_no')

    def __str__(self):
        return f"{self.name} (Ward {self.ward_no})"


class Party(models.Model):
    party_id = models.IntegerField(unique=True)
    name = models.CharField(max_length=150)
    abbreviation = models.CharField(max_length=20, blank=True, null=True)

    def __str__(self):
        return f"{self.name} ({self.abbreviation})"

class Election(models.Model):
    state = models.ForeignKey(State, on_delete=models.CASCADE, related_name='elections')
    year = models.IntegerField()
    polling_date = models.DateField()
    poll_no = models.IntegerField(blank=True, null=True)
    notes = models.TextField(blank=True, null=True)

    class Meta:
        unique_together = ('state', 'year', 'polling_date')

    def __str__(self):
        return f"{self.state.name} - {self.year}"

class Candidate(models.Model):
    election = models.ForeignKey(Election, on_delete=models.CASCADE, related_name='candidates')
    ward = models.ForeignKey(Ward, on_delete=models.CASCADE, related_name='candidates')
    name = models.CharField(max_length=150)
    father_husband_name = models.CharField(max_length=150, blank=True, null=True)
    name_o = models.CharField(max_length=150, blank=True, null=True)  # Regional language name
    father_husband_name_o = models.CharField(max_length=150, blank=True, null=True)
    gender = models.CharField(max_length=10, blank=True, null=True)
    age = models.IntegerField(blank=True, null=True)
    category = models.CharField(max_length=50, blank=True, null=True)
    party = models.ForeignKey(Party, on_delete=models.SET_NULL, null=True, related_name='candidates')
    education = models.CharField(max_length=100, blank=True, null=True)

    def __str__(self):
        return f"{self.name} ({self.party.abbreviation if self.party else 'IND'})"



class ElectionResult(models.Model):
    candidate = models.OneToOneField(Candidate, on_delete=models.CASCADE, related_name='result')
    votes = models.IntegerField()
    position = models.IntegerField()
    status = models.CharField(max_length=50, blank=True, null=True)  # e.g., Winner, Runner-up
    total_candidates = models.IntegerField(blank=True, null=True)
    valid_votes = models.IntegerField(blank=True, null=True)
    vote_share_percentage = models.FloatField(blank=True, null=True)
    deposit_lost = models.BooleanField(default=False)
    total_electors = models.IntegerField(blank=True, null=True)
    total_votes = models.IntegerField(blank=True, null=True)
    rejected_votes = models.IntegerField(blank=True, null=True)
    voter_turnout_percentage = models.FloatField(blank=True, null=True)
    affidavit_link = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"{self.candidate.name} - {self.votes} votes"

from django.db import models

class Voter(models.Model):

    GENDER_CHOICES = (
        ('M', 'Male'),
        ('F', 'Female'),
        ('O', 'Other'),
    )

    COLOR_CHOICES = (
        ('red', 'Red'),
        ('green', 'Green'),
        ('blue', 'Blue'),
        ('other', 'Other'),
    )

    # Basic Information
    full_name = models.CharField(max_length=200)
    relative_name = models.CharField(max_length=200, blank=True, null=True)
    village = models.CharField(max_length=200)

    # Personal Details
    age = models.IntegerField(blank=True, null=True)
    gender = models.CharField(max_length=1, choices=GENDER_CHOICES, blank=True, null=True)
    category_no = models.IntegerField(blank=True, null=True)
    sequence_no = models.IntegerField(blank=True, null=True)

    # IDs
    voter_id = models.CharField(max_length=50)
    assembly_constituency = models.CharField(max_length=50)

    # Address Details
    house_no = models.CharField(max_length=50, blank=True, null=True)
    address = models.TextField(blank=True, null=True)

    # Voting Booth
    booth_no = models.CharField(max_length=50, blank=True, null=True)

    # Contact
    mobile_1 = models.CharField(max_length=15, blank=True, null=True)
    mobile_2 = models.CharField(max_length=15, blank=True, null=True)

    # Status
    color_code = models.CharField(max_length=20, choices=COLOR_CHOICES, blank=True, null=True)
    voted = models.BooleanField(default=False)

    # Image
    photo = models.ImageField(upload_to='voter_photos/', blank=True, null=True)

    def __str__(self):
        return self.full_name """









from django.db import models

# bmc_app/models.py
from django.db import models

# Aapke existing models ke saath add karo:

class BMCElection2017(models.Model):
    """Simple model for 2017 BMC Election"""
    year = models.IntegerField(default=2017)
    name = models.CharField(max_length=100, default="BMC Election 2017")
    
    def __str__(self):
        return self.name

class Ward2017(models.Model):
    """Simple ward model for 2017 election"""
    election = models.ForeignKey(BMCElection2017, on_delete=models.CASCADE, related_name="wards")
    ward_number = models.IntegerField()
    
    class Meta:
        unique_together = ['election', 'ward_number']
    
    def __str__(self):
        return f"Ward {self.ward_number} - 2017"

class Candidate2017(models.Model):
    """Candidate model with ONLY required fields"""
    ward = models.ForeignKey(Ward2017, on_delete=models.CASCADE, related_name="candidates")
    rank = models.IntegerField()
    name = models.CharField(max_length=200)
    party = models.CharField(max_length=100)
    total_votes = models.IntegerField()
    status = models.CharField(max_length=50)  # 'Winner', 'Trailing', 'Lost'
    
    class Meta:
        ordering = ['ward', 'rank']
    
    def __str__(self):
        return f"Rank {self.rank}: {self.name}"
class Constituency(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name

class Ward(models.Model):
    constituency = models.ForeignKey(Constituency, on_delete=models.CASCADE, related_name="wards")
    ward_number = models.CharField(max_length=50)  # e.g. "PRABHAG NO 1 - 1"

    def __str__(self):
        return f"{self.constituency.name} - {self.ward_number}"


class Candidate(models.Model):
    name = models.CharField(max_length=100)
    party = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.name} ({self.party})"


class Result(models.Model):
    ward = models.ForeignKey(Ward, on_delete=models.CASCADE, related_name="results")
    candidate = models.ForeignKey(Candidate, on_delete=models.CASCADE, related_name="results")
    total_votes = models.IntegerField()

    def __str__(self):
        return f"{self.candidate.name} - {self.ward.ward_number} ({self.total_votes})"


class PollingBoothResult(models.Model):
    result = models.ForeignKey(Result, on_delete=models.CASCADE, related_name="booth_results")
    booth_number = models.IntegerField()  # e.g. 1, 2, 3...
    votes = models.IntegerField()

    def __str__(self):
        return f"Booth {self.booth_number} - {self.votes} votes"