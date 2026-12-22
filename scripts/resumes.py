"""Build both public, English résumés. Run from the repo root with ReportLab 4."""
from pathlib import Path
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase.pdfmetrics import stringWidth

NAME = "Julieta Ansola Berreaute"
MAIL = "julietaansolaberreaute@gmail.com"
HOME = "https://julietaansola.github.io/"
GIT = "https://github.com/julietaansola/Te-llaman"
LINKEDIN = "https://www.linkedin.com/in/julieta-ansola"
W, H = A4
X, R = 41, W - 41
INK, MUTED, BLUE, GOLD = "#151923", "#39465A", "#154CB8", "#FFCC00"
REG, BOLD = "Helvetica", "Helvetica-Bold"


class Resume:
    def __init__(self, path, focus):
        self.pdf = Canvas(str(Path("public") / path), pagesize=A4, invariant=True, pageCompression=1)
        self.pdf.setTitle(f"{NAME} | {focus}")
        self.pdf.setAuthor(NAME)
        self.focus = focus

    def text(self, x, y, label, size=10.5, face=REG, color=INK, url=None):
        end = x + stringWidth(label, face, size)
        assert end <= R + 1 and y < H - 41, (y, label)
        self.pdf.setFillColor(HexColor(color))
        self.pdf.setFont(face, size)
        self.pdf.drawString(x, H - y, label)
        if url:
            self.pdf.linkURL(url, (x, H-y-3, end, H-y+size), relative=0, thickness=0)
            self.pdf.rect(x, H-y-2, end-x, 0.45, fill=1, stroke=0)
        return end

    def rule(self, y):
        self.pdf.setFillColor(HexColor("#CBD3DE"))
        self.pdf.rect(X, H-y, R-X, .7, fill=1, stroke=0)

    def start(self, n):
        for i, color in enumerate([BLUE, GOLD, INK]):
            self.pdf.setFillColor(HexColor(color))
            self.pdf.roundRect(R-54+i*19, H-48, 15, 10, 2, fill=1, stroke=0)
        if n == 1:
            self.text(X, 55, NAME, 26, BOLD)
            self.text(X, 77, self.focus, 14, BOLD, BLUE)
            self.text(X, 97, "Argentina  /  UTC-3     •     Spanish (native)     •     English (B2)", 10, REG, MUTED)
            x = X
            for label, url in [(MAIL, "mailto:"+MAIL), ("LinkedIn", LINKEDIN), ("Portfolio", HOME), ("GitHub", "https://github.com/julietaansola")]:
                x = self.text(x, 114, label, 10, REG, BLUE, url) + 18
            self.y = 143
        else:
            self.text(X, 48, NAME, 15, BOLD)
            self.text(X, 65, self.focus, 11, BOLD, BLUE)
            self.y = 82
        self.rule(792)
        self.pdf.setFont(REG, 9)
        self.pdf.setFillColor(HexColor(MUTED))
        self.pdf.drawString(X, H-809, "Julieta Ansola Berreaute    /    julietaansola.github.io")
        self.pdf.drawRightString(R, H-809, f"{n}   /   2")

    def section(self, label):
        self.y += 11
        end = self.text(X, self.y, label.upper(), 10, BOLD, BLUE)
        self.pdf.setFillColor(HexColor(GOLD))
        self.pdf.rect(end+10, H-self.y+2, 26, 4, fill=1, stroke=0)
        self.y += 21

    def paragraph(self, body, bullet=False, size=10.7):
        left = X + (14 if bullet else 0)
        if bullet:
            self.text(X+1, self.y, "•", 11, BOLD, BLUE)
        for line in simpleSplit(body, REG, size, R-left):
            self.text(left, self.y, line, size, REG, MUTED)
            self.y += size*1.36
        self.y += 4

    def job(self, role, company, dates, points):
        self.y += 3
        end = self.text(X, self.y, role, 12, BOLD)
        end = self.text(end+9, self.y, company, 11, BOLD, BLUE)
        start = R-stringWidth(dates, REG, 10)
        assert end+5 < start, role
        self.text(start, self.y, dates, 10, REG, MUTED)
        self.y += 18
        for body in points:
            self.paragraph(body, True)
        self.y += 13

    def finish(self):
        print(self.focus, "next baseline", round(self.y))
        assert self.y < 804
        self.pdf.showPage()


