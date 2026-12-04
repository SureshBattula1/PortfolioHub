#!/usr/bin/env python3
"""Build BigBridz demo deck with layout safe for scaling across screen sizes."""

from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Inches, Pt

ROOT = Path(__file__).resolve().parent
LOGO = ROOT / "assets" / "logo.jpg"
OUT = ROOT / "BigBridz_School_Management_Demo_Responsive.pptx"

NAVY = RGBColor(0x0F, 0x2F, 0x70)
BLUE = RGBColor(0x1E, 0x4D, 0xB7)
ORANGE = RGBColor(0xF0, 0x7A, 0x1A)
SLATE = RGBColor(0x33, 0x41, 0x55)
BG = RGBColor(0xF8, 0xFA, 0xFC)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
MUTED = RGBColor(0x93, 0xC5, 0xFD)
FOOTER_TXT = RGBColor(0xBF, 0xDB, 0xFE)
RED = RGBColor(0xB9, 0x1C, 0x1C)
GREEN = RGBColor(0x15, 0x80, 0x3D)

TOTAL = 18
# Safe layout grid (inches) on 13.333" x 7.5" slide
MARGIN = 0.45
HEADER_H = 1.05
ACCENT_H = 0.05
FOOTER_H = 0.42
CONTENT_TOP = HEADER_H + ACCENT_H + 0.12
CONTENT_BOTTOM = 7.5 - FOOTER_H - 0.08
CONTENT_H = CONTENT_BOTTOM - CONTENT_TOP
SLIDE_W = 13.333


def inch(x):
    return Inches(x)


def solid(shape, color):
    shape.fill.solid()
    shape.fill.fore_color.rgb = color
    shape.line.fill.background()


def set_para(tf, text, size=14, bold=False, color=SLATE, align=PP_ALIGN.LEFT, space_after=6):
    p = tf.paragraphs[0] if not tf.text else tf.add_paragraph()
    if not tf.text and tf.paragraphs[0].text == "":
        p = tf.paragraphs[0]
    p.text = text
    p.alignment = align
    p.space_after = Pt(space_after)
    p.font.size = Pt(size)
    p.font.bold = bold
    p.font.color.rgb = color
    p.font.name = "Calibri"


def add_paragraph(tf, text, size=12, bold=False, color=SLATE, align=PP_ALIGN.LEFT, space_after=4, bullet=False):
    p = tf.add_paragraph()
    p.text = text
    p.level = 0 if bullet else 0
    if bullet:
        p.level = 0
    p.alignment = align
    p.space_after = Pt(space_after)
    p.font.size = Pt(size)
    p.font.bold = bold
    p.font.color.rgb = color
    p.font.name = "Calibri"
    return p


def text_box(slide, left, top, width, height, valign=MSO_ANCHOR.TOP):
    tb = slide.shapes.add_textbox(inch(left), inch(top), inch(width), inch(height))
    tb.text_frame.word_wrap = True
    tb.text_frame.vertical_anchor = valign
    return tb.text_frame


def rect(slide, left, top, width, height, color):
    s = slide.shapes.add_shape(1, inch(left), inch(top), inch(width), inch(height))
    solid(s, color)
    return s


