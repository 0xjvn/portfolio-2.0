from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

OUT = "output/pdf/Jeevan_Siddharth_FDE_Resume.pdf"
W, H = A4
LEFT, RIGHT, TOP = 38, 38, 48
WIDTH = W - LEFT - RIGHT
TEAL, INK = HexColor("#00766B"), HexColor("#111111")


def para(canvas, text, y, style, x=LEFT, width=WIDTH):
    p = Paragraph(text, style)
    _, height = p.wrap(width, H)
    p.drawOn(canvas, x, y - height)
    return y - height


def heading(canvas, text, y):
    y -= 7
    canvas.setFillColor(TEAL)
    canvas.setFont("Helvetica-Bold", 10.8)
    canvas.drawString(LEFT, y, text)
    canvas.setLineWidth(0.55)
    canvas.line(LEFT, y - 4, LEFT + WIDTH, y - 4)
    return y - 12


def employer(canvas, org, role, location, period, y):
    y -= 7
    canvas.setFillColor(TEAL)
    canvas.setFont("Helvetica-Bold", 10.5)
    canvas.drawString(LEFT, y, org)
    canvas.setFillColor(INK)
    canvas.setFont("Helvetica-Oblique", 9.15)
    canvas.drawString(LEFT, y - 15, f"{role} • {location}")
    canvas.setFillColor(TEAL)
    canvas.setFont("Helvetica-BoldOblique", 9.15)
    canvas.drawRightString(LEFT + WIDTH, y - 15, period)
    return y - 29


def subhead(canvas, text, y):
    canvas.setFillColor(TEAL)
    canvas.setFont("Helvetica-BoldOblique", 8.75)
    canvas.drawString(LEFT, y, text)
    return y - 7


def bullet(canvas, label, text, y, style):
    top = y
    y = para(canvas, f"<b>{label}:</b> {text}", y, style, LEFT + 16, WIDTH - 16)
    canvas.setFillColor(INK)
    canvas.setFont("Helvetica", 10)
    canvas.drawString(LEFT + 4, top - 10, "•")
    return y - 6


def main():
    c = Canvas(OUT, pagesize=A4, pageCompression=1)
    c.setTitle("Jeevan Siddharth - Forward Deployed Engineer Resume")
    c.setAuthor("Jeevan Siddharth")
    body = ParagraphStyle("body", fontName="Helvetica", fontSize=8.35, leading=11.45, textColor=INK)
    summary = ParagraphStyle("summary", parent=body, fontSize=8.55, leading=11.8)

    y = H - TOP
    c.setFillColor(TEAL)
    c.setFont("Helvetica-Bold", 17.5)
    c.drawString(LEFT, y, "Jeevan Siddharth")
    y -= 18
    c.setFillColor(INK)
    c.setFont("Helvetica", 8.35)
    c.drawString(LEFT, y, "https://www.linkedin.com/in/jeevansiddharth/  •  +91 7338773925  •  jeevansiddusb@gmail.com  •  India")
    y -= 15
    y = para(c, '<font color="#00766B"><b>Forward Deployed Engineer</b></font> leading SupplyIQ, an LLM-powered B2B platform at Vlinder, from proof of concept to production. Work directly with customers and prospects on workflow customization, technical demos, guardrails, policy gates, deployment, and product improvements. Bring the same systems depth to Ethereum clients and backend services.', y, summary) - 7

    y = heading(c, "WORK EXPERIENCE", y)
    y = employer(c, "Vlinder Labs", "Software Engineer | Lead Developer, SupplyIQ", "Bangalore, India", "07/2023 - Present", y)
    y = subhead(c, "SupplyIQ and customer delivery", y)
    y = bullet(c, "0-to-1 product", "Led the early development of SupplyIQ, turning an LLM-powered proof of concept into a production B2B platform.", y, body)
    y = bullet(c, "Customer delivery", "Work with customers and prospects to scope requirements, customize workflows, and run technical demos for enterprise teams across the US, Spain, and Australia.", y, body)
    y = bullet(c, "Production AI", "Added guardrails and policy gates around LLM workflows and handled the deployment work needed to move the product beyond the demo stage.", y, body)
    y = bullet(c, "Productization", "Turn customer-specific requirements and deployment feedback into reusable product capabilities for later deployments.", y, body)
    y = subhead(c, "Backend systems and protocol work", y)
    y = bullet(c, "Architecture", "Built modular NestJS services on hexagonal architecture and a configurable onboarding module that internal products reuse without project-specific rewrites.", y, body)
    y = bullet(c, "Reliability and security", "Built Temporal workflows that preserve state after failures. Implemented OAuth 2.0 with PKCE, JWT SSO, and RBAC and ABAC authorization.", y, body)
    y = bullet(c, "Planning", "Built a project-planning engine with directed acyclic graphs and the critical path method to calculate dependencies and schedules.", y, body)
    y = bullet(c, "Post-quantum systems", "Built a Geth fork around SLH-DSA signatures, changing the transaction envelope, mempool, propagation path, and EVM handling for larger signature payloads.", y, body)
    y = bullet(c, "Performance", "Cut signature verification from 30 ms to 3 ms through compiler-level optimization and increased block throughput fivefold.", y, body)

    y -= 2
    y = employer(c, "Ethereum Clients", "Open Source Contributor", "Remote", "06/2025 - Present", y)
    y = bullet(c, "Client contributions", "Earned 10+ merged contributions across go-ethereum, Lodestar, lodestar-z, and the e2store format specification, covering execution and consensus clients, p2p networking, history expiry, and RPC APIs.", y, body)
    y = bullet(c, "Protocol work", "Implemented EIP-7954 in go-ethereum and validated it against execution-specs state tests. Added .ere support, Hoodi pruning points, and transaction RPC metadata.", y, body)
    y = bullet(c, "Draft work", "Drafted EIP-8141, native account abstraction, to understand the implementation cost for Ethereum client teams.", y, body)

    y -= 2
    y = employer(c, "National Engineering College / Tech Summits", "Visiting Mentor and Speaker", "India", "01/2024 - Present", y)
    y = bullet(c, "Teaching and speaking", "Designed a three-credit backend and blockchain course for 50+ students and delivered workshops to 500+ attendees on EVM internals, consensus, and distributed systems.", y, body)

    y = heading(c, "EDUCATION", y)
    y = para(c, '<b>Bachelor of Engineering in Computer Science and Engineering</b> • Anna University - National Engineering College, India<br/>9.1/10 CGPA, graduated with honors, top 5% of the cohort.', y, body) - 4
    y = heading(c, "SKILLS", y)
    y = para(c, '<b>AI product delivery:</b> LLM productionization, workflow customization, guardrails, policy gates, customer discovery, technical demos<br/><b>Protocol and infrastructure:</b> Go, go-ethereum internals, EVM, devp2p, era/e2store, Ethereum clients, SLH-DSA<br/><b>Backend and reliability:</b> TypeScript, NestJS, Temporal, GraphQL, MongoDB, TypeORM, hexagonal architecture, OAuth 2.0/PKCE, JWT SSO, RBAC/ABAC', y, body)
    if y < 24:
        raise RuntimeError(f"Resume content overflowed the page: {y:.1f} points remain")
    c.save()


if __name__ == "__main__":
    main()