def build(arch):
    focus = "Data & AI Solutions Architect  /  Technical Leadership" if arch else "Data & AI Platform Engineering  /  Staff & Principal"
    r = Resume("Julieta-Ansola-Solutions-Architect.pdf" if arch else "Julieta-Ansola-Data-AI-Specialist.pdf", focus)
    r.start(1)
    r.paragraph(
        "Former AWS Solutions Architect with 8+ years in engineering. I led platform architecture for a financial group and advised businesses across three countries. I help teams decide what to standardize, where to delegate ownership and how to measure cost and reliability."
        if arch else
        "I build self-service platforms for data and AI teams. In 8+ years, I went from building web applications to leading a federated data platform. I use versioned infrastructure and automated quality checks to help teams ship changes independently.",
        size=11.5)
    r.y += 5
    r.rule(r.y-5)
    stats = [("250+", "AWS customers advised") if arch else ("Days to minutes", "Infrastructure request time"),
             ("30+", "Companies in the group"), ("~45%", "Cloud cost reduction")]
    for i, (number, caption) in enumerate(stats):
        left = X + i * 174
        r.text(left, r.y+18, number, 16, BOLD, BLUE)
        r.text(left, r.y+34, caption, 10, REG, MUTED)
    r.rule(r.y+47)
    r.y += 59
    r.section("Professional experience")
    r.job("Data and AI Specialist", "Tapi", "Nov 2026 – present", [
        "Work with product teams to identify use cases for generative AI and agents and guide them from prototype to production.",
        "Define data governance, evaluation, monitoring and cost criteria so teams can assess each release.",
    ])
    r.job("Data Platform Tech Lead", "itti", "May 2026 – Nov 2026", [
        "Set the technical roadmap and architecture standards for a federated data and AI platform serving GV Holding, a financial group of more than 30 companies.",
        "Defined which capabilities the platform team would operate centrally and which data products each business unit would own." if arch else
        "Led design reviews and mentored engineers responsible for Kubernetes, streaming, MLOps and generative AI workloads.",
        "Cut cloud infrastructure costs by approximately 45% while supporting production data and AI workloads.",
    ])
    r.job("Senior Platform Engineer, Data & AI", "itti", "May 2024 – May 2026", [
        "Designed a self-service platform that generated forms from Terraform modules and routed changes through GitOps pull requests. Infrastructure requests fell from days to minutes.",
        "Designed batch and streaming architectures for financial data with Kafka, Kinesis, Spark on Amazon EMR and AWS Glue.",
        "Built ML infrastructure on Amazon EKS and introduced quality checks for model and prompt releases. Tracked latency, token usage and cost per feature.",
    ])
    r.job("Solutions Architect", "Amazon Web Services", "Sep 2022 – Jun 2024", [
        "Advised 250+ small and midsize businesses in Argentina, Uruguay and Paraguay on cloud adoption, data lakes, analytics and machine learning.",
        "Translated customer requirements into architecture proposals, deployment patterns and monitoring plans. Helped teams evaluate cost, latency and reliability." if arch else
        "Helped engineering teams standardize Kubernetes deployments, automate infrastructure and benchmark model performance and cost.",
    ])
    r.finish()
    r.start(2)
    r.section("Earlier experience")
    r.job("DevOps Engineer", "Tapi", "Apr 2021 – Sep 2022", [
        "Owned CI/CD pipelines and infrastructure as code for Kubernetes services. Automated releases and standardized monitoring and alerting.",
    ])
    r.job("Full Stack Engineer", "Cooperativa Obrera / Saber Beber", "2018 – 2021", [
        "Built web applications in React, Node.js, Python and PHP. Helped move workloads to the cloud and introduce automated delivery.",
    ])
    r.section("Open source and independent work")
    r.text(X, r.y, "Te llaman", 12, BOLD, BLUE, GIT)
    r.text(X+76, r.y, "Accessible waiting rooms", 11, BOLD)
    r.text(R-62, r.y, "Open demo", 10, BOLD, BLUE, HOME+"Te-llaman/")
    r.y += 18
    r.paragraph("Built an open-source queue system with QR tickets, visual alerts and a staff dashboard. A separate experiment explores local speech recognition and Spanish phonetic matching for people who miss spoken announcements.")
    r.y += 4
    r.text(X, r.y, "Juntu", 12, BOLD)
    r.text(X+47, r.y, "Family care coordination  /  In development", 11, BOLD, MUTED)
    r.y += 18
    r.paragraph("Designing a shared schedule and activity log so families and caregivers can see what happened and who is responsible for the next task.")
    r.section("Selected talks and writing")
    for name, target in [
        ("AWS re:Invent 2025  /  Cross-company data mesh with Amazon SageMaker", "https://www.youtube.com/watch?v=2t1X2Wp5qZM&t=238s"),
        ("TEDx Viedma  /  ¿Cómo te das cuenta de que está lloviendo?", "https://www.youtube.com/watch?v=s_DcPG9N9-4&t=11s"),
        ("Tech4Impact  /  Building a federated platform", "https://www.youtube.com/watch?v=EMtc_aK1P10"),
        ("Architecture  /  Understand before you diagram", HOME+"articles/understand-before-you-diagram/") if arch else
        ("Platform engineering  /  An internal developer platform for data and AI", HOME+"articles/internal-developer-platform-for-data-and-ai/"),
        ("LLMOps  /  Evaluating model and prompt changes before deployment", HOME+"articles/evaluate-before-you-deploy-llm-quality-gates/"),
    ]:
        r.text(X, r.y, name, 10.6, REG, BLUE, target)
        r.y += 19
    r.y += 6
    r.section("Technical skills")
    for line in [
        "Architecture reviews, technical roadmaps, data governance, federated ownership and FinOps." if arch else
        "Python, SQL, TypeScript, Kubernetes, EKS, Terraform, GitOps, GitHub Actions and GitLab CI.",
        "AWS, Kubernetes, Terraform, Kafka, Kinesis, Spark, Glue, SageMaker and data lakes." if arch else
        "AWS, Kafka, Kinesis, Spark, Glue, SageMaker, MLOps, LLM evaluation and feature stores.",
        "Python, SQL, TypeScript, MLOps, LLM evaluation, observability and infrastructure as code." if arch else
        "Prometheus, Grafana, CloudWatch, cloud cost optimization, mentoring and architecture reviews.",
    ]:
        r.paragraph(line)
    r.section("Education and credentials")
    r.paragraph("Técnico Superior en Programación  /  Teclab, Argentina")
    r.paragraph("Certified Kubernetes Administrator (2025–2027)   •   GitLab Certified Git Associate (2021)")
    r.paragraph("AWS certification history   /   Security – Specialty (2023–2026) and Solutions Architect – Associate (2022–2025).")
    r.finish()
    r.pdf.save()


if __name__ == "__main__":
    build(False)
    build(True)
