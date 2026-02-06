// Centralized community data for NexusPlay

export interface Comment {
    id: string;
    author: {
        name: string;
        avatar: string;
        badge?: string;
    };
    content: string;
    likes: number;
    timeAgo: string;
    replies?: Comment[];
}

export interface DiscussionPost {
    id: string;
    title: string;
    excerpt: string;
    fullContent?: string;
    author: {
        name: string;
        avatar: string;
        badge?: string;
    };
    category: DiscussionCategory;
    categoryColor: string;
    likes: number;
    comments: number;
    timeAgo: string;
    isPinned?: boolean;
}

export type DiscussionCategory = "All" | "General" | "Help" | "Showcase" | "LFG" | "Feedback";

export const categoryColors: Record<DiscussionCategory, string> = {
    "All": "#9ca6ba",
    "General": "#0d59f2",
    "Help": "#FFC107",
    "Showcase": "#f472b6",
    "LFG": "#4ade80",
    "Feedback": "#60a5fa",
};

export const communityStats = {
    totalMembers: "2.4M",
    activeToday: "18.5K",
    totalPosts: "847K",
    onlineNow: "3,241",
};

export const trendingTopics = [
    { id: "1", tag: "#WinterSale2024", posts: 1243 },
    { id: "2", tag: "#NewReleases", posts: 892 },
    { id: "3", tag: "#CompetitiveGaming", posts: 654 },
    { id: "4", tag: "#ModShowcase", posts: 521 },
    { id: "5", tag: "#TechSupport", posts: 438 },
    { id: "6", tag: "#LookingForGroup", posts: 367 },
];

