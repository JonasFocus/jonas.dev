"""Build the public one-page résumé with ReportLab."""
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit

pdf = canvas.Canvas('public/assets/resume.pdf', pagesize=(612,792))
pdf.setTitle("Jonas Bubela | Full-Stack Developer")
pdf.setAuthor("Jonas Bubela")
ink, muted, accent = "#172039", "#495574", "#3355AF"

def label(x,y,text,size=11,font="Helvetica",color=ink,link=None):
    pdf.setFillColor(HexColor(color))
    pdf.setFont(font,size)
    pdf.drawString(x,y,text)
    if link:
        pdf.linkURL(link,(x,y-3,x+pdf.stringWidth(text,font,size),y+size),relative=0)

def body(y,text):
    for line in simpleSplit(text,"Helvetica",11.5,495):
        label(54,y,line,11.5,color=muted)
        y-=16

def section(y,text):
    label(54,y,text,10,"Helvetica-Bold",accent)
    pdf.setStrokeColor(HexColor("#c7cfdd"))
    pdf.line(54,y-9,558,y-9)

label(54,704,"Jonas Bubela",44,"Times-BoldItalic")
label(54,674,"Full-Stack Developer    /    Austin, TX",14,color=muted)
label(397,720,"www.jonasinfocus.com",11,color=accent,link="https://www.jonasinfocus.com")
label(397,700,"github.com/JonasFocus",11,color=accent,link="https://github.com/JonasFocus")
label(397,680,"krevo.io/contact",11,color=accent,link="https://krevo.io/#contact")
section(618,"EXPERIENCE")
label(54,582,"Krevo",19,"Helvetica-Bold",link="https://krevo.io")
label(124,582,"Independent developer",12,color=muted)
body(558,"I work with founders and small businesses to plan, design, build and launch websites and custom web applications. I handle the interface, data model, deployment and handover.")
body(505,"Built a private workspace for tracking inquiries, customers and follow-ups. Designed the submission flow so that a retry after a lost connection returns the original reference.")
section(428,"SELECTED PROJECTS")
label(54,390,"ChartMe",17,"Helvetica-Bold",link="https://www.chartme.io")
label(148,390,"Clinical charting workspace",12,color=muted)
body(366,"Designed a charting workflow that keeps history, medications and vitals beside a working note. The research preview uses synthetic patients and locks notes after signing.")
label(54,298,"Line",17,"Helvetica-Bold",link="https://github.com/JonasFocus/Line")
label(111,298,"Native Markdown workspace for Mac",12,color=muted)
body(274,"Built a source editor, file library and document outline around ordinary Markdown files. Kept the local index separate so removing a note from the library leaves its file intact.")
section(191,"TOOLS AND TECHNOLOGIES")
for pos,(title,stack) in enumerate([("Web","TypeScript, JavaScript, React, Next.js, Tailwind CSS"),("Data and services","PostgreSQL, Supabase, Node.js"),("Native and delivery","Swift, SwiftUI, GitHub, Vercel")]):
    label(54,155-pos*25,title,11,"Helvetica-Bold")
    label(202,155-pos*25,stack,color=muted)
pdf.save()
