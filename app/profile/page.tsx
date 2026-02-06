import Navbar from "../components/Navbar";
import ProfileHero from "../components/profile/ProfileHero";
import ProfileTabs from "../components/profile/ProfileTabs";
import RecentlyPlayed from "../components/profile/RecentlyPlayed";
import TrophyCabinet from "../components/profile/TrophyCabinet";
import ActivityFeed from "../components/profile/ActivityFeed";
import CareerStats from "../components/profile/CareerStats";
import OnlineFriends from "../components/profile/OnlineFriends";
import CustomizePromo from "../components/profile/CustomizePromo";
import ProfileFooter from "../components/profile/ProfileFooter";

// Sample data
const profileData = {
    username: "ShadowSlayer99",
    bannerImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0KWWxjWTb-bUZh31lLu0pi_koeBnHQBe_U-waDgHhETFn6B6YQ6Zmwdw67zTADSIHr9hf2Fd4qwbcJkWLhJW7ZRUPdwXRpDA6koYCr90wDzfFQH3VmQW1PupFBHDBPVz6xZjjA9FFM9aehmG827F3FVJubw9K5FGflNv38pvM5RXuki-JJfW1CDV0UHodIv_itiw5BeUjeMwbyUxxYdGobdVg2_0POdVEdN7Q8nRRez9xV2CQUNikRwG4Sl3kfBs84THmtT26GUrr",
    avatarImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSAlvWmA3B_vUDWw9DxGpdDTOUVVho_nBgGzj0_bWWyBMUl_R2r9o53Bl1Hpw-LEKf0H_ia9FkiqWvCi3MOC8j6iLJqxY8OMW9pT5OP4v-cJcro2Dph8zwA97ewAbBZ5SSw0JTxr9me_SIC2T-xv8bvXMqg5_KGx2nFnQk_OUkGkpiNzh0aO9XZrF2yGMBKOW1wsgeDuEtTQWJXtKWQYGuI1uUAdEHp94rGp9yI8vWWM5S_HcvAn4K8fWCGWI9yycsahjEQrSBAFpX",
    badge: "Elite Member",
    location: "San Francisco, CA",
    joinYear: 2019,
    level: 54,
    currentXp: 45200,
    maxXp: 50000,
};

