from django.contrib import admin

# Register your models here.
# bmc_app/admin.py
from django.contrib import admin
from .models import BMCElection2017, Ward2017, Candidate2017

# Add these to your existing admin.py

class Candidate2017Inline(admin.TabularInline):
    model = Candidate2017
    extra = 0
    fields = ['rank', 'name', 'party', 'total_votes', 'status']
    ordering = ['rank']

@admin.register(Ward2017)
class Ward2017Admin(admin.ModelAdmin):
    list_display = ['ward_number', 'election']
    list_filter = ['election']
    inlines = [Candidate2017Inline]
    search_fields = ['ward_number']

@admin.register(Candidate2017)
class Candidate2017Admin(admin.ModelAdmin):
    list_display = ['name', 'party', 'ward', 'rank', 'total_votes', 'status']
    list_filter = ['party', 'status', 'ward__ward_number']
    search_fields = ['name', 'party']
    ordering = ['ward__ward_number', 'rank']

@admin.register(BMCElection2017)
class BMCElection2017Admin(admin.ModelAdmin):
    list_display = ['year', 'name']