export const discussionPosts: DiscussionPost[] = [
    {
        id: "1",
        title: "What are your most anticipated games for 2024?",
        excerpt: "With so many amazing titles announced, I'm curious what everyone is most excited about. For me, it's definitely the new RPG from...",
        fullContent: `With so many amazing titles announced, I'm curious what everyone is most excited about. For me, it's definitely the new RPG from the creators of my favorite franchise.

Here's my top 5 list:
1. **Dragon's Legacy: Reborn** - The trailers look absolutely stunning
2. **Starfield 2** - Can't wait for more space exploration
3. **Final Fantasy XVII** - The combat system looks revolutionary
4. **Hollow Knight: Silksong** - Finally! Been waiting for years
5. **GTA VI** - Do I even need to explain?

What's on your list? Drop your most anticipated titles below! 🎮`,
        author: {
            name: "GameMaster2024",
            avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoczDRBF0DuVCz5ioEH6L9qmocvfNh8_uIvsNa8TBDOa-9cZCroWoWD5iV4ArV1wYb1VWzZH_2hN1Ec0sJgX9EmTzowTb3FP4nqslyeegm8YMtWYjOF_31fH60v1X6caoxujdUjDrYuiysAd-M2mJm5_8yi1pixQ4uaWbHvr8zw9mgUcjI_YsaAW0jAvMwOxEsShHbrxeUbv6HbCQpO7QwcY7JjzBpJdxjrdoNxWs9zlz5rtD32JmYxwrbX3sqRUO-RGBcpqzlPsV-",
            badge: "Elite",
        },
        category: "General",
        categoryColor: categoryColors["General"],
        likes: 342,
        comments: 89,
        timeAgo: "2 hours ago",
        isPinned: true,
    },
    {
        id: "2",
        title: "Need help with performance issues on RTX 4070",
        excerpt: "I recently upgraded to an RTX 4070 but I'm getting stuttering in some games. I've updated drivers and checked temperatures...",
        fullContent: `I recently upgraded to an RTX 4070 but I'm getting stuttering in some games. I've updated drivers and checked temperatures but the issue persists.

**My Setup:**
- CPU: Intel i7-13700K
- GPU: NVIDIA RTX 4070
- RAM: 32GB DDR5
- PSU: 750W Gold
- Monitor: 1440p 144Hz

**Games affected:**
- Cyberpunk 2077 (micro-stutters every few seconds)
- Hogwarts Legacy (frame drops in open areas)
- Elden Ring (occasional freezes)

**What I've tried:**
- Updated to latest NVIDIA drivers
- Clean driver install with DDU
- Checked temps (GPU stays under 70°C)
- Disabled overlays (Discord, GeForce Experience)
- Set power mode to high performance

Any ideas what could be causing this? Thanks in advance!`,
        author: {
            name: "TechGuru99",
            avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoNqE5YWA3pKItjl5CziJeGXuF5Jt5_fKD9AZBluXJ9ct_IdJPOqhyWl0ddfnQMmdKUK8ZVhQni1p70-ElhOSuzjtr4TjX7tYtu1Z7IYi8rq80e2Ukux-15CFaEp66saPpdqLrkae38ZmORBA4R9gc_L1nSApi0vh6kNHlnWiGtI1KlNbfuJTf9oG-nzS0Ii1NpzqguXqqDXiwqzpJuG3SkFrPGhQeDEYHE_M9ZnzFboC2Sc6yTWp-wbP58gYARnW2ru3MYHedSG3L",
        },
        category: "Help",
        categoryColor: categoryColors["Help"],
        likes: 28,
        comments: 45,
        timeAgo: "4 hours ago",
    },
    {
        id: "3",
        title: "Check out my custom gaming setup! [Build Complete]",
        excerpt: "Finally finished my dream setup after 6 months of saving and planning. Custom water cooling, RGB everything, and a 4K ultrawide...",
        fullContent: `Finally finished my dream setup after 6 months of saving and planning! 🎉

**The Build:**
- Case: Lian Li O11 Dynamic XL
- CPU: AMD Ryzen 9 7950X
- GPU: RTX 4090 Founders Edition
- RAM: 64GB DDR5-6000
- Storage: 4TB NVMe SSD
- Cooling: Custom loop with 360mm + 280mm rads
- PSU: Corsair 1200W Platinum

**Peripherals:**
- Monitor: Samsung Odyssey G9 (49" ultrawide)
- Keyboard: Custom 65% with Holy Pandas
- Mouse: Logitech G Pro X Superlight
- Headset: Audeze LCD-GX

The RGB is all synced through SignalRGB and I've got custom acrylic panels with laser-etched designs. Total cost was around $8,000 but worth every penny!

Let me know what you think! Happy to answer any questions about the build process.`,
        author: {
            name: "RGBQueen",
            avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXrcyzxMP9pXPIASErmwddiZ_4RDsxyi_zl7rRrqjKFjhhjkOC5Rq2NvtE7tJO9Ditd9c88zgmG9U0aEOy3tG2DY_7hEHPoOyhHSxI7Yw8CjsEKU_rnBsjpu83mlHooiagHrulyPH7M7wy6GXLlOrSjeCAhCevPqepJgRWLKKn13TpFfQrYOR0BaYNgFzLeZBBHqoOvLKmLaBhP6s7GzNEFeH2To2-rPpNFzfvPbRmvFOOSw5x-1ZyZOhmC8PpTFgAEZEJPBgfrZOv",
            badge: "Pro",
        },
        category: "Showcase",
        categoryColor: categoryColors["Showcase"],
        likes: 567,
        comments: 124,
        timeAgo: "6 hours ago",
    },
    {
        id: "4",
        title: "LFG: Ranked Valorant team - Diamond+ players",
        excerpt: "Looking for 2 more players to join our competitive Valorant team. We practice 3 times a week and compete in weekly tournaments...",
        author: {
            name: "ProPlayer_X",
            avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWXfrRm1fDW6C_9z5GbIJ_GDksrGjL9Kk9peoZ-FKGtEDzP_OTs_FtE5QWeF6WWe6afXgjovWdKrSZ3OY0d7ut3wEEmH0SO_wB1v4rLjEKIlLLwb_zTr6VMiivUDshkEZ24TVcf2ApgIPittR8BeWccu43duN21c6Oa4FsWx1r60yifXf2drS54D9F1L7SuIjkHIwFL8Q4yD9r3_W-g_LfyAGYYMEePtf0R5YEdoR4-Q1d1YDPHU0F6F-mpBwj-v4U7RN4rUUH6i5P",
        },
        category: "LFG",
        categoryColor: categoryColors["LFG"],
        likes: 45,
        comments: 32,
        timeAgo: "8 hours ago",
    },
    {
        id: "5",
        title: "Suggestion: Add cloud save sync feature",
        excerpt: "It would be amazing if NexusPlay could add automatic cloud save synchronization. I switch between my desktop and laptop frequently...",
        author: {
            name: "CloudGamer",
            avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSAlvWmA3B_vUDWw9DxGpdDTOUVVho_nBgGzj0_bWWyBMUl_R2r9o53Bl1Hpw-LEKf0H_ia9FkiqWvCi3MOC8j6iLJqxY8OMW9pT5OP4v-cJcro2Dph8zwA97ewAbBZ5SSw0JTxr9me_SIC2T-xv8bvXMqg5_KGx2nFnQk_OUkGkpiNzh0aO9XZrF2yGMBKOW1wsgeDuEtTQWJXtKWQYGuI1uUAdEHp94rGp9yI8vWWM5S_HcvAn4K8fWCGWI9yycsahjEQrSBAFpX",
        },
        category: "Feedback",
        categoryColor: categoryColors["Feedback"],
        likes: 234,
        comments: 56,
        timeAgo: "12 hours ago",
    },
    {
        id: "6",
        title: "Weekly gaming memes thread 🎮",
        excerpt: "Drop your best gaming memes here! Keep it clean and fun. Last week's winner got 500 upvotes with the Elden Ring meme...",
        author: {
            name: "MemeKing",
            avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0KWWxjWTb-bUZh31lLu0pi_koeBnHQBe_U-waDgHhETFn6B6YQ6Zmwdw67zTADSIHr9hf2Fd4qwbcJkWLhJW7ZRUPdwXRpDA6koYCr90wDzfFQH3VmQW1PupFBHDBPVz6xZjjA9FFM9aehmG827F3FVJubw9K5FGflNv38pvM5RXuki-JJfW1CDV0UHodIv_itiw5BeUjeMwbyUxxYdGobdVg2_0POdVEdN7Q8nRRez9xV2CQUNikRwG4Sl3kfBs84THmtT26GUrr",
            badge: "Mod",
        },
        category: "General",
        categoryColor: categoryColors["General"],
        likes: 892,
        comments: 267,
        timeAgo: "1 day ago",
        isPinned: true,
    },
    {
        id: "7",
        title: "How to optimize Windows 11 for gaming?",
        excerpt: "Just upgraded to Windows 11 and wondering what settings I should tweak for the best gaming performance. Any tips from experienced users?",
        author: {
            name: "NewGamer2024",
            avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgHkybOvKh0eQXdZDpE6v6TfX2tDDzxdOgv6RdOCcduiZYHL8S_EjBzAHi3FnHJ3H-_IBBzv032cpiaBtTBk958nv9gae8E1qS_xq5KOCseZP4-tfSqy8-vzCtRdKJIB5-7GtaBu2PSQ97LlPH48YX7B0NwPnDtou0svHLKWpS6T1Srlh9LCFRZFZsaxiWi5nri1eF_DUoPECxKAH2RRRfNWLoz0KyE8ldrWr-Q-QAcH6IKKv_ykD1zMacIZK_i0OW7zcQvzPhH2HO",
        },
        category: "Help",
        categoryColor: categoryColors["Help"],
        likes: 156,
        comments: 78,
        timeAgo: "1 day ago",
    },
    {
        id: "8",
        title: "My indie game just got featured on the store!",
        excerpt: "After 3 years of solo development, my roguelike RPG finally got featured on the NexusPlay store. Thank you all for the support!",
        author: {
            name: "IndieDev_Sarah",
            avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHQqmf_EEloA5K9Daev28yXf-xgxtPp_Rg_sSu550q3FHuoLckMtO0pg78oq5K9MuW6kZ4KSTL6d64SxyLeVhWnqif_TrGhsKYW3n12q_7cAShuW_Jq_RXDGZVge0kZBmkpIsc4RY7M5oGsMrZoVJBneiNZczTayoUng5EN_RUJJIIMojFTou6d2f1NFg6i_jk7U110dWUQ_ulE4PD1XLRuHEYKK5bWzCHeBf--U45m0oGTAB0nmIl1c8Mm0bfybCbL_uTFZDFm6jA",
            badge: "Developer",
        },
        category: "Showcase",
        categoryColor: categoryColors["Showcase"],
        likes: 1243,
        comments: 189,
        timeAgo: "2 days ago",
    },
];

