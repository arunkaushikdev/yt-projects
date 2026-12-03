"""Creates docs/handbook.pdf, a fictional handbook (so the model cannot already know it)."""
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer

SECTIONS = {
 "Orion Institute Student Handbook 2026": [],
 "1. Attendance": [
  "Students must keep at least 78% attendance in every subject to sit the end-semester exam.",
  "A student with 70% to 77.9% attendance can apply for condonation. The condonation fee is Rs 1,500 per subject.",
  "Medical leave needs a certificate from a registered doctor, submitted within 5 working days of returning."],
 "2. Library": [
  "The central library is open from 8:30 AM to 9:00 PM on weekdays and 9:00 AM to 4:00 PM on Saturdays. It is closed on Sundays.",
  "Undergraduate students can borrow 4 books for 14 days. A late book costs Rs 5 per day.",
  "Losing a book means paying double its printed price. The reading hall seats 220 students."],
 "3. Hostel": [
  "Hostel gates close at 10:00 PM. Late entry needs written permission from the warden, Dr. Meera Iyer.",
  "The hostel mess fee is Rs 4,200 per month, payable by the 7th of every month.",
  "Laundry service runs on Tuesdays and Fridays. Visitors are allowed only in the common room between 5 PM and 7 PM."],
 "4. Examinations": [
  "Each subject has two internal tests of 20 marks each and one end-semester exam of 60 marks.",
  "The pass mark is 40% in the end-semester exam and 40% overall.",
  "Re-evaluation can be requested within 7 days of result declaration. The fee is Rs 800 per paper.",
  "Use of mobile phones in the exam hall is an unfair means case and leads to a one-year exam ban."],
 "5. Scholarships": [
  "The Orion Merit Scholarship gives a 50% tuition waiver to students with a CGPA of 9.0 or above.",
  "The Founders Grant covers the full tuition for 5 students per year, chosen by an interview in July.",
  "Scholarship applications close on 31 August. Late applications are not accepted."],
 "6. Placements": [
  "The placement cell, led by Mr. Karan Malhotra, opens registration in the 6th semester.",
  "Students with an active backlog cannot sit for campus drives.",
  "The highest package in 2025 was 24 LPA and the median package was 6.5 LPA."],
 "7. Transport": [
  "College buses run on 14 routes. The annual bus pass costs Rs 18,000 for routes within 15 km and Rs 24,000 for routes beyond 15 km.",
  "The first bus leaves the main gate at 7:10 AM and the last return bus leaves at 5:45 PM. There is no bus service on Sundays.",
  "Lost bus passes can be replaced for Rs 300 at the transport office, which is in Block C, room 12."],
 "8. Fees": [
  "The tuition fee for B.Tech is Rs 96,000 per semester. The fee for M.Tech is Rs 78,000 per semester.",
  "Fees are due by the 15th of July for odd semesters and the 15th of January for even semesters. A late fine of Rs 100 per day applies after the due date.",
  "Refunds are given only if a student withdraws within 10 days of admission, after deducting Rs 5,000 as processing charges."],
 "9. Clubs and Events": [
  "The coding club meets every Thursday at 4:30 PM in Lab 3. The robotics club meets on Wednesdays at 5:00 PM in Block D.",
  "Techfest Orion is held every year in the third week of February. Registration for events costs Rs 250 per participant.",
  "A student can be a member of at most 2 clubs at the same time. Club presidents must maintain 80% attendance."],
 "10. IT and Wi-Fi": [
  "Campus Wi-Fi is available in all hostels and classrooms. Each student gets 60 GB of data per month, after which the speed drops to 2 Mbps.",
  "Streaming and torrent sites are blocked. Passwords for the student portal must be changed every 90 days.",
  "For IT help, email helpdesk@orion.example or visit Block A, room 4, between 10 AM and 5 PM on weekdays."],
 "11. Anti-ragging and Conduct": [
  "Ragging is a criminal offence. The anti-ragging helpline is 1800-555-0142 and works 24 hours a day.",
  "A first offence leads to suspension for one semester. A second offence leads to expulsion.",
  "Smoking and alcohol are banned on campus. The fine for smoking on campus is Rs 2,000."],
}
styles = getSampleStyleSheet()
story = []
for i, (title, paras) in enumerate(SECTIONS.items()):
    story.append(Paragraph(title, styles["Title" if i == 0 else "Heading2"]))
    for p in paras:
        story.append(Paragraph(p, styles["BodyText"])); story.append(Spacer(1, 6))
SimpleDocTemplate("docs/handbook.pdf", pagesize=A4).build(story)
print("created docs/handbook.pdf")