def round_card(slide, left, top, width, height, head, body, head_color):
    card_h = height
    head_h = min(0.42, card_h * 0.22)
    rect(slide, left, top, width, card_h, WHITE)
    rect(slide, left, top, width, head_h, head_color)
    tf = text_box(slide, left + 0.08, top + 0.06, width - 0.16, head_h - 0.08)
    set_para(tf, head, size=12, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
    tf = text_box(slide, left + 0.1, top + head_h + 0.06, width - 0.2, card_h - head_h - 0.1)
    set_para(tf, body, size=11, color=SLATE)


def slide_bg(slide):
    rect(slide, 0, 0, SLIDE_W, 7.5, BG)


def add_chrome(slide, title, subtitle, num):
    slide_bg(slide)
    rect(slide, 0, 0, SLIDE_W, HEADER_H, NAVY)
    rect(slide, 0, HEADER_H, SLIDE_W, ACCENT_H, ORANGE)
    rect(slide, 0, 7.5 - FOOTER_H, SLIDE_W, FOOTER_H, NAVY)

    if LOGO.exists():
        slide.shapes.add_picture(str(LOGO), inch(0.35), inch(0.22), height=inch(0.55))
    tf = text_box(slide, 2.0, 0.2, 9.5, 0.45)
    set_para(tf, title, size=22, bold=True, color=WHITE)
    tf = text_box(slide, 2.0, 0.62, 9.5, 0.32)
    set_para(tf, subtitle, size=12, color=MUTED)

    if LOGO.exists():
        slide.shapes.add_picture(str(LOGO), inch(0.25), inch(7.5 - FOOTER_H + 0.08), height=inch(0.26))
    tf = text_box(slide, 1.0, 7.5 - FOOTER_H + 0.1, 9.5, 0.28)
    set_para(tf, "BigBridz  |  School Management System  |  Explained Demo", size=10, color=FOOTER_TXT)
    tf = text_box(slide, 11.6, 7.5 - FOOTER_H + 0.1, 1.2, 0.28)
    set_para(tf, f"{num} / {TOTAL}", size=10, color=WHITE, align=PP_ALIGN.RIGHT)


def build(prs):
    blank = prs.slide_layouts[6]

    # --- Slide 1: Title ---
    s = prs.slides.add_slide(blank)
    rect(s, 0, 0, SLIDE_W, 7.5, NAVY)
    rect(s, 0, 5.8, SLIDE_W, 1.7, BLUE)
    rect(s, 0, 6.9, SLIDE_W, 0.6, ORANGE)
    if LOGO.exists():
        s.shapes.add_picture(str(LOGO), inch(4.8), inch(1.4), height=inch(1.0))
    tf = text_box(s, 1.5, 2.6, 10.3, 0.9, MSO_ANCHOR.MIDDLE)
    set_para(tf, "School Management System", size=36, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
    tf = text_box(s, 2, 3.5, 9.3, 0.5)
    set_para(tf, "How the product works — explained end to end", size=18, color=MUTED, align=PP_ALIGN.CENTER)
    tf = text_box(s, 3.5, 4.2, 6.3, 0.4)
    set_para(tf, "Multi-Branch  •  EDU ERP", size=14, color=WHITE, align=PP_ALIGN.CENTER)
    tf = text_box(s, 4, 5.0, 5.3, 0.4)
    set_para(tf, "BigBridz Pvt Ltd", size=16, color=WHITE, align=PP_ALIGN.CENTER)
    add_chrome_footer_only(s, 1)

    # --- Slide 2 ---
    s = prs.slides.add_slide(blank)
    add_chrome(s, "What is BigBridz?", "A simple explanation of the product", 2)
    y = CONTENT_TOP
    rect(s, MARGIN, y, SLIDE_W - 2 * MARGIN, 1.05, WHITE)
    tf = text_box(s, MARGIN + 0.15, y + 0.1, SLIDE_W - 2 * MARGIN - 0.3, 0.9)
    set_para(
        tf,
        "BigBridz is a school ERP that connects academics, fees, transport, library, and parent communication in one place. "
        "Instead of separate tools for attendance, homework, holidays, and fee collection, school staff work in one system with clear roles.",
        size=13,
    )
    y2 = y + 1.2
    gw = (SLIDE_W - 2 * MARGIN - 0.35) / 2
    gh = (CONTENT_H - 1.2 - 0.2) / 2
    cards = [
        ("For School Admins", "Manage branches, users, fees, promotions, and reports from one dashboard.", BLUE),
        ("For Teachers", "Mark attendance, assign homework, enter exam marks, and share class updates.", ORANGE),
        ("For Operations", "Run transport, library, ID cards, holidays, events, and leave approvals.", BLUE),
        ("For Parents/Students", "Receive SMS/WhatsApp alerts, fee statements, progress cards, and holiday notices.", ORANGE),
    ]
    for i, (head, body, col) in enumerate(cards):
        row, col_i = divmod(i, 2)
        round_card(
            s,
            MARGIN + col_i * (gw + 0.15),
            y2 + row * (gh + 0.12),
            gw,
            gh,
            head,
            body,
            col,
        )

    # --- Slide 3 ---
    s = prs.slides.add_slide(blank)
    add_chrome(s, "Why schools need this", "The problem we solve — explained", 3)
    cw = (SLIDE_W - 2 * MARGIN - 0.25) / 2
    ch = CONTENT_H
    for idx, (title, color, items) in enumerate(
        [
            ("Without BigBridz", RED, [
                "Attendance in one sheet, fees in another, exams in another.",
                "Homework and holiday notices sent manually on WhatsApp groups.",
                "Staff waste time searching student data across files.",
                "Branch transfers and promotions are error-prone.",
                "Parents get late or inconsistent updates.",
                "No clear audit of who changed what.",
            ]),
            ("With BigBridz", GREEN, [
                "One student record drives attendance, fees, exams, transport, library.",
                "Homework, holiday alerts, and fee reminders from the same platform.",
                "Global search finds people and records instantly.",
                "Promotions and branch transfers follow a controlled workflow.",
                "Timely SMS / WhatsApp and in-app notifications to parents.",
                "Roles + audit logs keep every action accountable.",
            ]),
        ]
    ):
        lx = MARGIN + idx * (cw + 0.25)
        rect(s, lx, CONTENT_TOP, cw, ch, WHITE)
        tf = text_box(s, lx + 0.15, CONTENT_TOP + 0.12, cw - 0.3, 0.35)
        set_para(tf, title, size=16, bold=True, color=color)
        tf = text_box(s, lx + 0.2, CONTENT_TOP + 0.5, cw - 0.35, ch - 0.6)
        set_para(tf, items[0], size=11)
        for item in items[1:]:
            add_paragraph(tf, f"• {item}", size=11)

    # --- Slide 4 ---
    s = prs.slides.add_slide(blank)
    add_chrome(s, "How the system works", "Architecture explained in plain language", 4)
    tf = text_box(s, MARGIN, CONTENT_TOP, SLIDE_W - 2 * MARGIN, 0.55)
    set_para(
        tf,
        "Users open the Angular web app. The app calls the Laravel API with secure login tokens. "
        "Data is saved branch-wise; messages go out through SMS/WhatsApp gateways.",
        size=12,
    )
    steps = [
        ("1. Login", "Staff sign in. The system loads their role and allowed modules only."),
        ("2. Work in UI", "Angular screens for students, fees, homework, transport, etc."),
        ("3. API validates", "Laravel checks permissions, branch scope, and business rules."),
        ("4. Save & notify", "Data is stored; alerts go to notification center / SMS / WhatsApp."),
    ]
    sw = (SLIDE_W - 2 * MARGIN - 0.45) / 4
    sh = CONTENT_H - 0.65
    for i, (t, b) in enumerate(steps):
        lx = MARGIN + i * (sw + 0.15)
        rect(s, lx, CONTENT_TOP + 0.62, sw, sh, WHITE)
        rect(s, lx, CONTENT_TOP + 0.62, sw, 0.06, ORANGE)
        tf = text_box(s, lx + 0.08, CONTENT_TOP + 0.75, sw - 0.16, 0.35)
        set_para(tf, t, size=12, bold=True, color=NAVY, align=PP_ALIGN.CENTER)
        tf = text_box(s, lx + 0.08, CONTENT_TOP + 1.1, sw - 0.16, sh - 0.55)
        set_para(tf, b, size=10, align=PP_ALIGN.CENTER)

    # --- Slide 5 ---
    s = prs.slides.add_slide(blank)
    add_chrome(s, "What the product covers", "All major modules — what each one is for", 5)
    modules = [
        ("People & Setup", "Branches, grades, sections, subjects, students, teachers, and groups.", NAVY),
        ("Daily Academics", "Attendance, homework, timetable, exams, and promotions.", BLUE),
        ("Money & Records", "Fee types, dues, collection, invoices, accounts, and PDF statements.", ORANGE),
        ("Parent Reach", "Holidays, events, leaves, in-app alerts, SMS, and WhatsApp.", ORANGE),
        ("Campus Ops", "Transport, library, and ID cards on campus.", BLUE),
        ("Control Center", "Dashboard, imports, global search, roles, permissions, and audit.", NAVY),
    ]
    gw, gh = (SLIDE_W - 2 * MARGIN - 0.3) / 3, (CONTENT_H - 0.15) / 2
    for i, (head, body, col) in enumerate(modules):
        row, ci = divmod(i, 3)
        round_card(s, MARGIN + ci * (gw + 0.15), CONTENT_TOP + row * (gh + 0.12), gw, gh, head, body, col)

    # --- Slide 6 ---
    s = prs.slides.add_slide(blank)
    add_chrome(s, "Student journey explained", "From admission to promotion — one continuous flow", 6)
    tf = text_box(s, MARGIN, CONTENT_TOP, SLIDE_W - 2 * MARGIN, 0.45)
    set_para(tf, "Every student follows the same lifecycle. BigBridz keeps that journey connected so staff never re-enter the same data.", size=12)
    flow = [
        ("Admit", "Application captured into enrolled student profile."),
        ("Place", "Assigned grade, section, groups, and ID card."),
        ("Engage", "Attendance, homework, timetable, leaves, events."),
        ("Assess", "Exam schedules, marks, progress-card PDF."),
        ("Promote", "Preview promotion, fees handled, then applied."),
    ]
    fw = (SLIDE_W - 2 * MARGIN - 0.6) / 5
    for i, (t, b) in enumerate(flow):
        lx = MARGIN + i * (fw + 0.12)
        rect(s, lx, CONTENT_TOP + 0.55, fw, CONTENT_H - 0.65, WHITE)
        tf = text_box(s, lx + 0.05, CONTENT_TOP + 0.65, fw - 0.1, 0.3)
        set_para(tf, t, size=11, bold=True, color=BLUE, align=PP_ALIGN.CENTER)
        tf = text_box(s, lx + 0.05, CONTENT_TOP + 0.95, fw - 0.1, CONTENT_H - 1.1)
        set_para(tf, b, size=9, align=PP_ALIGN.CENTER)

    # --- Slide 7 ---
    s = prs.slides.add_slide(blank)
    add_chrome(s, "Homework / Assignments explained", "How teachers assign work and track completion", 7)
    rect(s, MARGIN, CONTENT_TOP, SLIDE_W - 2 * MARGIN, 0.85, WHITE)
    tf = text_box(s, MARGIN + 0.12, CONTENT_TOP + 0.1, SLIDE_W - 2 * MARGIN - 0.24, 0.7)
    set_para(
        tf,
        "Teachers create an assignment, choose class/section/group recipients, and students submit work into the same record.",
        size=12,
    )
    steps7 = [
        ("1. Create", "Title, subject, due date, instructions."),
        ("2. Target", "Preview eligible students."),
        ("3. Publish", "Assignment appears for selected students."),
        ("4. Submit", "Students upload their submission."),
        ("5. Review", "Teacher tracks completion status."),
    ]
    sw = (SLIDE_W - 2 * MARGIN - 0.6) / 5
    for i, (t, b) in enumerate(steps7):
        lx = MARGIN + i * (sw + 0.12)
        top = CONTENT_TOP + 0.95
        h = CONTENT_H - 1.0
        rect(s, lx, top, sw, h, WHITE)
        rect(s, lx, top, sw, 0.05, ORANGE)
        tf = text_box(s, lx + 0.05, top + 0.1, sw - 0.1, 0.35)
        set_para(tf, t, size=10, bold=True, color=NAVY, align=PP_ALIGN.CENTER)
        tf = text_box(s, lx + 0.05, top + 0.45, sw - 0.1, h - 0.5)
        set_para(tf, b, size=9, align=PP_ALIGN.CENTER)

    # --- Slide 8 ---
    s = prs.slides.add_slide(blank)
    add_chrome(s, "Student Groups explained", "Why groups matter beyond class and section", 8)
    tf = text_box(s, MARGIN, CONTENT_TOP, SLIDE_W - 2 * MARGIN, 0.5)
    set_para(
        tf,
        "Classes organize academics. Groups organize sports teams, bus clusters, remedial batches, or parent communication sets.",
        size=12,
    )
    cw = (SLIDE_W - 2 * MARGIN - 0.25) / 2
    ch = CONTENT_H - 0.55
    for idx, (title, color, items) in enumerate(
        [
            ("How groups work", BLUE, [
                "Create a named group (e.g. Grade 8 Science Club).",
                "Add or remove student members anytime.",
                "View membership in one screen.",
                "Reuse the same group across modules.",
            ]),
            ("Why groups help", ORANGE, [
                "Send homework only to that group.",
                "Target SMS / WhatsApp to group parents.",
                "Use groups for event or holiday alerts.",
                "Avoid re-selecting students every time.",
            ]),
        ]
    ):
        lx = MARGIN + idx * (cw + 0.25)
        rect(s, lx, CONTENT_TOP + 0.55, cw, ch, WHITE)
        tf = text_box(s, lx + 0.15, CONTENT_TOP + 0.65, cw - 0.3, 0.3)
        set_para(tf, title, size=14, bold=True, color=color)
        tf = text_box(s, lx + 0.2, CONTENT_TOP + 1.0, cw - 0.35, ch - 0.55)
        set_para(tf, "• " + items[0], size=11)
        for item in items[1:]:
            add_paragraph(tf, f"• {item}", size=11)

    # --- Slide 9 ---
    s = prs.slides.add_slide(blank)
    add_chrome(s, "Attendance & Timetable explained", "Daily school rhythm", 9)
    cw = (SLIDE_W - 2 * MARGIN - 0.25) / 2
    cols9 = [
        ("Attendance", BLUE, "Teachers or admins mark attendance by date/class. Dashboard shows trends. Parents can be notified when a student is absent."),
        ("Timetable", ORANGE, "Define periods and subject slots per class/section. Teachers see what to teach and when. Changes apply for the whole branch."),
    ]
    for i, (head, col, body) in enumerate(cols9):
        round_card(s, MARGIN + i * (cw + 0.25), CONTENT_TOP, cw, CONTENT_H, head, body, col)

    # --- Slide 10 ---
    s = prs.slides.add_slide(blank)
    add_chrome(s, "Holidays, Events & Leaves explained", "How calendar alerts keep the school aligned", 10)
    tf = text_box(s, MARGIN, CONTENT_TOP, SLIDE_W - 2 * MARGIN, 0.4)
    set_para(tf, "Manage calendar communication so parents and staff are not surprised by closures, celebrations, or absences.", size=12)
    gw = (SLIDE_W - 2 * MARGIN - 0.3) / 3
    gh = CONTENT_H - 0.45
    mod10 = [
        ("Holiday Alerts", "Create holidays, publish to branch, notify parents via SMS/WhatsApp or in-app.", NAVY),
        ("Events", "Plan programs and activities; communicate details on time.", BLUE),
        ("Leaves", "Request/approve leave; history stays on the person for attendance.", ORANGE),
    ]
    for i, (h, b, c) in enumerate(mod10):
        round_card(s, MARGIN + i * (gw + 0.15), CONTENT_TOP + 0.48, gw, gh, h, b, c)

    # --- Slide 11 ---
    s = prs.slides.add_slide(blank)
    add_chrome(s, "Communications explained", "In-app notifications + SMS + WhatsApp in one hub", 11)
    rect(s, MARGIN, CONTENT_TOP, SLIDE_W - 2 * MARGIN, 0.65, WHITE)
    tf = text_box(s, MARGIN + 0.12, CONTENT_TOP + 0.1, SLIDE_W - 2 * MARGIN - 0.24, 0.5)
    set_para(tf, "Create a message once, choose the audience, preview it, deliver through the right channel, and track delivery.", size=12)
    comm = [
        ("In-app Notification Center", "Alerts inside the product; compose for roles or users.", BLUE),
        ("Campaigns", "Reusable campaigns for fees, exams, announcements.", ORANGE),
        ("Bulk SMS", "Gateway + templates with #tags#; preview then send.", NAVY),
        ("WhatsApp Bulk", "Twilio WhatsApp with queue logs, resend, webhooks.", BLUE),
    ]
    gw, gh = (SLIDE_W - 2 * MARGIN - 0.15) / 2, (CONTENT_H - 0.75) / 2
    for i, (h, b, c) in enumerate(comm):
        row, ci = divmod(i, 2)
        round_card(s, MARGIN + ci * (gw + 0.15), CONTENT_TOP + 0.72 + row * (gh + 0.1), gw, gh, h, b, c)

    # --- Slide 12 & 13 steps (same layout) ---
    def steps_slide(num, title, sub, intro, steps_list):
        s = prs.slides.add_slide(blank)
        add_chrome(s, title, sub, num)
        if intro:
            tf = text_box(s, MARGIN, CONTENT_TOP, SLIDE_W - 2 * MARGIN, 0.42)
            set_para(tf, intro, size=12)
            top = CONTENT_TOP + 0.48
            h = CONTENT_H - 0.52
        else:
            top = CONTENT_TOP
            h = CONTENT_H
        sw = (SLIDE_W - 2 * MARGIN - 0.6) / 5
        for i, (t, b) in enumerate(steps_list):
            lx = MARGIN + i * (sw + 0.12)
            rect(s, lx, top, sw, h, WHITE)
            rect(s, lx, top, sw, 0.05, ORANGE)
            tf = text_box(s, lx + 0.05, top + 0.12, sw - 0.1, 0.4)
            set_para(tf, t, size=10, bold=True, color=NAVY, align=PP_ALIGN.CENTER)
            tf = text_box(s, lx + 0.05, top + 0.52, sw - 0.1, h - 0.58)
            set_para(tf, b, size=9, align=PP_ALIGN.CENTER)

    steps_slide(
        12,
        "Fees & Finance explained",
        "How money moves from setup to collection",
        "Finance starts with fee definitions, then dues, payments, and reports—linked to each student profile.",
        [
            ("1. Define", "Fee types: tuition, transport, library."),
            ("2. Structure", "Amounts by grade/year/branch."),
            ("3. Due", "Outstanding dues; waive when needed."),
            ("4. Collect", "Payments, invoices, receipts."),
            ("5. Report", "Fee statement PDF and accounts."),
        ],
    )
    steps_slide(
        13,
        "Exams & Progress Cards explained",
        "Assessment flow from planning to report card",
        "",
        [
            ("1. Plan terms", "Midterm / Final for the year."),
            ("2. Schedule", "By subject, date, class."),
            ("3. Enter marks", "Per student and subject."),
            ("4. Analyze", "Results and statistics."),
            ("5. Share PDF", "Progress card for parents."),
        ],
    )

    # --- Slide 14 ---
    s = prs.slides.add_slide(blank)
    add_chrome(s, "Transport, Library & ID Cards explained", "Campus operations that support every school day", 14)
    cols14 = [
        ("Transport", ["Routes, stops, vehicles, drivers.", "Assign students to routes.", "Live boarding & tracking.", "Driver portal; transport fees."]),
        ("Library", ["Catalog, copies, shelves.", "Issue, return, renew.", "Reservations and fines.", "Stock audits; overdue reminders."]),
        ("ID Cards", ["Issue student IDs.", "Verify at desk; print PDF.", "Track scans and status.", "Students view own card."]),
    ]
    cw = (SLIDE_W - 2 * MARGIN - 0.3) / 3
    for i, (title, items) in enumerate(cols14):
        lx = MARGIN + i * (cw + 0.15)
        rect(s, lx, CONTENT_TOP, cw, CONTENT_H, WHITE)
        tf = text_box(s, lx + 0.12, CONTENT_TOP + 0.12, cw - 0.24, 0.3)
        set_para(tf, title, size=13, bold=True, color=NAVY)
        tf = text_box(s, lx + 0.15, CONTENT_TOP + 0.45, cw - 0.3, CONTENT_H - 0.55)
        set_para(tf, "• " + items[0], size=10)
        for item in items[1:]:
            add_paragraph(tf, f"• {item}", size=10)

    # --- Slide 15 ---
    s = prs.slides.add_slide(blank)
    add_chrome(s, "Security & roles explained", "Who can do what — and how the system enforces it", 15)
    tf = text_box(s, MARGIN, CONTENT_TOP, SLIDE_W - 2 * MARGIN, 0.4)
    set_para(tf, "Roles and permissions on frontend and backend keep access consistent and auditable.", size=12)
    sec = [
        ("Roles", "SuperAdmin, BranchAdmin, Teacher, Staff — modules per job.", NAVY),
        ("Permissions", "Actions like fees.collect checked before UI/API succeeds.", BLUE),
        ("Branch scope", "Users stay inside allowed branches.", ORANGE),
        ("Audit trail", "Logged actions; soft-delete and restore.", NAVY),
    ]
    gw, gh = (SLIDE_W - 2 * MARGIN - 0.15) / 2, (CONTENT_H - 0.48) / 2
    for i, (h, b, c) in enumerate(sec):
        row, ci = divmod(i, 2)
        round_card(s, MARGIN + ci * (gw + 0.15), CONTENT_TOP + 0.45 + row * (gh + 0.1), gw, gh, h, b, c)

    # --- Slide 16 ---
    s = prs.slides.add_slide(blank)
    add_chrome(s, "Complete verified capability list", "Everything included in the end-to-end demo", 16)
    caps = [
        ("Academic Core", [
            "Admissions & student profiles", "Teachers & departments", "Grades, sections, subjects",
            "Student groups", "Attendance + absentee notify", "Homework / assignments", "Timetable",
            "Exams, marks, progress cards", "Promotions with fee handling",
        ]),
        ("Finance & Ops", [
            "Fee types & structures", "Dues, collect, waive", "Invoices & accounts", "Fee statement PDF",
            "Transport + live tracking", "Driver portal", "Library catalog to fines",
            "ID card issue/verify/print", "Branch transfers",
        ]),
        ("Communication & Control", [
            "Holiday calendar + alerts", "Events & leaves", "Notification center", "Compose + campaigns",
            "Bulk SMS templates/send", "WhatsApp bulk + logs", "Dashboard & global search",
            "Imports / exports", "Roles, permissions, audit",
        ]),
    ]
    cw = (SLIDE_W - 2 * MARGIN - 0.3) / 3
    for i, (title, items) in enumerate(caps):
        lx = MARGIN + i * (cw + 0.15)
        rect(s, lx, CONTENT_TOP, cw, CONTENT_H, WHITE)
        tf = text_box(s, lx + 0.1, CONTENT_TOP + 0.1, cw - 0.2, 0.28)
        set_para(tf, title, size=11, bold=True, color=NAVY)
        tf = text_box(s, lx + 0.12, CONTENT_TOP + 0.38, cw - 0.24, CONTENT_H - 0.48)
        set_para(tf, "• " + items[0], size=8)
        for item in items[1:]:
            add_paragraph(tf, f"• {item}", size=8)

    # --- Slide 17 ---
    s = prs.slides.add_slide(blank)
    add_chrome(s, "How to present the live demo", "Speak these points while clicking through the app", 17)
    demos = [
        ("1", "Login & Dashboard — role-based landing and KPIs."),
        ("2", "Student + Group — profile and group membership."),
        ("3", "Attendance notify — mark absent; parent alert."),
        ("4", "Homework — assignment targeting for class/group."),
        ("5", "Holiday alert — calendar and parent communication."),
        ("6", "Fee collection — payment and fee statement PDF."),
        ("7", "Exam progress card — marks and download."),
        ("8", "Transport / Library / ID — one ops screen each."),
        ("9", "SMS / WhatsApp preview — template + recipients."),
        ("10", "Roles & audit — permissions and accountability."),
    ]
    lw = (SLIDE_W - 2 * MARGIN - 0.2) / 2
    lh = (CONTENT_H - 0.15) / 5
    for i, (n, txt) in enumerate(demos):
        col, row = i % 2, i // 2
        lx = MARGIN + col * (lw + 0.2)
        ly = CONTENT_TOP + row * (lh + 0.04)
        rect(s, lx, ly, lw, lh, WHITE)
        tf = text_box(s, lx + 0.08, ly + 0.06, lw - 0.16, lh - 0.1)
        set_para(tf, f"{n}. {txt}", size=10)

    # --- Slide 18 ---
    s = prs.slides.add_slide(blank)
    rect(s, 0, 0, SLIDE_W, 7.5, NAVY)
    if LOGO.exists():
        s.shapes.add_picture(str(LOGO), inch(5.0), inch(1.8), height=inch(0.95))
    tf = text_box(s, 2, 3.0, 9.3, 0.8, MSO_ANCHOR.MIDDLE)
    set_para(tf, "Thank You", size=40, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
    tf = text_box(s, 3, 3.9, 7.3, 0.4)
    set_para(tf, "Questions?  Let’s walk through the live system.", size=18, color=MUTED, align=PP_ALIGN.CENTER)
    tf = text_box(s, 3.5, 4.6, 6.3, 0.5)
    set_para(tf, "BigBridz Pvt Ltd\nSchool Management System — Explained Demo", size=14, color=WHITE, align=PP_ALIGN.CENTER)
    add_chrome_footer_only(s, 18)


def add_chrome_footer_only(slide, num):
    rect(slide, 0, 7.5 - FOOTER_H, SLIDE_W, FOOTER_H, NAVY)
    if LOGO.exists():
        slide.shapes.add_picture(str(LOGO), inch(0.25), inch(7.5 - FOOTER_H + 0.08), height=inch(0.26))
    tf = text_box(slide, 1.0, 7.5 - FOOTER_H + 0.1, 9.5, 0.28)
    set_para(tf, "BigBridz  |  School Management System  |  Explained Demo", size=10, color=FOOTER_TXT)
    tf = text_box(slide, 11.6, 7.5 - FOOTER_H + 0.1, 1.2, 0.28)
    set_para(tf, f"{num} / {TOTAL}", size=10, color=WHITE, align=PP_ALIGN.RIGHT)


def main():
    prs = Presentation()
    prs.slide_width = Inches(SLIDE_W)
    prs.slide_height = Inches(7.5)
    build(prs)
    prs.save(OUT)
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()