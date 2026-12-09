// Sample data only. Every patient, number and message below is fictional.
window.DEMO = {
  clinic: { name: "Nambour Dental (sample)", dentist: "Dr Hector Shin", manager: "Grace (practice manager)" },
  patient: {
    name: "Margaret Ellis", initials: "ME", age: 54, dob: "14/03/1972", fileNo: "10482",
    appt: "Thu 10 Dec, 10:00", apptType: "Check-up and clean", fund: "Extras cover (sample fund)",
    email: "m.ellis@example.com", phone: "0400 000 000"
  },

  // Today's book for Dr Shin. Only Margaret's consult is scripted.
  today: [
    { id: "a1", time: "8:30", name: "Tom Barker", age: 29, why: "Aligner check", mins: 15, state: "done", alert: "" },
    { id: "a2", time: "8:45", name: "Oliver Grant", age: 9, why: "Child check-up", mins: 30, state: "done", alert: "" },
    { id: "a3", time: "9:15", name: "Sofia Rossi", age: 23, why: "Wisdom teeth review", mins: 30, state: "done", alert: "" },
    { id: "m", time: "10:00", name: "Margaret Ellis", age: 54, why: "Check-up and clean", mins: 45, state: "here", alert: "Amlodipine" },
    { id: "a5", time: "10:45", name: "Ji-woo Park", age: 41, why: "New patient exam", mins: 45, state: "booked", alert: "", ko: true },
    { id: "a6", time: "11:30", name: "Priya Nair", age: 47, why: "Root canal review, 36", mins: 30, state: "booked", alert: "", owes: 2150 },
    { id: "a7", time: "1:30", name: "Hannah Lee", age: 34, why: "Whitening consult", mins: 20, state: "booked", alert: "" },
    { id: "a8", time: "2:00", name: "Liam O'Connor", age: 38, why: "Review fillings 24, 25", mins: 20, state: "booked", alert: "", owes: 410 },
    { id: "a9", time: "2:30", name: "Noah Whitfield", age: 31, why: "Veneer consult", mins: 30, state: "booked", alert: "" },
    { id: "a10", time: "3:15", name: "Daniel Cho", age: 62, why: "Denture adjustment", mins: 20, state: "booked", alert: "Warfarin", ko: true }
  ],

  // The scripted consult. pick = what the assistant notices as the line comes in.
  script: [
    { who: "dr", t: "0:04", text: "Morning Margaret, come on in. How have things been since your last visit?" },
    { who: "pt", t: "0:09", text: "Mostly fine, but I've had a sharp pain on the upper right when I bite on something hard. Cold water sets it off too." },
    { who: "dr", t: "0:18", text: "How long has that been going on?" },
    { who: "pt", t: "0:21", text: "About three weeks. It goes away quickly, maybe a second or two.", pick: { tag: "History", c: "blue", text: "Upper right: sharp pain on biting, cold sensitive, 3 weeks, settles in seconds" } },
    { who: "dr", t: "0:29", text: "Any medical changes? Still on the blood pressure tablets?" },
    { who: "pt", t: "0:33", text: "Yes, just the amlodipine. Nothing new. No allergies.", pick: { tag: "Medical", c: "grey", text: "Amlodipine (hypertension). NKDA. No changes" } },
    { who: "dr", t: "0:41", text: "Okay, lean back for me. Sue, let's chart. Upper right six, there's a big old amalgam, MOD, and I can see a crack line running through the mesiolingual cusp." },
    { who: "na", t: "0:55", text: "Sixteen, MOD amalgam, cracked mesiolingual cusp. Got it.", pick: { tag: "Tooth 16", c: "amber", text: "Large MOD amalgam, crack line through mesiolingual cusp" } },
    { who: "dr", t: "1:02", text: "Bite on this for me. Now release." },
    { who: "pt", t: "1:06", text: "Ow, yes, that's it. On letting go." },
    { who: "dr", t: "1:09", text: "Positive to bite test on the release, cold test brief and normal, not tender to percussion. That's a cracked tooth, but the nerve looks healthy.", pick: { tag: "Tooth 16", c: "amber", text: "Bite test positive on release, cold normal, TTP negative: cracked cusp, vital pulp" } },
    { who: "dr", t: "1:22", text: "Lower right six has a small spot of decay on the biting surface. Lower left eight is partly through and the gum over it looks puffy." },
    { who: "na", t: "1:31", text: "Forty-six occlusal caries. Thirty-eight partially erupted, operculum inflamed.", pick: { tag: "Teeth 46, 38", c: "red", text: "46 occlusal caries. 38 partially erupted, inflamed operculum" } },
    { who: "pt", t: "1:38", text: "That wisdom tooth flares up every few months. It's been sore twice this year." },
    { who: "dr", t: "1:44", text: "Recurrent pericoronitis then. We'll take two bitewings now, and I'd like a panoramic X-ray at the surgeon's to plan the wisdom tooth.", pick: { tag: "Item 022 x2", c: "green", text: "Two bitewing radiographs taken" } },
    { who: "dr", t: "2:01", text: "Bitewings show the decay on forty-six is just into dentine, small. Gums are healthy apart from some calculus on the lower front teeth." },
    { who: "dr", t: "2:12", text: "Here's the plan. Today Sue will clean and we'll put fluoride on, and I'll fill the forty-six, a small white filling." , pick: { tag: "Today", c: "green", text: "Scale and clean, fluoride, 46 one-surface composite" } },
    { who: "dr", t: "2:24", text: "For the sixteen, the safest thing is a crown, so the crack doesn't split the tooth. Ceramic is my recommendation, gold is the other option. If we leave it, the tooth could split and might need to come out." },
    { who: "pt", t: "2:33", text: "How much are we talking? And will my fund cover any of it?" },
    { who: "dr", t: "2:37", text: "Grace will go through the numbers and the health fund estimate with you before you leave. There are payment plans too.", pick: { tag: "Plan", c: "violet", text: "16 ceramic crown with provisional. Quote and fund estimate by practice manager" } },
    { who: "dr", t: "2:46", text: "And I'll write to an oral surgeon about taking out the lower left eight." , pick: { tag: "Referral", c: "violet", text: "Oral surgeon: 38 removal, recurrent pericoronitis" } },
    { who: "pt", t: "2:52", text: "Okay. Will the crown hurt?" },
    { who: "dr", t: "2:55", text: "You'll be numb, so no. Two visits: we prepare it and fit a temporary, then the lab makes the crown and we fit it about two weeks later. Avoid chewing hard things on that side until then." },
    { who: "dr", t: "3:08", text: "Let's book you back in six months for your check-up and clean as usual.", pick: { tag: "Recall", c: "blue", text: "Recall 6 months: exam, scale and clean" } }
  ],

  // Items with codes from the Australian Schedule of Dental Services and Glossary.
  itemsToday: [
    { code: "011", desc: "Comprehensive oral examination", tooth: "", qty: 1, fee: 75 },
    { code: "022", desc: "Intraoral periapical or bitewing radiograph, per exposure", tooth: "", qty: 2, fee: 45 },
    { code: "114", desc: "Removal of calculus, first appointment", tooth: "", qty: 1, fee: 140 },
    { code: "121", desc: "Topical application of remineralisation and/or cariostatic agents, one treatment", tooth: "", qty: 1, fee: 40 },
    { code: "531", desc: "Adhesive restoration, one surface, posterior tooth, direct", tooth: "46 O", qty: 1, fee: 190 }
  ],
  plan: {
    A: { label: "Ceramic crown (recommended)", items: [
      { code: "613", desc: "Full crown, non-metallic, indirect", tooth: "16", qty: 1, fee: 1750 },
      { code: "631", desc: "Provisional (intermediate) crown", tooth: "16", qty: 1, fee: 260 }
    ], fund: 1010 },
    B: { label: "Gold crown", items: [
      { code: "618", desc: "Full crown, metallic, indirect", tooth: "16", qty: 1, fee: 1950 },
      { code: "631", desc: "Provisional (intermediate) crown", tooth: "16", qty: 1, fee: 260 }
    ], fund: 1090 }
  },

  // Tooth status for the chart, FDI numbering.
  chart: {
    16: { s: "plan", label: "Cracked mesiolingual cusp under large MOD amalgam. Vital. Plan: ceramic crown (613) with provisional (631)." },
    46: { s: "today", label: "Occlusal caries into dentine. Restored today: composite, one surface O (531)." },
    38: { s: "refer", label: "Partially erupted, inflamed operculum, recurrent pericoronitis. Referred to oral surgeon for removal." },
    26: { s: "existing", label: "Existing MO amalgam, sound." },
    36: { s: "existing", label: "Existing full crown, sound." },
    18: { s: "missing", label: "Missing (previously extracted)." },
    48: { s: "missing", label: "Missing (previously extracted)." }
  },

  board: [
    { id: 1, name: "Margaret Ellis", plan: "16 ceramic crown", total: 2010, paid: 0, status: "quote", next: "Quote sent today: waiting for signature", due: "" },
    { id: 2, name: "Tom Barker", plan: "Clear aligners, 14 months", total: 6400, paid: 3200, status: "plan", next: "Instalment 4 of 8 due 17 Dec", due: "17 Dec", inst: "3 of 8 paid" },
    { id: 3, name: "Priya Nair", plan: "Root canal 36 and crown", total: 3150, paid: 1000, status: "overdue", next: "Balance overdue 21 days: second reminder sent", due: "19 Nov" },
    { id: 4, name: "Jack Moreno", plan: "Implant 21, stage 2", total: 5200, paid: 5200, status: "paid", next: "Paid in full", due: "" },
    { id: 5, name: "Ruth Kim", plan: "Upper partial denture", total: 1850, paid: 500, status: "deposit", next: "Deposit paid, lab case due 20 Dec", due: "20 Dec" },
    { id: 6, name: "Liam O'Connor", plan: "Two fillings, 24 and 25", total: 410, paid: 0, status: "overdue", next: "Overdue 9 days: call today", due: "1 Dec" },
    { id: 7, name: "Hannah Lee", plan: "Whitening, take-home", total: 590, paid: 0, status: "quote", next: "Quote opened 3 times, not signed: chase 2 sent", due: "" },
    { id: 8, name: "Dylan Fraser", plan: "Crown 46", total: 1980, paid: 990, status: "plan", next: "Instalment 2 of 2 due 23 Dec", due: "23 Dec", inst: "1 of 2 paid" },
    { id: 9, name: "Sofia Rossi", plan: "Wisdom teeth review", total: 260, paid: 260, status: "paid", next: "Paid in full", due: "" },
    { id: 10, name: "Noah Whitfield", plan: "Veneers 11, 21", total: 3800, paid: 0, status: "quote", next: "Quote expires in 5 days", due: "" },
    { id: 11, name: "Emily Tran", plan: "Night guard", total: 650, paid: 325, status: "deposit", next: "Deposit paid, fit booked 12 Dec", due: "12 Dec" },
    { id: 12, name: "George Patel", plan: "Extraction 47 and bone graft", total: 1450, paid: 400, status: "overdue", next: "Overdue 34 days: payment plan offered", due: "29 Oct" }
  ],

  tasks: [
    { id: "t1", title: "Go through the crown quote with Margaret Ellis", why: "From Dr Shin's consult at 10:00. Quote is ready.", act: "Open quote", go: "#/manager/quote" },
    { id: "t2", from: "Wed", title: "Call Liam O'Connor about $410 overdue", why: "Two emails unanswered. Best time to call: after 4pm (from past calls).", act: "Call notes", nb: "Call notes: demo, not built yet. In the real version this logs the call and sets the next step." },
    { id: "t3", title: "Confirm Ruth Kim's denture lab case", why: "Lab said 20 Dec. No dispatch notice yet.", act: "Draft email", nb: "Lab email draft: demo, not built yet. It will write to the lab with the case number." },
    { id: "t4", title: "Approve 3 chase-up emails", why: "Hannah Lee, Noah Whitfield, Priya Nair. Drafted overnight.", act: "Review", go: "#/manager/chase" },
    { id: "t5", title: "Fill 2 gaps in tomorrow's book", why: "11:30 and 3:15 cancelled. 4 patients on the short-notice list.", act: "Fill gaps", idea: "gaps" },
    { id: "t6", title: "Send Margaret's referral letter to the oral surgeon", why: "Letter drafted by the scribe, waiting for Dr Shin's OK.", act: "Open letter", go: "#/scribe" }
  ],

  // Sample contacts. Numbers are from ACMA's ranges set aside for fiction.
  contacts: {
    ruth: { name: "Ruth Kim", rows: [["Mobile", "0491 570 156", "tel"], ["Email", "ruth.kim@example.com", "mail"]], note: "Prefers a call before 10am. Try-in Fri 11 Dec, 9:30." },
    lab: { name: "Coastline Dental Lab", rows: [["Phone", "(07) 5550 2143", "tel"], ["Email", "dispatch@example.com", "mail"], ["Case", "CL-20417, Ruth Kim, upper partial denture", ""]], note: "Ask for Mark in dispatch." },
    liam: { name: "Liam O'Connor", rows: [["Mobile", "0491 570 157", "tel"], ["Email", "liam.oconnor@example.com", "mail"]], note: "Best after 4pm. Two emails unanswered." },
    george: { name: "George Patel", rows: [["Mobile", "0491 570 158", "tel"], ["Email", "george.patel@example.com", "mail"], ["GP", "Dr L. Moore, Nambour Medical, (07) 5550 3380", "tel"]], note: "Extraction 47 booked Tue 15 Dec, 2pm." },
    a2: { name: "Composite A2", rows: [["Supplier", "Coast Dental Supplies, (07) 5550 6612", "tel"], ["Item", "Universal composite A2, 4g syringe", ""], ["Usual order", "6 syringes", ""]], note: "Ordered online last time, account NDP-1182.", order: true }
  },

  weekTasks: {
    fri: [
      { id: "w1", title: "Ruth Kim's denture try-in at 9:30", why: "Only if the lab dispatches today. Otherwise move her to next week.", act: "Lab cases", idea: "lab" },
      { id: "w2", title: "Tom Barker's instalment 4 of 8", why: "$400 by direct debit, due 17 Dec. Reminder goes out Friday on its own.", act: "Open", nb: "Payment plan detail: demo, not built yet." },
      { id: "w3", title: "Morning huddle sheet for Friday", why: "Ready at 7:30 for Dr Shin, Sue and Grace.", act: "Preview", idea: "huddle" }
    ],
    mon: [
      { id: "w4", title: "Noah Whitfield's veneer quote expires in 5 days", why: "Draft ready: offer a 10 minute call with Dr Shin.", act: "Review", go: "#/manager/chase" },
      { id: "w5", title: "Health fund pre-approval for Priya Nair's crown", why: "Letter drafted from the note. Needs Dr Shin's OK.", act: "Open", idea: "preauth" }
    ],
    later: [
      { id: "w6", title: "George Patel: payment plan offer", why: "$1,050 overdue 34 days. Offer 4 fortnightly payments on Tue 15 Dec.", act: "Open", nb: "Payment plan offer: demo, not built yet." }
    ],
    doneEarlier: [
      ["Mon", "Sent 6 recall emails for January"], ["Mon", "Booked Dylan Fraser's crown fit"], ["Tue", "Recorded Emily Tran's deposit, $325"],
      ["Tue", "Approved 2 chase-up emails"], ["Wed", "Sent Jack Moreno's receipt, paid in full"], ["Wed", "Imported November payments from the bank"]
    ]
  },

  chase: [
    { when: "Thu 10 Dec, 11:05", what: "Quote emailed with e-sign link", who: "Sent automatically after the consult", state: "done" },
    { when: "Thu 10 Dec, 11:40", what: "Opened on phone", who: "Email tracking", state: "done" },
    { when: "Sun 13 Dec, 9:00", what: "Friendly reminder email", who: "Automatic, if not signed", state: "next" },
    { when: "Thu 17 Dec, 10:00", what: "Email: \"Any questions about your crown quote?\"", who: "Automatic, if not signed", state: "" },
    { when: "Tue 22 Dec", what: "Task for Grace: phone call", who: "Added to the daily list", state: "" },
    { when: "Thu 7 Jan", what: "Quote expires, fees held until then", who: "Patient told in each message", state: "" }
  ]
};
