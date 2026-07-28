import axios from "axios";

const mockDeals = [
  {
    id: "1",
    title: "Acme Corp - Enterprise Deal",
    company: "Acme Corp",
    contact: "John Doe",
    owner: "Maya Chen",
    source: "Cold Email",
    stage: "New Signal",
    priority: "High",
    value: 150000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 30 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Meeting scheduled",
    next_step: "Send proposal",
    quick_note: "Great initial conversation",
    position: 0,
    tags: ["Enterprise", "SaaS"],
    active: true,
  },
  {
    id: "2",
    title: "TechStart - SaaS Implementation",
    company: "TechStart Inc",
    contact: "Jane Smith",
    owner: "Gautam Singh",
    source: "LinkedIn",
    stage: "Proposal / Evaluation",
    priority: "Medium",
    value: 75000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 45 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Proposal sent",
    next_step: "Follow up next week",
    quick_note: "Interested in premium features",
    position: 1,
    tags: ["SaaS", "Startup"],
    active: true,
  },
  {
    id: "3",
    title: "Global Solutions - Partnership",
    company: "Global Solutions Ltd",
    contact: "Mike Johnson",
    owner: "Ravi Patel",
    source: "Website Visitor",
    stage: "Negotiation",
    priority: "High",
    value: 250000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 15 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Contract review",
    next_step: "Legal review",
    quick_note: "Budget approved",
    position: 2,
    tags: ["Enterprise", "Partnership"],
    active: true,
  },
  {
    id: "4",
    title: "StartupX - MVP Development",
    company: "StartupX",
    contact: "Sarah Wilson",
    owner: "Maya Chen",
    source: "Referral",
    stage: "New Signal",
    priority: "Low",
    value: 50000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 60 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Initial call completed",
    next_step: "Technical review",
    quick_note: "Early stage",
    position: 3,
    tags: ["Startup", "MVP"],
    active: true,
  },
  {
    id: "5",
    title: "DataFlow - Analytics Platform",
    company: "DataFlow Inc",
    contact: "Alex Chen",
    owner: "Gautam Singh",
    source: "Outbound",
    stage: "Closed Won",
    priority: "High",
    value: 180000,
    currency: "USD",
    expected_close: new Date(
      Date.now() - 5 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Deal closed",
    next_step: "Implementation kickoff",
    quick_note: "Great partnership",
    position: 4,
    tags: ["Analytics", "Enterprise"],
    active: true,
  },
  {
    id: "6",
    title: "CloudNine - Migration Project",
    company: "CloudNine Solutions",
    contact: "Emily Davis",
    owner: "Maya Chen",
    source: "Cold Email",
    stage: "New Signal",
    priority: "High",
    value: 320000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 25 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Discovery call completed",
    next_step: "Send proposal",
    quick_note: "Looking for cloud migration partner",
    position: 5,
    tags: ["Cloud", "Migration"],
    active: true,
  },
  {
    id: "7",
    title: "FinTech Global - Trading Platform",
    company: "FinTech Global",
    contact: "Robert Chen",
    owner: "Ravi Patel",
    source: "LinkedIn",
    stage: "Proposal / Evaluation",
    priority: "High",
    value: 450000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 20 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Proposal under review",
    next_step: "Follow up on pricing",
    quick_note: "Competitive situation",
    position: 6,
    tags: ["FinTech", "Trading"],
    active: true,
  },
  {
    id: "8",
    title: "HealthTech - AI Diagnostics",
    company: "HealthTech Innovations",
    contact: "Dr. Lisa Park",
    owner: "Gautam Singh",
    source: "Referral",
    stage: "Negotiation",
    priority: "High",
    value: 280000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 10 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Contract negotiations ongoing",
    next_step: "Final terms review",
    quick_note: "Need legal approval",
    position: 7,
    tags: ["Healthcare", "AI"],
    active: true,
  },
  {
    id: "9",
    title: "EduTech - Learning Platform",
    company: "EduTech Solutions",
    contact: "Mark Thompson",
    owner: "Maya Chen",
    source: "Website Visitor",
    stage: "New Signal",
    priority: "Medium",
    value: 95000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 50 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Product demo scheduled",
    next_step: "Prepare demo environment",
    quick_note: "Education sector focus",
    position: 8,
    tags: ["Education", "EdTech"],
    active: true,
  },
  {
    id: "10",
    title: "GreenEnergy - Solar Project",
    company: "GreenEnergy Corp",
    contact: "Jennifer Green",
    owner: "Ravi Patel",
    source: "Outbound",
    stage: "Closed Won",
    priority: "High",
    value: 520000,
    currency: "USD",
    expected_close: new Date(
      Date.now() - 10 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 75 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Deal closed and implemented",
    next_step: "Customer success handoff",
    quick_note: "Great project outcome",
    position: 9,
    tags: ["Energy", "Solar"],
    active: true,
  },
  {
    id: "11",
    title: "RetailChain - POS System",
    company: "RetailChain Inc",
    contact: "David Miller",
    owner: "Gautam Singh",
    source: "Cold Email",
    stage: "Proposal / Evaluation",
    priority: "Medium",
    value: 120000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 35 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Proposal sent for review",
    next_step: "Follow up next week",
    quick_note: "Multi-location requirement",
    position: 10,
    tags: ["Retail", "POS"],
    active: true,
  },
  {
    id: "12",
    title: "LogisticsAI - Route Optimization",
    company: "LogisticsAI Solutions",
    contact: "Sarah Connor",
    owner: "Maya Chen",
    source: "LinkedIn",
    stage: "Negotiation",
    priority: "High",
    value: 380000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 12 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Contract in final review",
    next_step: "Legal team review",
    quick_note: "AI-driven logistics solution",
    position: 11,
    tags: ["Logistics", "AI"],
    active: true,
  },
  {
    id: "13",
    title: "BioTech - Research Platform",
    company: "BioTech Research",
    contact: "Dr. James Wilson",
    owner: "Ravi Patel",
    source: "Referral",
    stage: "New Signal",
    priority: "Medium",
    value: 210000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 55 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Initial consultation done",
    next_step: "Technical assessment",
    quick_note: "Research lab requirement",
    position: 12,
    tags: ["Biotech", "Research"],
    active: true,
  },
  {
    id: "15",
    title: "AgriTech - Smart Farming",
    company: "AgriTech Innovations",
    contact: "John Farmer",
    owner: "Maya Chen",
    source: "Outbound",
    stage: "Proposal / Evaluation",
    priority: "Medium",
    value: 88000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 40 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 22 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Proposal under consideration",
    next_step: "Follow up on pricing",
    quick_note: "Agriculture focus",
    position: 14,
    tags: ["Agriculture", "IoT"],
    active: true,
  },
  {
    id: "16",
    title: "SpaceTech - Satellite Data",
    company: "SpaceTech Solutions",
    contact: "Elon Martinez",
    owner: "Ravi Patel",
    source: "Cold Email",
    stage: "Negotiation",
    priority: "High",
    value: 680000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 8 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Final negotiation stage",
    next_step: "CEO approval needed",
    quick_note: "Strategic partnership",
    position: 15,
    tags: ["Space", "Satellite"],
    active: true,
  },
  {
    id: "17",
    title: "InsurTech - Claims Automation",
    company: "InsurTech Solutions",
    contact: "Robert Anderson",
    owner: "Maya Chen",
    source: "Website Visitor",
    stage: "Closed Won",
    priority: "High",
    value: 310000,
    currency: "USD",
    expected_close: new Date(
      Date.now() - 8 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 85 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Implementation in progress",
    next_step: "System integration",
    quick_note: "Great partnership",
    position: 17,
    tags: ["Insurance", "Automation"],
    active: true,
  },
  {
    id: "47",
    title: "SmartFactory - Industrial IoT",
    company: "SmartFactory Solutions",
    contact: "Thomas Mueller",
    owner: "Ravi Patel",
    source: "Outbound",
    stage: "Closed Won",
    priority: "High",
    value: 620000,
    currency: "USD",
    expected_close: new Date(
      Date.now() - 2 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Deal closed - implementation started",
    next_step: "Project kickoff",
    quick_note: "Major manufacturing client",
    position: 46,
    tags: ["Industrial", "IoT"],
    active: true,
  },
  {
    id: "18",
    title: "RealEstate - Property Management",
    company: "RealEstate Pro",
    contact: "Michael Scott",
    owner: "Ravi Patel",
    source: "Referral",
    stage: "Proposal / Evaluation",
    priority: "Medium",
    value: 145000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 32 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Proposal being reviewed",
    next_step: "Demo for stakeholders",
    quick_note: "Large property portfolio",
    position: 18,
    tags: ["Real Estate", "Property"],
    active: true,
  },
  {
    id: "19",
    title: "EdTech - Online Learning",
    company: "EdTech Global",
    contact: "Professor Smith",
    owner: "Gautam Singh",
    source: "Cold Email",
    stage: "Negotiation",
    priority: "Medium",
    value: 165000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 18 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Contract negotiation",
    next_step: "Finalize terms",
    quick_note: "University partnership",
    position: 19,
    tags: ["Education", "Online"],
    active: true,
  },
  {
    id: "20",
    title: "HRTech - Recruitment Platform",
    company: "HRTech Global",
    contact: "Sarah Lee",
    owner: "Gautam Singh",
    source: "Website Visitor",
    stage: "Closed Won",
    priority: "High",
    value: 230000,
    currency: "USD",
    expected_close: new Date(
      Date.now() - 3 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 65 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Implementation started",
    next_step: "Training session",
    quick_note: "HR process improvement",
    position: 22,
    tags: ["HR", "Recruitment"],
    active: true,
  },
  {
    id: "27",
    title: "Enterprise AI - Lead Qualification",
    company: "Enterprise AI Solutions",
    contact: "William Chen",
    owner: "Maya Chen",
    source: "Cold Email",
    stage: "Qualified",
    priority: "High",
    value: 350000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 45 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Qualified for enterprise tier",
    next_step: "Schedule discovery call",
    quick_note: "Budget approved, decision maker identified",
    position: 26,
    tags: ["Enterprise", "AI"],
    active: true,
  },
  {
    id: "28",
    title: "SmartGrid - Energy Management",
    company: "SmartGrid Technologies",
    contact: "Robert Martinez",
    owner: "Gautam Singh",
    source: "LinkedIn",
    stage: "Qualified",
    priority: "Medium",
    value: 285000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 50 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Qualified - good fit",
    next_step: "Technical assessment",
    quick_note: "Strong interest in smart grid solutions",
    position: 27,
    tags: ["Energy", "SmartGrid"],
    active: true,
  },
  {
    id: "29",
    title: "E-Commerce - Personalization Engine",
    company: "E-Commerce Solutions",
    contact: "Jennifer Lopez",
    owner: "Ravi Patel",
    source: "Website Visitor",
    stage: "Qualified",
    priority: "High",
    value: 195000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 35 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Qualified - urgent need",
    next_step: "Product demo",
    quick_note: "Competitor evaluation in progress",
    position: 28,
    tags: ["E-Commerce", "Personalization"],
    active: true,
  },
  {
    id: "30",
    title: "SupplyChain - Logistics Optimization",
    company: "SupplyChain Global",
    contact: "Mark Anderson",
    owner: "Maya Chen",
    source: "Referral",
    stage: "Qualified",
    priority: "Medium",
    value: 425000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 55 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Qualified - strategic fit",
    next_step: "Solution proposal",
    quick_note: "CEO referral, high potential",
    position: 29,
    tags: ["SupplyChain", "Logistics"],
    active: true,
  },
  {
    id: "31",
    title: "CyberSecurity - Zero Trust Implementation",
    company: "CyberDefend Inc",
    contact: "Sarah Johnson",
    owner: "Gautam Singh",
    source: "Cold Email",
    stage: "Qualified",
    priority: "High",
    value: 560000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 40 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Qualified - security priority",
    next_step: "Security assessment",
    quick_note: "Regulatory compliance requirement",
    position: 30,
    tags: ["CyberSecurity", "ZeroTrust"],
    active: true,
  },
  {
    id: "32",
    title: "Blockchain - Financial Services",
    company: "BlockFi Solutions",
    contact: "David Kim",
    owner: "Ravi Patel",
    source: "LinkedIn",
    stage: "Outreach",
    priority: "Medium",
    value: 480000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 60 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Initial outreach made",
    next_step: "Follow up call",
    quick_note: "Early stage engagement",
    position: 31,
    tags: ["Blockchain", "FinTech"],
    active: true,
  },
  {
    id: "33",
    title: "MedTech - Patient Monitoring",
    company: "MedTech Innovations",
    contact: "Dr. Emily White",
    owner: "Maya Chen",
    source: "Cold Email",
    stage: "Outreach",
    priority: "High",
    value: 320000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 65 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Outreach email sent",
    next_step: "Cold call follow up",
    quick_note: "Hospital network interest",
    position: 32,
    tags: ["MedTech", "Healthcare"],
    active: true,
  },
  {
    id: "34",
    title: "AdTech - Programmatic Advertising",
    company: "AdTech Global",
    contact: "Michael Brown",
    owner: "Gautam Singh",
    source: "LinkedIn",
    stage: "Outreach",
    priority: "Medium",
    value: 250000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 70 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "LinkedIn connection made",
    next_step: "Send introductory email",
    quick_note: "Ad agency with large portfolio",
    position: 33,
    tags: ["AdTech", "Marketing"],
    active: true,
  },
  {
    id: "35",
    title: "Robotics - Automation Solutions",
    company: "RoboTech Inc",
    contact: "James Wilson",
    owner: "Ravi Patel",
    source: "Website Visitor",
    stage: "Outreach",
    priority: "Medium",
    value: 680000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 75 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Website lead captured",
    next_step: "Initial outreach email",
    quick_note: "Manufacturing automation need",
    position: 34,
    tags: ["Robotics", "Automation"],
    active: true,
  },
  {
    id: "36",
    title: "Quantum Computing - Research Lab",
    company: "QuantumLabs",
    contact: "Dr. Alice Chen",
    owner: "Maya Chen",
    source: "Referral",
    stage: "Outreach",
    priority: "High",
    value: 890000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 80 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Intro email sent",
    next_step: "Schedule intro call",
    quick_note: "Research institution with funding",
    position: 35,
    tags: ["Quantum", "Research"],
    active: true,
  },
  {
    id: "37",
    title: "FinTech - Payment Processing",
    company: "PayFin Solutions",
    contact: "Emma Thompson",
    owner: "Gautam Singh",
    source: "Cold Email",
    stage: "Meeting Scheduled",
    priority: "High",
    value: 310000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 25 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Meeting scheduled for next week",
    next_step: "Prepare meeting materials",
    quick_note: "Payment processing upgrade needed",
    position: 36,
    tags: ["FinTech", "Payments"],
    active: true,
  },
  {
    id: "38",
    title: "Retail - Inventory Management",
    company: "RetailSmart Inc",
    contact: "Daniel Martinez",
    owner: "Ravi Patel",
    source: "LinkedIn",
    stage: "Meeting Scheduled",
    priority: "Medium",
    value: 160000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 30 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Demo meeting scheduled",
    next_step: "Product demo preparation",
    quick_note: "Multi-store inventory system",
    position: 37,
    tags: ["Retail", "Inventory"],
    active: true,
  },
  {
    id: "39",
    title: "Telecom - 5G Infrastructure",
    company: "Telecom Global",
    contact: "Karen Lee",
    owner: "Maya Chen",
    source: "Website Visitor",
    stage: "Meeting Scheduled",
    priority: "High",
    value: 720000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 20 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Initial meeting scheduled",
    next_step: "Technical team briefing",
    quick_note: "5G deployment project",
    position: 38,
    tags: ["Telecom", "5G"],
    active: true,
  },
  {
    id: "40",
    title: "EdTech - VR Learning Platform",
    company: "VR Edu Solutions",
    contact: "Professor Michael Scott",
    owner: "Gautam Singh",
    source: "Referral",
    stage: "Meeting Scheduled",
    priority: "Medium",
    value: 210000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 28 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Meeting confirmed",
    next_step: "VR demo preparation",
    quick_note: "University partnership potential",
    position: 39,
    tags: ["EdTech", "VR"],
    active: true,
  },
  {
    id: "41",
    title: "SaaS - Customer Success Platform",
    company: "SuccessCloud Inc",
    contact: "Rachel Adams",
    owner: "Ravi Patel",
    source: "Cold Email",
    stage: "Meeting Scheduled",
    priority: "High",
    value: 275000,
    currency: "USD",
    expected_close: new Date(
      Date.now() + 22 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Demo meeting scheduled",
    next_step: "Prepare demo environment",
    quick_note: "Customer retention focus",
    position: 40,
    tags: ["SaaS", "CustomerSuccess"],
    active: true,
  },
  {
    id: "42",
    title: "BI - Data Analytics Platform",
    company: "DataViz Solutions",
    contact: "Thomas Anderson",
    owner: "Maya Chen",
    source: "Cold Email",
    stage: "Closed Lost",
    priority: "Medium",
    value: 180000,
    currency: "USD",
    expected_close: new Date(
      Date.now() - 15 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 95 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Lost to competitor",
    next_step: "Archive and learn",
    quick_note: "Competitor offered better pricing",
    position: 41,
    tags: ["BI", "Analytics"],
    active: true,
  },
  {
    id: "43",
    title: "CRM - Custom Development",
    company: "CRMSolutions Inc",
    contact: "Patricia Davis",
    owner: "Gautam Singh",
    source: "LinkedIn",
    stage: "Closed Lost",
    priority: "Low",
    value: 92000,
    currency: "USD",
    expected_close: new Date(
      Date.now() - 25 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 110 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Budget not approved",
    next_step: "Re-engage next quarter",
    quick_note: "Budget constraints",
    position: 42,
    tags: ["CRM", "CustomDev"],
    active: true,
  },
  {
    id: "44",
    title: "IoT - Fleet Management",
    company: "FleetIoT Global",
    contact: "John Harper",
    owner: "Ravi Patel",
    source: "Website Visitor",
    stage: "Closed Lost",
    priority: "Medium",
    value: 340000,
    currency: "USD",
    expected_close: new Date(
      Date.now() - 30 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Implementation delays",
    next_step: "Check back in 3 months",
    quick_note: "Internal team took over",
    position: 43,
    tags: ["IoT", "Fleet"],
    active: true,
  },
  {
    id: "45",
    title: "AI - Natural Language Processing",
    company: "NLPAI Technologies",
    contact: "Dr. Samir Patel",
    owner: "Maya Chen",
    source: "Referral",
    stage: "Closed Lost",
    priority: "High",
    value: 420000,
    currency: "USD",
    expected_close: new Date(
      Date.now() - 20 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 130 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Technical incompatibility",
    next_step: "Re-engage with solution upgrade",
    quick_note: "Stack mismatch",
    position: 44,
    tags: ["AI", "NLP"],
    active: true,
  },
  {
    id: "46",
    title: "Cloud - Disaster Recovery",
    company: "CloudDR Solutions",
    contact: "Lisa Wang",
    owner: "Gautam Singh",
    source: "Cold Email",
    stage: "Closed Lost",
    priority: "Medium",
    value: 270000,
    currency: "USD",
    expected_close: new Date(
      Date.now() - 18 * 24 * 60 * 60 * 1000,
    ).toISOString(),
    created_at: new Date(Date.now() - 105 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
    signal: "Chose in-house solution",
    next_step: "Follow up with case study",
    quick_note: "Built internal solution",
    position: 45,
    tags: ["Cloud", "DisasterRecovery"],
    active: true,
  },
];

const mockStages = [
  { id: "1", name: "New Signal", position: 0, color: "violet", active: true },
  { id: "2", name: "Qualified", position: 1, color: "sky", active: true },
  { id: "3", name: "Outreach", position: 2, color: "amber", active: true },
  {
    id: "4",
    name: "Meeting Scheduled",
    position: 3,
    color: "fuchsia",
    active: true,
  },
  {
    id: "5",
    name: "Proposal / Evaluation",
    position: 4,
    color: "sky",
    active: true,
  },
  { id: "6", name: "Negotiation", position: 8, color: "rose", active: true },
  { id: "7", name: "Closed Won", position: 9, color: "green", active: true },
  { id: "8", name: "Closed Lost", position: 10, color: "zinc", active: true },
];

const mockSettings = {
  currency: "USD",
  currency_format: "full",
  date_format: "MDY",
  date_style: "relative",
  card_fields: {
    company: true,
    contact: true,
    owner: true,
    source: true,
    signal: true,
    dates: true,
    emails: true,
    tasks: true,
    age: true,
  },
  signal_display: "text_label",
  notes_label: "Notes",
  default_card_size: "expanded",
  forecast_window: "quarter",
  forecast_metrics: {
    total_value: true,
    deal_count: true,
    value_by_stage: true,
    expected_value: true,
    avg_age: true,
  },
};

// Simulate API delay
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock API functions with proper response structure
export const api = {
  get: async (url) => {
    await delay();
    console.log(`[MOCK API] GET ${url}`);

    if (url.includes("/deals")) {
      if (url.includes("/deals/")) {
        const id = url.split("/deals/")[1];
        const deal = mockDeals.find((d) => d.id === id);
        return { data: deal || null };
      }
      // Return ALL deals with the correct structure
      return { data: mockDeals };
    }

    if (url.includes("/stages")) {
      // Return stages sorted by position
      return { data: mockStages.sort((a, b) => a.position - b.position) };
    }

    if (url.includes("/settings")) {
      return { data: mockSettings };
    }

    return { data: [] };
  },

  post: async (url, data) => {
    await delay();
    console.log(`[MOCK API] POST ${url}`, data);

    if (url.includes("/deals")) {
      if (url.includes("/deals/reorder")) {
        return { data: { success: true } };
      }
      if (url.includes("/deals/seed")) {
        return { data: { success: true, count: mockDeals.length } };
      }
      const newDeal = {
        id: String(mockDeals.length + 1),
        ...data,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        position: mockDeals.length,
        active: true,
      };
      mockDeals.push(newDeal);
      return { data: newDeal };
    }

    if (url.includes("/stages")) {
      const newStage = {
        id: String(mockStages.length + 1),
        ...data,
        position: mockStages.length,
        active: true,
      };
      mockStages.push(newStage);
      return { data: newStage };
    }

    return { data: { success: true } };
  },

  patch: async (url, data) => {
    await delay();
    console.log(`[MOCK API] PATCH ${url}`, data);

    if (url.includes("/deals/")) {
      const id = url.split("/deals/")[1];
      const index = mockDeals.findIndex((d) => d.id === id);
      if (index !== -1) {
        mockDeals[index] = {
          ...mockDeals[index],
          ...data,
          updated_at: new Date().toISOString(),
        };
        return { data: mockDeals[index] };
      }
    }

    if (url.includes("/stages/")) {
      const id = url.split("/stages/")[1];
      const index = mockStages.findIndex((s) => s.id === id);
      if (index !== -1) {
        mockStages[index] = { ...mockStages[index], ...data };
        return { data: mockStages[index] };
      }
    }

    if (url.includes("/settings")) {
      Object.assign(mockSettings, data);
      return { data: mockSettings };
    }

    return { data: { success: true } };
  },

  delete: async (url) => {
    await delay();
    console.log(`[MOCK API] DELETE ${url}`);

    if (url.includes("/deals/")) {
      const id = url.split("/deals/")[1];
      const index = mockDeals.findIndex((d) => d.id === id);
      if (index !== -1) {
        mockDeals.splice(index, 1);
      }
    }

    if (url.includes("/stages/")) {
      const id = url.split("/stages/")[1];
      const index = mockStages.findIndex((s) => s.id === id);
      if (index !== -1) {
        mockStages.splice(index, 1);
      }
    }

    return { data: { success: true } };
  },
};

// API endpoints
export const API = "http://localhost:3000/api";

export const dealsApi = {
  list: async () => {
    const response = await api.get("/deals");
    console.log("[DEALS API] List response:", response.data);
    return response.data || [];
  },
  get: async (id) => {
    const response = await api.get(`/deals/${id}`);
    return response.data;
  },
  create: async (data) => {
    const response = await api.post("/deals", data);
    return response.data;
  },
  update: async (id, data) => {
    const response = await api.patch(`/deals/${id}`, data);
    return response.data;
  },
  remove: async (id) => {
    await api.delete(`/deals/${id}`);
    return { success: true };
  },
  reorder: async (items) => {
    const response = await api.post("/deals/reorder", { items });
    return response.data;
  },
  seed: async () => {
    const response = await api.post("/deals/seed");
    return response.data;
  },
};

export const stagesApi = {
  list: async () => {
    const response = await api.get("/stages");
    console.log("[STAGES API] List response:", response.data);
    return response.data || [];
  },
  create: async (data) => {
    const response = await api.post("/stages", data);
    return response.data;
  },
  update: async (id, data) => {
    const response = await api.patch(`/stages/${id}`, data);
    return response.data;
  },
  remove: async (id, fallback) => {
    await api.delete(`/stages/${id}`, { params: { fallback_stage: fallback } });
    return { success: true };
  },
  reorder: async (orderedIds) => {
    const response = await api.post("/stages/reorder", {
      ordered_ids: orderedIds,
    });
    return response.data;
  },
};

export const settingsApi = {
  get: async () => {
    const response = await api.get("/settings");
    return response.data;
  },
  update: async (data) => {
    const response = await api.patch("/settings", data);
    return response.data;
  },
};

export default {
  api,
  dealsApi,
  stagesApi,
  settingsApi,
};