// Sample comments for posts
export const postComments: Record<string, Comment[]> = {
    "1": [
        {
            id: "c1",
            author: {
                name: "RPGLover",
                avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoNqE5YWA3pKItjl5CziJeGXuF5Jt5_fKD9AZBluXJ9ct_IdJPOqhyWl0ddfnQMmdKUK8ZVhQni1p70-ElhOSuzjtr4TjX7tYtu1Z7IYi8rq80e2Ukux-15CFaEp66saPpdqLrkae38ZmORBA4R9gc_L1nSApi0vh6kNHlnWiGtI1KlNbfuJTf9oG-nzS0Ii1NpzqguXqqDXiwqzpJuG3SkFrPGhQeDEYHE_M9ZnzFboC2Sc6yTWp-wbP58gYARnW2ru3MYHedSG3L",
            },
            content: "Silksong is definitely at the top of my list! Been waiting since 2019 for that one. Also hyped for Dragon's Legacy!",
            likes: 45,
            timeAgo: "1 hour ago",
            replies: [
                {
                    id: "c1r1",
                    author: {
                        name: "GameMaster2024",
                        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoczDRBF0DuVCz5ioEH6L9qmocvfNh8_uIvsNa8TBDOa-9cZCroWoWD5iV4ArV1wYb1VWzZH_2hN1Ec0sJgX9EmTzowTb3FP4nqslyeegm8YMtWYjOF_31fH60v1X6caoxujdUjDrYuiysAd-M2mJm5_8yi1pixQ4uaWbHvr8zw9mgUcjI_YsaAW0jAvMwOxEsShHbrxeUbv6HbCQpO7QwcY7JjzBpJdxjrdoNxWs9zlz5rtD32JmYxwrbX3sqRUO-RGBcpqzlPsV-",
                        badge: "Elite",
                    },
                    content: "Same! The wait for Silksong has been brutal but I'm sure it'll be worth it!",
                    likes: 12,
                    timeAgo: "45 min ago",
                },
            ],
        },
        {
            id: "c2",
            author: {
                name: "FPSKing",
                avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWXfrRm1fDW6C_9z5GbIJ_GDksrGjL9Kk9peoZ-FKGtEDzP_OTs_FtE5QWeF6WWe6afXgjovWdKrSZ3OY0d7ut3wEEmH0SO_wB1v4rLjEKIlLLwb_zTr6VMiivUDshkEZ24TVcf2ApgIPittR8BeWccu43duN21c6Oa4FsWx1r60yifXf2drS54D9F1L7SuIjkHIwFL8Q4yD9r3_W-g_LfyAGYYMEePtf0R5YEdoR4-Q1d1YDPHU0F6F-mpBwj-v4U7RN4rUUH6i5P",
                badge: "Pro",
            },
            content: "GTA VI is going to break the internet when it launches. Can't wait to explore Vice City again!",
            likes: 78,
            timeAgo: "30 min ago",
        },
        {
            id: "c3",
            author: {
                name: "IndieFan",
                avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgHkybOvKh0eQXdZDpE6v6TfX2tDDzxdOgv6RdOCcduiZYHL8S_EjBzAHi3FnHJ3H-_IBBzv032cpiaBtTBk958nv9gae8E1qS_xq5KOCseZP4-tfSqy8-vzCtRdKJIB5-7GtaBu2PSQ97LlPH48YX7B0NwPnDtou0svHLKWpS6T1Srlh9LCFRZFZsaxiWi5nri1eF_DUoPECxKAH2RRRfNWLoz0KyE8ldrWr-Q-QAcH6IKKv_ykD1zMacIZK_i0OW7zcQvzPhH2HO",
            },
            content: "Don't sleep on indie games! There are some amazing titles coming from smaller studios too.",
            likes: 23,
            timeAgo: "15 min ago",
        },
    ],
    "2": [
        {
            id: "c4",
            author: {
                name: "PCMaster",
                avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXrcyzxMP9pXPIASErmwddiZ_4RDsxyi_zl7rRrqjKFjhhjkOC5Rq2NvtE7tJO9Ditd9c88zgmG9U0aEOy3tG2DY_7hEHPoOyhHSxI7Yw8CjsEKU_rnBsjpu83mlHooiagHrulyPH7M7wy6GXLlOrSjeCAhCevPqepJgRWLKKn13TpFfQrYOR0BaYNgFzLeZBBHqoOvLKmLaBhP6s7GzNEFeH2To2-rPpNFzfvPbRmvFOOSw5x-1ZyZOhmC8PpTFgAEZEJPBgfrZOv",
                badge: "Helper",
            },
            content: "Try disabling hardware-accelerated GPU scheduling in Windows settings. That fixed my stuttering issues!",
            likes: 89,
            timeAgo: "3 hours ago",
        },
        {
            id: "c5",
            author: {
                name: "TechSupport_Mike",
                avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0KWWxjWTb-bUZh31lLu0pi_koeBnHQBe_U-waDgHhETFn6B6YQ6Zmwdw67zTADSIHr9hf2Fd4qwbcJkWLhJW7ZRUPdwXRpDA6koYCr90wDzfFQH3VmQW1PupFBHDBPVz6xZjjA9FFM9aehmG827F3FVJubw9K5FGflNv38pvM5RXuki-JJfW1CDV0UHodIv_itiw5BeUjeMwbyUxxYdGobdVg2_0POdVEdN7Q8nRRez9xV2CQUNikRwG4Sl3kfBs84THmtT26GUrr",
                badge: "Mod",
            },
            content: "Also check if your RAM is running at the correct XMP speed. DDR5 can be finicky sometimes.",
            likes: 56,
            timeAgo: "2 hours ago",
        },
    ],
};

// Helper functions
export function getDiscussionById(id: string): DiscussionPost | undefined {
    return discussionPosts.find(post => post.id === id);
}

export function getCommentsForPost(postId: string): Comment[] {
    return postComments[postId] || [];
}

export function getDiscussionsByCategory(category: DiscussionCategory): DiscussionPost[] {
    if (category === "All") return discussionPosts;
    return discussionPosts.filter(post => post.category === category);
}

export function getPinnedDiscussions(): DiscussionPost[] {
    return discussionPosts.filter(post => post.isPinned);
}

export const categories: DiscussionCategory[] = ["All", "General", "Help", "Showcase", "LFG", "Feedback"];

