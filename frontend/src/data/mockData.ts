import { Document, QueryLog, TopUser, TopDocumentQuery, StatsOverview, ChatMessage } from '../types';

export const INITIAL_DOCUMENTS: Document[] = [];

export const TOP_QUERIES: QueryLog[] = [];

export const TOP_USERS: TopUser[] = [];

export const TOP_DOCUMENTS_BY_QUERIES: TopDocumentQuery[] = [];

export const STATS: StatsOverview = {
  documents: { count: 0, change: '0 this week' },
  collections: { count: 0, change: '0 this week' },
  chunks: { count: '0', change: '0 this week' },
  queries: { count: 0, change: '0% this week' }
};

export const INITIAL_CHAT_HISTORY: ChatMessage[] = [];

// Context answers helper depending on keywords
export function generateSearchResponse(query: string, activeDocs: string[] = []): {
  text: string;
  citations: string[];
  sources: string[];
  responseTime: string;
  tokensUsed: number;
} {
  const lowercaseQuery = query.toLowerCase();
  let text = '';
  let citations: string[] = [];
  let sources: string[] = [];
  
  if (lowercaseQuery.includes('maternity') || lowercaseQuery.includes('leave') || lowercaseQuery.includes('parental')) {
    text = `Pursuant to Section 4.2.1 of the Employee Handbook, eligible female employees are entitled to 26 weeks of maternity leave with full pay. 

Key Provisions:
• Eligible employees: All full-time female employees with at least 1 year of continuous service.
• Notification: A written notice must be submitted to HR at least 8 weeks before the expected delivery date.
• Extension: Casual leave or sick leave can be clubbed upon exhaustion with HR approval.`;
    citations = ['Employee_Handbook.pdf', 'Benefits_Overview.pdf'];
    sources = ['Page 12', 'Page 2'];
  } else if (lowercaseQuery.includes('vpn') || lowercaseQuery.includes('password') || lowercaseQuery.includes('security')) {
    text = `To reset your VPN password safely, refer to the IT Security Policies (Section 2.4). All password changes require multi-factor authentication.

Follow these steps:
1. Navigate to the internal IT self-service portal (https://ssp.company.internal).
2. Choose "Password Management" & select "Corporate VPN".
3. Authenticate using your Okta mobile application push notification.
4. Input your new complex password (minimum 16 characters with special symbols).`;
    citations = ['Security_Policies.pdf', 'Onboarding_Guide.docx'];
    sources = ['Page 18', 'Page 5'];
  } else if (lowercaseQuery.includes('expense') || lowercaseQuery.includes('claim') || lowercaseQuery.includes('reimburse')) {
    text = `Expense reimbursement claims must be filed within 30 days of incurring the transaction, as outlined in the Quarterly Expense Guidelines.

Guidelines:
• Receipts: Original digital receipts are mandatory for all transactions above $15.
• Mileage: Reimbursable at standard IRS rates ($0.67/mile).
• Process: Submit via the Expensify app under your active cost center code.`;
    citations = ['Financials_FY25.xlsx', 'Employee_Handbook.pdf'];
    sources = ['Sheet 3', 'Page 52'];
  } else if (lowercaseQuery.includes('architect') || lowercaseQuery.includes('design') || lowercaseQuery.includes('tech')) {
    text = `The project's architectural paradigm features a containerized Microservices model deployed over robust Cloud Run and auto-scaled Redis caches.

Key patterns:
• Backend: Express API servers with ES Module resolution.
• Cache: Redis write-behind configuration for high throughput queries.
• Frontend: Vite built React 19 SPA with Tailwind CSS.`;
    citations = ['Project_Architecture.md'];
    sources = ['Page 1'];
  } else {
    text = `I have scanned your Enterprise knowledge base and processed several chunks related to your request.

Based on the scanned contents:
• We found relevant entries mentioning these terms in the primary document database.
• To specify context, you can click on specific documents in the Documents tab on the left.
• For tailored policies, review the HR Policies or engineering collections.

Is there a specific policy, document section, or guidelines dossier you would like me to deep dive into?`;
    citations = activeDocs.length > 0 ? [activeDocs[0]] : ['Employee_Handbook.pdf'];
    sources = ['Page 1'];
  }

  // Generate realistic response times (e.g. 1.2s to 2.8s) and token count (e.g. 240 to 600)
  const responseTime = (Math.random() * (2.9 - 1.1) + 1.1).toFixed(2) + 's';
  const tokensUsed = Math.floor(Math.random() * (500 - 180) + 180);

  return { text, citations, sources, responseTime, tokensUsed };
}
