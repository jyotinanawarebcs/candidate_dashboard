import csv
import os
import openpyxl
from django.core.management.base import BaseCommand
from ...models import Constituency, Ward, Candidate, Result, PollingBoothResult


class Command(BaseCommand):
    help = "Import election results from CSV or Excel"

    def add_arguments(self, parser):
        parser.add_argument("file_path", type=str, help="Path to CSV or XLSX file")

    def handle(self, *args, **kwargs):
        file_path = kwargs["file_path"]

        # --- STEP 1: READ FILE ---
        if file_path.lower().endswith(".xlsx"):
            data = self.read_excel(file_path)
        else:
            data = self.read_csv(file_path)

        # --- STEP 2: PROCESS ROWS ---
        for row in data:

            constituency, _ = Constituency.objects.get_or_create(
                name=row["Constituency"]
            )

            ward, _ = Ward.objects.get_or_create(
                constituency=constituency,
                ward_number=row["Ward No"]
            )

            # Clean party value
            party_value = row.get("Political Party")

            # If Political Party is empty/null → assign NOTA
            if not party_value or str(party_value).strip() == "":
                party_value = "NOTA"

            candidate, _ = Candidate.objects.get_or_create(
                name=row["Name of Candidates"],
                party=party_value
            )


            result, _ = Result.objects.get_or_create(
                ward=ward,
                candidate=candidate,
                defaults={"total_votes": int(row["Total"])}
            )

            # polling booths PB 1 → PB 50
            for i in range(1, 51):
                key = f"PB {i}"
                value = row.get(key)

                if value and str(value).isdigit():
                    PollingBoothResult.objects.create(
                        result=result,
                        booth_number=i,
                        votes=int(value)
                    )

        self.stdout.write(self.style.SUCCESS("Import completed!"))

    # READ CSV
    def read_csv(self, path):
        with open(path, newline="", encoding="utf-8", errors="ignore") as f:
            return list(csv.DictReader(f))

    # READ EXCEL
    def read_excel(self, path):
        wb = openpyxl.load_workbook(path)
        sheet = wb.active

        headers = []
        data = []

        for i, row in enumerate(sheet.iter_rows(values_only=True)):
            if i == 0:
                headers = list(row)
            else:
                data.append({headers[j]: row[j] for j in range(len(headers))})

        return data
