// Support page data for NexusPlay

export interface FAQItem {
    id: string;
    question: string;
    answer: string;
    category: FAQCategory;
}

export type FAQCategory = "Account" | "Purchases" | "Technical" | "Games" | "General";

export const faqCategories: FAQCategory[] = ["Account", "Purchases", "Technical", "Games", "General"];

export const categoryIcons: Record<FAQCategory, string> = {
    "Account": "person",
    "Purchases": "shopping_cart",
    "Technical": "build",
    "Games": "sports_esports",
    "General": "help",
};

export const faqData: FAQItem[] = [
    {
        id: "1",
        question: "How do I reset my password?",
        answer: "To reset your password, click on 'Sign In' and then select 'Forgot Password'. Enter your email address and we'll send you a reset link. The link expires after 24 hours.",
        category: "Account",
    },
    {
        id: "2",
        question: "How do I change my username?",
        answer: "You can change your username in your Profile Settings. Go to Profile > Settings > Account Details. Note that you can only change your username once every 30 days.",
        category: "Account",
    },
    {
        id: "3",
        question: "How do I enable two-factor authentication?",
        answer: "Navigate to Profile > Settings > Security. Click 'Enable 2FA' and follow the prompts to set up authentication using your preferred method (authenticator app or SMS).",
        category: "Account",
    },
    {
        id: "4",
        question: "How do I request a refund?",
        answer: "You can request a refund within 14 days of purchase if you've played the game for less than 2 hours. Go to your Purchase History, find the game, and click 'Request Refund'. Refunds are typically processed within 5-7 business days.",
        category: "Purchases",
    },
    {
        id: "5",
        question: "Why was my payment declined?",
        answer: "Payment declines can occur for several reasons: insufficient funds, incorrect card details, or your bank blocking the transaction. Try using a different payment method or contact your bank for more information.",
        category: "Purchases",
    },
    {
        id: "6",
        question: "How do I redeem a gift card or code?",
        answer: "Click on your profile icon and select 'Redeem Code'. Enter your code exactly as it appears (codes are case-sensitive). The balance or game will be added to your account immediately.",
        category: "Purchases",
    },
    {
        id: "7",
        question: "My game won't launch. What should I do?",
        answer: "Try these steps: 1) Verify game files in your library, 2) Update your graphics drivers, 3) Run the game as administrator, 4) Disable antivirus temporarily, 5) Reinstall the game. If issues persist, contact support with your system specs.",
        category: "Technical",
    },
    {
        id: "8",
        question: "How do I improve game performance?",
        answer: "Lower in-game graphics settings, close background applications, update your drivers, and ensure your system meets the minimum requirements. You can also try enabling Game Mode in Windows settings.",
        category: "Technical",
    },
    {
        id: "9",
        question: "How do I verify game files?",
        answer: "Right-click the game in your Library, select 'Properties', go to 'Local Files', and click 'Verify Integrity of Game Files'. This process will check for and replace any corrupted files.",
        category: "Technical",
    },
    {
        id: "10",
        question: "Can I play my games offline?",
        answer: "Yes! Most single-player games can be played offline. Go to Settings > Downloads > Offline Mode. Make sure to download the game fully before going offline. DRM requirements vary by game.",
        category: "Games",
    },
    {
        id: "11",
        question: "How do I share games with family?",
        answer: "Enable Family Sharing in Settings > Family. You can share your library with up to 5 family members. Note that you cannot play the same game simultaneously unless you each own a copy.",
        category: "Games",
    },
    {
        id: "12",
        question: "Where are my save files located?",
        answer: "Save file locations vary by game. Most are in Documents/NexusPlay/[GameName] or AppData/Local/[GameName]. Check the game's store page for specific information about save locations.",
        category: "Games",
    },
    {
        id: "13",
        question: "How do I contact customer support?",
        answer: "You can reach us through the Contact Form below, email us at support@nexusplay.com, or use the live chat feature available 24/7. Response times are typically within 24-48 hours.",
        category: "General",
    },
    {
        id: "14",
        question: "What are the platform's system requirements?",
        answer: "NexusPlay requires Windows 10/11, macOS 10.15+, or a modern Linux distribution. You'll need at least 2GB of free disk space for the client and a stable internet connection.",
        category: "General",
    },
];

export const supportStats = {
    avgResponseTime: "< 2 hours",
    satisfactionRate: "98%",
    ticketsResolved: "50K+",
    availableHours: "24/7",
};

export interface ContactOption {
    id: string;
    title: string;
    description: string;
    icon: string;
    action: string;
    actionLabel: string;
    color: string;
}

export const contactOptions: ContactOption[] = [
    {
        id: "1",
        title: "Live Chat",
        description: "Get instant help from our support team",
        icon: "chat",
        action: "#chat",
        actionLabel: "Start Chat",
        color: "#4ade80",
    },
    {
        id: "2",
        title: "Email Support",
        description: "Send us a detailed message",
        icon: "mail",
        action: "mailto:support@nexusplay.com",
        actionLabel: "Send Email",
        color: "#0d59f2",
    },
    {
        id: "3",
        title: "Help Center",
        description: "Browse our knowledge base",
        icon: "menu_book",
        action: "#help",
        actionLabel: "Browse Articles",
        color: "#f472b6",
    },
    {
        id: "4",
        title: "Community Forums",
        description: "Get help from other players",
        icon: "forum",
        action: "/community",
        actionLabel: "Visit Forums",
        color: "#FFC107",
    },
];

// Helper functions
export function getFAQsByCategory(category: FAQCategory): FAQItem[] {
    return faqData.filter(faq => faq.category === category);
}

export function searchFAQs(query: string): FAQItem[] {
    const lowerQuery = query.toLowerCase();
    return faqData.filter(
        faq =>
            faq.question.toLowerCase().includes(lowerQuery) ||
            faq.answer.toLowerCase().includes(lowerQuery)
    );
}