const recentGames = [
    { id: "1", title: "Cyberpunk 2077", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBuCzZxppIsjYTTy7NXzyNnvquzJpaUiev-Cc8qym8ss1nR26CDJaX4MnskplHleEZy2Sbxo7Wib1gI55_E-pjoprbVMXrdyunhIwfcKggviRkxIEQwWvFfDhT4HgnK7AgRQf9utiCNOzS9STFjF4TVW33QssLGzLYQcN5-Fe-dzrXUsVmHGbyNmKWIIxIdpTFGXmFPmOUSv1uViEP6BC9Awfxzz95p4KLS3e7YGxgwytz1pYtXIVslR5oaqOfDrMJLbbkZ7dvZgjZm", hoursPlayed: 245 },
    { id: "2", title: "Elden Ring", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9IIqGoHkzhaoqHJmfFi-gREBKAnP_gxCIVfwhsk1IijuizTkUgpLzcBK1chkSKMU0jzUFXSFwIBnffln3mlxvjrGHHjC7f2iXgTe8G8hL7Sqw9866zjPVbKBqJbUEX5GIox5WwEuqvL2GHiGCNtE01WclyBBD0HZCzZ3ONAIM6CCbR7eHOMp6ksihCdGy5BeireOFTzDmrzcXYvuJs1C38LLzpV-XivvAKQms-t9Hv7kU6G7y9oTVve3Z_WH23L9u7Vy2eBf0FPr3", hoursPlayed: 120 },
    { id: "3", title: "Valorant", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoKXOoxd9VZsV4U3W9pFajMp1O54MHb3QxLygzWy2v9zg__dk9NRgc1UrqotUykI7KJHuhyzudGG7V3F_Ot2rI4EDCabyDHpalp7mJ5cSkQHD-_oTHwhuK42EnH3GPtgLLiV57kSJcJhj5qUvlKiymCUsuwcSPKf36-7wDOVzAJslcSrvYYTkCUX3NpkmR_FZn-4DnWTzV-LdEKzC5toNLKIpsjpSEwbvNwf3YBxJyAWqhGB7sniK6hSfJ5D4TCamwb1Zh8QwLof1o", hoursPlayed: 890 },
    { id: "4", title: "Apex Legends", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKuoUVb4a03ik_8zAfP41_3u7iL0E71vNKI51uM7rwOGKF0cKX8T0ke7vRMKXeitdNIIaupGSAERpC_xCf7ZvdnzZtfbmrQYVz0NwfsGxFLWBlK6VDwdNamqB7SNuJI4xqxHF5AGX5U-bq4bNN0EaHv42MCq7z6QjbkfcgZw4XNFv76Te6U1PjIuhUiJ5wG_uVo-BibiSTpqWaPKpyhhTQvRgjKfjMy4rxdP9CyNO-SgIMz2N0PJ2lho6cIE9TJhlXxQYuPG2J5lR7", hoursPlayed: 450 },
];

const achievements = [
    { id: "1", name: "Legendary", icon: "diamond", iconColor: "text-yellow-500", subtitle: "0.1% of players", isRare: true },
    { id: "2", name: "First Blood", icon: "swords", iconColor: "text-blue-400", subtitle: "Valorant" },
    { id: "3", name: "Master Crafter", icon: "auto_fix", iconColor: "text-purple-400", subtitle: "Elden Ring" },
    { id: "4", name: "Survivor", icon: "flag", iconColor: "text-green-400", subtitle: "Apex Legends" },
    { id: "5", name: "Hot Streak", icon: "local_fire_department", iconColor: "text-red-400", subtitle: "Overwatch 2" },
];

const activities = [
    { id: "1", type: "achievement" as const, gameIcon: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjBP_4GND1zeueZUV4WjKOpyRrTBMlCd4-k8IT_cTDWr7qzr847WE8EKesciISD78IClE0Bjlk7lDHWpXcZaB11ygML3CYHwxllzWeEwlvaUT7s_WDDl2Tgw0462RAXe37Tpav8MtCUI3-ecCH6FvFgI2MQWmPQNEmRWeS2jUEBgI1s34llp89vjEJ1l3FvdCJoXk7FvJnPX_aGZct_cebDT0ZnHu4aoqEL_NGj666syYlFmtTk2G9J-YHIwc8qS1zO53ye0zf_zDt", gameName: "Cyberpunk 2077", achievementName: "The City is Mine", timeAgo: "2 hours ago" },
    { id: "2", type: "screenshot" as const, gameIcon: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgHkybOvKh0eQXdZDpE6v6TfX2tDDzxdOgv6RdOCcduiZYHL8S_EjBzAHi3FnHJ3H-_IBBzv032cpiaBtTBk958nv9gae8E1qS_xq5KOCseZP4-tfSqy8-vzCtRdKJIB5-7GtaBu2PSQ97LlPH48YX7B0NwPnDtou0svHLKWpS6T1Srlh9LCFRZFZsaxiWi5nri1eF_DUoPECxKAH2RRRfNWLoz0KyE8ldrWr-Q-QAcH6IKKv_ykD1zMacIZK_i0OW7zcQvzPhH2HO", gameName: "Elden Ring", screenshotUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHQqmf_EEloA5K9Daev28yXf-xgxtPp_Rg_sSu550q3FHuoLckMtO0pg78oq5K9MuW6kZ4KSTL6d64SxyLeVhWnqif_TrGhsKYW3n12q_7cAShuW_Jq_RXDGZVge0kZBmkpIsc4RY7M5oGsMrZoVJBneiNZczTayoUng5EN_RUJJIIMojFTou6d2f1NFg6i_jk7U110dWUQ_ulE4PD1XLRuHEYKK5bWzCHeBf--U45m0oGTAB0nmIl1c8Mm0bfybCbL_uTFZDFm6jA", timeAgo: "5 hours ago" },
];

const stats = [
    { label: "Total Hours", value: "3,450" },
    { label: "Games Owned", value: "142" },
    { label: "Completion", value: "42%" },
    { label: "Badges", value: "18" },
];

const friends = [
    { id: "1", name: "ViperStrike", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoczDRBF0DuVCz5ioEH6L9qmocvfNh8_uIvsNa8TBDOa-9cZCroWoWD5iV4ArV1wYb1VWzZH_2hN1Ec0sJgX9EmTzowTb3FP4nqslyeegm8YMtWYjOF_31fH60v1X6caoxujdUjDrYuiysAd-M2mJm5_8yi1pixQ4uaWbHvr8zw9mgUcjI_YsaAW0jAvMwOxEsShHbrxeUbv6HbCQpO7QwcY7JjzBpJdxjrdoNxWs9zlz5rtD32JmYxwrbX3sqRUO-RGBcpqzlPsV-", status: "in-game" as const, statusText: "Playing Valorant" },
    { id: "2", name: "PixelQueen", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoNqE5YWA3pKItjl5CziJeGXuF5Jt5_fKD9AZBluXJ9ct_IdJPOqhyWl0ddfnQMmdKUK8ZVhQni1p70-ElhOSuzjtr4TjX7tYtu1Z7IYi8rq80e2Ukux-15CFaEp66saPpdqLrkae38ZmORBA4R9gc_L1nSApi0vh6kNHlnWiGtI1KlNbfuJTf9oG-nzS0Ii1NpzqguXqqDXiwqzpJuG3SkFrPGhQeDEYHE_M9ZnzFboC2Sc6yTWp-wbP58gYARnW2ru3MYHedSG3L", status: "online" as const, statusText: "In Menu" },
    { id: "3", name: "DriftKing", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXrcyzxMP9pXPIASErmwddiZ_4RDsxyi_zl7rRrqjKFjhhjkOC5Rq2NvtE7tJO9Ditd9c88zgmG9U0aEOy3tG2DY_7hEHPoOyhHSxI7Yw8CjsEKU_rnBsjpu83mlHooiagHrulyPH7M7wy6GXLlOrSjeCAhCevPqepJgRWLKKn13TpFfQrYOR0BaYNgFzLeZBBHqoOvLKmLaBhP6s7GzNEFeH2To2-rPpNFzfvPbRmvFOOSw5x-1ZyZOhmC8PpTFgAEZEJPBgfrZOv", status: "away" as const, statusText: "Away for 5m" },
    { id: "4", name: "NeonRider", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWXfrRm1fDW6C_9z5GbIJ_GDksrGjL9Kk9peoZ-FKGtEDzP_OTs_FtE5QWeF6WWe6afXgjovWdKrSZ3OY0d7ut3wEEmH0SO_wB1v4rLjEKIlLLwb_zTr6VMiivUDshkEZ24TVcf2ApgIPittR8BeWccu43duN21c6Oa4FsWx1r60yifXf2drS54D9F1L7SuIjkHIwFL8Q4yD9r3_W-g_LfyAGYYMEePtf0R5YEdoR4-Q1d1YDPHU0F6F-mpBwj-v4U7RN4rUUH6i5P", status: "streaming" as const, statusText: "Watching Stream" },
];

export default function ProfilePage() {
    return (
        <>
            <Navbar />
            <ProfileHero {...profileData} />
            <ProfileTabs />

            {/* Main Content Grid */}
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column: Main Feed */}
                    <div className="lg:col-span-8 space-y-10">
                        <RecentlyPlayed games={recentGames} />
                        <TrophyCabinet achievements={achievements} />
                        <ActivityFeed activities={activities} username={profileData.username} />
                    </div>

                    {/* Right Column: Sidebar */}
                    <div className="lg:col-span-4 space-y-8">
                        <CareerStats stats={stats} />
                        <OnlineFriends friends={friends} totalOnline={4} />
                        <CustomizePromo />
                    </div>
                </div>
            </div>

            <ProfileFooter />
        </>
    );
}
