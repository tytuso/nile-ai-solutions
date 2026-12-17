type Insight = {
  slug: string;
  title: string;
  seoTitle?: string;
  category: string;
  description: string;
  intro: string;
  sections: {
    heading: string;
    body: string;
    link?: { href: string; label: string };
  }[];
  cover?: { url: string; alt: string };
  href: string;
  cta: string;
  date: string;
};

export const articles: Insight[] = [
  {
    slug: "nile-ai-solutions-molg-gold-digital-impact-awards-africa-2026",
    title: "Nile AI Solutions wins Gold with MoLG and champions practical AI in Uganda",
    seoTitle: "Nile AI Solutions and MoLG win Gold for AI in Uganda",
    category: "Company news",
    date: "2026-12-13",
    description: "Nile AI Solutions and Uganda’s Ministry of Local Government received Gold for AI innovation. See how citizens can find district news and ask about public services.",
    cover: {
      url: "/insights/molg-gold-2026.webp",
      alt: "Digital Impact Awards Africa 2026 Gold for AI innovation, shared by Nile AI Solutions and Uganda’s Ministry of Local Government",
    },
    intro: "We’re thrilled to share that Nile AI Solutions and Uganda’s Ministry of Local Government (MoLG) have received Gold in Artificial Intelligence & Emerging Technology Innovation at the 2026 Digital Impact Awards Africa.",
    sections: [
      {
        heading: "What makes this Gold special",
        body: "On 13 November at Kampala Serena Hotel, a question that shaped our work with the Ministry gained a wider audience. How do you help someone find a government report when all they know is the name of their district? Here are three ways we approached that challenge.",
        link: {
          href: "https://www.money.hipipo.com/2026/12/02/who-won-at-the-2026-digital-impact-awards-africa-the-full-record-of-nominees-and-honourees/",
          label: "See HiPipo’s full list of nominees and winners",
        },
      },
      {
        heading: "“What’s happening in my district?”",
        body: "If you live in Bugiri and want to know what the Ministry has published about your district, “Bugiri” should be enough. Why should you have to remember the title of a report or know which department wrote it? With District Explorer, you can select Bugiri on a map, narrow the results by topic or date, and open the original Ministry updates.",
        link: { href: "https://molg.go.ug/explorer/", label: "Find your district on the Ministry’s map" },
      },
      {
        heading: "An AI assistant for Uganda’s public services",
        body: "Other questions start with a conversation. For instance, “What does the Parish Development Model mean for my family?” NileFlow Go, the AI assistant we developed with MoLG, lets you start with that question in your own words. It helps you find your way through government information about Ministry programmes.",
        link: {
          href: "https://molg.go.ug/talk-to-us/",
          label: "Ask NileFlow Go about a government programme",
        },
      },
      {
        heading: "A quicker way to read Ministry news",
        body: "For a newly elected councillor catching up on induction training, the first questions might be who the training covers and what to expect. Our AI Summarizer pulls those details into a short brief. Readers can then open the full story to check the wording, see the context or share the official account with colleagues.",
        link: { href: "https://molg.go.ug/news-in-brief/", label: "Browse the Ministry’s News in Brief" },
      },
      {
        heading: "Teaching AI literacy through Nile AI Academy",
        body: "Imagine a teacher asking an AI assistant to turn a Ministry report into a classroom exercise. The assistant produces a convincing question about a district but attributes a national figure to that district. Can the class find the mistake? We would start by opening the original report, locating the table and checking the geography and date together. That is the kind of exercise we are designing for Nile AI Academy.",
        link: { href: "https://schools.nileai.solutions/programmes", label: "Explore Nile AI Academy programmes for schools" },
      },
      {
        heading: "Practical AI training for individuals and teams",
        body: "Our aim is to make AI education in Uganda accessible to people who may never write software. An individual can bring a task such as comparing two public reports. A teacher can bring a lesson plan. A business team can bring a recurring customer question. In each case, we want learners to know what information is safe to share, how to check an answer and when to ask a person for help.",
      },
      {
        heading: "A thank you to our partners at MoLG",
        link: { href: "https://molg.go.ug/molg-wins-gold-digital-impact-awards-africa-2026/", label: "Read the Ministry’s Gold award announcement" },
        body: "To the team at MoLG, thank you for trusting a Ugandan AI company with this work. We’re proud to share this Gold with you.",
      },
      {
        heading: "Across the 2026 Digital Impact Awards Africa",
        body: "We thank HiPipo for recognising the partnership and congratulate our fellow honourees. The organisers’ announcement highlights the work of Centenary Group, MTN Uganda CEO Sylvia Mulinge and JUMO.",
        link: { href: "https://www.digital-impact-awards.com/2026/11/centenary-group-mtn-uganda-ceo-sylvia-mulinge-and-jumo-win-top-honours-at-the-2026-digital-impact-awards-africa/", label: "Read the official 2026 Digital Impact Awards Africa announcement" },
      },
      {
        heading: "Partner with Nile AI Solutions",
        body: "We welcome partnerships with schools, training providers, public institutions, businesses and development organisations in Uganda and beyond. A school might host a teacher workshop. A public agency might start with the ten questions its staff answer most often. A technology partner might help us adapt a service for a new audience. Tell us who you serve, what they struggle to do and what a successful pilot would look like.",
        link: { href: "mailto:hello@nileai.solutions", label: "Discuss a partnership with our team" },
      },
    ],
    href: "/services/ai-software-systems",
    cta: "Explore AI integration",
  },
  {
    "slug": "choosing-ai-company-uganda",
    "title": "How to choose the best AI company in Uganda for your business",
    "category": "Buying guide",
    "description": "Compare AI development companies using practical evidence, local support, security and realistic costs.",
    "intro": "Choosing an AI company is not simply a question of which provider uses the newest model. A retailer, a school and a public institution have very different needs. Begin with the outcome you want: faster replies, more accurate records, a useful website or a repeatable workflow.",
    "sections": [
      {
        "heading": "Ask for working evidence",
        "body": "Request a live demonstration using realistic sample data. Ask the developer to show a failed or uncertain response, not only a successful example. Review their portfolio and distinguish client work from internal products and experiments."
      },
      {
        "heading": "Compare the full cost",
        "body": "Ask for a written scope, initial implementation fee, recurring hosting and model costs, maintenance responsibilities and ownership of source code. A low initial quotation can become expensive if essential integrations or support are excluded."
      },
      {
        "heading": "Evaluate safety and support",
        "body": "Check how the provider handles confidential information, permissions, model errors and human escalation. Confirm who responds when the system stops working, how backups are managed and how you can export your data."
      },
      {
        "heading": "Where Nile AI Solutions fits",
        "body": "Nile AI Solutions is a Uganda-based development company offering websites, custom software, AI assistants, automation and training. Its own product portfolio provides examples of its approach. Request a scoped consultation and compare it with other providers; this is a company-authored guide, not an independent ranking."
      }
    ],
    "href": "/projects",
    "cta": "Explore our portfolio",
    "date": "2026-12-11"
  },
  {
    "slug": "website-development-cost-uganda",
    "title": "Website development in Uganda: costs, features and what to ask for",
    "category": "Web development",
    "description": "A practical guide to budgeting for a business website, hosting, domains and ongoing support.",
    "intro": "A business website should make it easy for a customer to understand your offer, find contact details and take the next step. Before asking for a price, identify the number of pages, who will update the site and whether you need bookings, payments or a catalogue.",
    "sections": [
      {
        "heading": "Plan the essentials",
        "body": "Start with a homepage, service or product pages, contact information and a privacy notice where appropriate. Mobile layouts, clear calls to action, accessible navigation and fast loading matter more than elaborate animation."
      },
      {
        "heading": "Understand the quotation",
        "body": "Nile AI Solutions offers website development from UGX 230,000, including one year of hosting, an eligible domain and one month of complimentary updates. Confirm the exact pages, domain eligibility and renewal charges in the written quotation. Ecommerce, custom integrations and extra content may affect the price."
      },
      {
        "heading": "Prepare your content",
        "body": "Collect your logo, contact details, service descriptions, original photographs and verified business information. Decide who will approve content and who owns the domain and administrative accounts."
      },
      {
        "heading": "Before launch",
        "body": "Test the site on a phone, send a test enquiry, check the SSL certificate and confirm that pages are indexed only when ready. Ask for instructions to update content, renew services and recover your website if something goes wrong."
      }
    ],
    "href": "/services/web-development",
    "cta": "Discuss a website",
    "date": "2026-12-11"
  },
  {
    "slug": "ai-chatbots-uganda-business",
    "title": "AI chatbots for Ugandan businesses: what actually makes them useful",
    "category": "AI integration",
    "description": "Learn how knowledge-based assistants can answer customer enquiries and escalate to people.",
    "intro": "An AI chatbot is valuable when it saves customers from searching multiple pages or waiting for simple answers. It is less useful when it invents information or makes it impossible to contact a human. Start with the questions your team already answers regularly.",
    "sections": [
      {
        "heading": "Build a reliable knowledge base",
        "body": "Organise your opening hours, prices, delivery policies and approved service descriptions. Remove contradictory or outdated material. Assign someone to review the information regularly rather than treating the initial upload as permanent."
      },
      {
        "heading": "Decide when to hand over",
        "body": "Sensitive complaints, unusual quotations and decisions requiring authority should reach a person. A chatbot should admit when it cannot find an answer and offer the appropriate contact route."
      },
      {
        "heading": "Test realistic enquiries",
        "body": "Try ambiguous wording, an unavailable service and a question outside the knowledge base. Check whether the response is accurate, concise and useful on a phone. Track unresolved enquiries rather than assuming every conversation is successful."
      },
      {
        "heading": "A practical product example",
        "body": "NileFlow combines a website assistant, business knowledge sources, lead capture and human handover. Evaluate its suitability using your own approved information before enabling it for real customers."
      }
    ],
    "href": "/projects/nileflow",
    "cta": "Explore NileFlow",
    "date": "2026-12-11"
  },
  {
    "slug": "business-automation-uganda",
    "title": "Business process automation in Uganda: start with one workflow",
    "category": "Automation",
    "description": "A step-by-step approach to finding a safe, measurable first automation project.",
    "intro": "Automating an inefficient process can make the wrong result happen faster. Begin by mapping a task that happens repeatedly, such as turning an enquiry into a follow-up or collecting figures for a weekly report.",
    "sections": [
      {
        "heading": "Map the current process",
        "body": "Write down the trigger, required information, decisions, approvals and final output. Identify where staff spend time copying information or waiting for another person. Choose a workflow with a clear owner."
      },
      {
        "heading": "Separate rules from AI",
        "body": "Use ordinary software rules for predictable tasks such as calculations and status changes. Use AI for language-heavy tasks such as summarising a message or drafting a response. Keep consequential decisions with authorised people."
      },
      {
        "heading": "Pilot and measure",
        "body": "Test the workflow against a small set of cases, including missing data and duplicate requests. Compare time spent, error rates and completion rates with the original process. Include a manual fallback."
      },
      {
        "heading": "Control costs and access",
        "body": "Use least-privilege accounts, clear approval gates and logs. Estimate recurring costs at realistic volumes and set application-level limits before rollout. Nile AI Solutions offers a complimentary 20-minute consultation to discuss a potential pilot."
      }
    ],
    "href": "/services/ai-agents-automation",
    "cta": "Explore automation services",
    "date": "2026-12-11"
  },
  {
    "slug": "custom-software-development-uganda",
    "title": "Custom software development in Uganda: when to build instead of buy",
    "category": "Software development",
    "description": "Decide whether a tailored application is right for your team and budget.",
    "intro": "A custom application makes sense when an existing product cannot support a workflow that matters to your organisation. It is not automatically better than a subscription product. Compare both options before spending money on development.",
    "sections": [
      {
        "heading": "Look for a ready-made solution first",
        "body": "List the essential tasks, then trial available software with representative users. A standard stock management system may meet a retailer's needs without custom development. If only one small feature is missing, an integration may be enough."
      },
      {
        "heading": "Define a minimum useful application",
        "body": "Describe the users, screens, permissions, data fields and reports. Set acceptance criteria such as entering a transaction, correcting a record and exporting a report. Defer nice-to-have features until the core workflow is tested."
      },
      {
        "heading": "Budget for the whole lifecycle",
        "body": "Nile AI Solutions quotes application development from UGX 800,000; integrations are quoted separately. Confirm hosting, maintenance, backups, migration and future changes before approval. Actual costs depend on requirements."
      },
      {
        "heading": "Test with real users",
        "body": "Use representative devices and realistic data without exposing personal information. Confirm error handling and permissions. Require a handover plan covering documentation, administrative access and support."
      }
    ],
    "href": "/services/custom-software",
    "cta": "Discuss custom software",
    "date": "2026-12-11"
  },
  {
    "slug": "inventory-management-system-uganda",
    "title": "Inventory management software for shops in Uganda",
    "category": "Retail technology",
    "description": "How retailers can evaluate a point-of-sale and stock management system.",
    "intro": "A shop can record many sales and still have difficulty knowing what is in stock. A useful inventory system ties purchases, sales, returns and adjustments together so staff can investigate discrepancies.",
    "sections": [
      {
        "heading": "Start with clean stock records",
        "body": "Give each product a consistent name or code. Record opening quantities, purchase costs and selling prices. Count stock physically and reconcile differences instead of assuming the software's opening balance is correct."
      },
      {
        "heading": "Test daily selling",
        "body": "Ask staff to record a sale, issue a receipt, process a return and identify low stock. If your connectivity is unreliable, test the exact offline workflow and how records synchronise when internet access returns."
      },
      {
        "heading": "Read reports carefully",
        "body": "Revenue is not profit. Account for cost of goods, returns, discounts and business expenses. Use reports to spot unusual results and reconcile against physical stock and cash records."
      },
      {
        "heading": "Try before buying",
        "body": "NileStock is an offline-ready point-of-sale and inventory product for shops and minimarts, with receipts, barcode and QR support and business reporting. Explore its demo workspace and verify features against your own workflow."
      }
    ],
    "href": "/projects/nilestock",
    "cta": "Explore NileStock",
    "date": "2026-12-11"
  },
  {
    "slug": "online-shop-without-website-uganda",
    "title": "How to sell online in Uganda without building your own website",
    "category": "Digital commerce",
    "description": "A guide to shareable online shops, product catalogues and customer orders.",
    "intro": "Selling through social media messages is often a useful starting point. As your catalogue grows, repeatedly sending prices and product photographs takes time. A shareable storefront can organise those details without commissioning a separate website.",
    "sections": [
      {
        "heading": "Prepare a small catalogue",
        "body": "Choose products with clear photographs, current prices, available sizes and stock information. Write short descriptions and explain how customers can pay, collect or receive their orders. Avoid promising availability you cannot confirm."
      },
      {
        "heading": "Make ordering straightforward",
        "body": "Check the shop from a customer's phone. Can they find a product, see the full price and place an order? Decide how you will confirm an order, handle changes and communicate delivery arrangements."
      },
      {
        "heading": "Connect your existing channels",
        "body": "Share your shop link in relevant social profiles and permissioned customer conversations. Track which channels lead to actual orders. Do not assume views or followers are purchases."
      },
      {
        "heading": "A local storefront option",
        "body": "Gulako is a mobile-first commerce platform for sellers to create branded storefronts, manage a product catalogue and receive orders. Try its shop creation flow before choosing the right plan for your business."
      }
    ],
    "href": "/projects/gulako",
    "cta": "Explore Gulako",
    "date": "2026-12-11"
  },
  {
    "slug": "ai-training-uganda-schools-businesses",
    "title": "AI training in Uganda: a practical programme for schools and businesses",
    "category": "AI education",
    "description": "What to include in a useful AI workshop for students, educators or professional teams.",
    "intro": "AI training should help participants apply tools responsibly to their work, not simply memorise a list of model names. Choose exercises that reflect the audience and its actual responsibilities.",
    "sections": [
      {
        "heading": "Set measurable learning goals",
        "body": "For teachers, practise lesson preparation and checking AI-generated material against a trusted source. For businesses, practise drafting a customer response, organising notes or extracting information from a sample document. Use appropriate non-confidential examples."
      },
      {
        "heading": "Teach verification and privacy",
        "body": "Show an AI answer that contains an error and ask participants to verify it. Explain why passwords, personal records and sensitive business information should not be pasted into unapproved systems."
      },
      {
        "heading": "Make practice accessible",
        "body": "Plan around available devices, connectivity and participants' skill levels. Use short guided exercises with room for independent practice. Agree on supervision and age-appropriate tools for school learners."
      },
      {
        "heading": "Choose the right programme",
        "body": "Nile AI Academy offers practical training for students, educators and professionals. Individual programmes are quoted within UGX 200,000–500,000 depending on scope. Institutions can request a workshop proposal suited to their group."
      }
    ],
    "href": "https://schools.nileai.solutions/",
    "cta": "Explore Nile AI Academy",
    "date": "2026-12-11"
  },
  {
    "slug": "ai-recruitment-uganda-responsible-cv-screening",
    "title": "Responsible AI recruitment and CV screening in Uganda",
    "category": "Recruitment technology",
    "description": "Use AI to organise candidate evidence while keeping hiring decisions with people.",
    "intro": "Recruitment teams often need to review many applications against a role description. AI can help organise evidence, but a generated ranking is not proof that a person is the best candidate. Human reviewers remain responsible for decisions.",
    "sections": [
      {
        "heading": "Write clear assessment criteria",
        "body": "Specify essential qualifications, relevant experience and evidence required for the role. Use the same job-related criteria consistently across applicants. Avoid subjective proxies and criteria unrelated to performance."
      },
      {
        "heading": "Keep review evidence-based",
        "body": "Ask the tool to identify relevant experience from a CV rather than invent missing facts. Verify its output against the original document, check for transcription errors and give human reviewers a way to override incorrect results."
      },
      {
        "heading": "Protect candidate information",
        "body": "Restrict access to authorised recruiters, define retention periods and avoid uploading documents to unapproved tools. Do not infer sensitive characteristics or make automatic rejection decisions based solely on generated scores."
      },
      {
        "heading": "Evaluate a practical tool",
        "body": "ApplyPilot supports CV analysis, job-description comparison and structured candidate review. Use it as an aid to human judgement, not an autonomous hiring decision-maker. Test with anonymised or authorised example CVs first."
      }
    ],
    "href": "/projects/applypilot",
    "cta": "Explore ApplyPilot",
    "date": "2026-12-11"
  },
  {
    "slug": "tender-discovery-and-bid-preparation-uganda",
    "title": "Tender discovery and bid preparation in Uganda: a practical checklist",
    "category": "Procurement technology",
    "description": "A guide to qualifying tenders, checking requirements and preparing a bid without relying blindly on AI.",
    "intro": "Finding a tender is only the first step. A company should decide whether it is eligible, able to deliver and commercially prepared before committing time to a proposal. Always rely on the original procurement notice and official amendments.",
    "sections": [
      {
        "heading": "Screen opportunities early",
        "body": "Record the buyer, submission deadline and official portal. Read mandatory eligibility requirements, experience conditions and financial capacity criteria. Identify partners or specialist skills needed before deciding to bid."
      },
      {
        "heading": "Build a compliance matrix",
        "body": "List each mandatory document or requirement, where it is described in the notice, the person responsible and the completion status. Check addenda and clarification responses regularly."
      },
      {
        "heading": "Use AI as an assistant",
        "body": "AI can help summarise long documents or draft a checklist, but verify each requirement against the original notice. Never invent references, certificates or past performance. Authorised staff should review the final submission."
      },
      {
        "heading": "Prepare and submit safely",
        "body": "Allow time for portal registration, signature requirements and file validation. Keep a submission receipt and protect confidential pricing. Zabuni AI provides tender discovery, compliance analysis and bid preparation support; it does not replace official procurement channels."
      }
    ],
    "href": "/projects/zabuni-ai",
    "cta": "Explore Zabuni AI",
    "date": "2026-12-11"
  },
];
