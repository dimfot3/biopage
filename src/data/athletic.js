export const athleticProfile = {
  records: [
    { distance: "5K", time: "20:06" },
    { distance: "10K", time: "41:53" },
    { distance: "21K", time: "1:31:38" },
    { distance: "30K", time: "2:37:49" },
    { distance: "42K", time: "3:45:04" },
  ],
  raceHistory: [
    /* 2026 RACES */
    { name: "Winter Enipeas", date: "13 Dec 2026", dist: "25", alt: "1,740 m", time: "04:09:51" },
    { name: "Athens Authentic Marathon", date: "8 Nov 2026", dist: "42", alt: "336 m", time: "04:00:09" },
    { name: "Stray Trail, Thessaloniki Stage Run", date: "27 Sep 2026", dist: "25", alt: "1,200 m", time: "03:24:41" },
    { name: "Ioannina Lake Run", date: "20 Sep 2026", dist: "30", alt: "0 m", time: "02:44:03" },
    { name: "Faethon Trail", date: "12 Jul 2026", dist: "14", alt: "400 m", time: "01:29:57" },

    /* 2025 RACES */
    { name: "Winter Enipeas", date: "14 Dec 2025", dist: "25", alt: "1,740 m", time: "03:35:35", best: true },
    { name: "Thessaloniki Night Half Marathon", date: "18 Oct 2025", dist: "21", alt: "0 m", time: "01:31:38", best: true },
    { name: "Eagles' Ridge", date: "29 Jun 2025", dist: "14", alt: "450 m", time: "01:41:40" },
    { name: "Vavdos Trail Run", date: "17 May 2025", dist: "22", alt: "1,350 m", time: "03:16:11" },
    { name: "Alexander the Great Marathon", date: "6 Apr 2025", dist: "42", alt: "0 m", time: "03:45:04", best: true },
    { name: "10 Cycle Trail Run", date: "9 Feb 2025", dist: "11", alt: "620 m", time: "01:15:53" },

    /* 2024 RACES */
    { name: "Thermaikos Night Half", date: "2 Nov 2024", dist: "21", alt: "0 m", time: "01:46:00" },
    { name: "Run for Katerini", date: "13 Oct 2024", dist: "8", alt: "0 m", time: "00:35:47" },
    { name: "Eagles' Ridge", date: "30 Jun 2024", dist: "14", alt: "450 m", time: "02:05:03" },
    { name: "Palace Road", date: "7 Apr 2024", dist: "13", alt: "460 m", time: "01:42:18" },

    /* 2023 RACES */
    { name: "Eagles' Ridge", date: "25 Jun 2023", dist: "14", alt: "450 m", time: "02:04:17" },
    { name: "6ο Olympic Day Run", date: "2 Apr 2023", dist: "10", alt: "0 m", time: "00:55:00" },

    /* 2022 RACES */
    { name: "Night Half (10k)", date: "15 Oct 2022", dist: "10", alt: "0 m", time: "00:50:33" },
    { name: "Run for Katerini", date: "9 Oct 2022", dist: "8", alt: "0 m", time: "00:41:37" },
    { name: "5ο Olympic Day Run", date: "29 May 2022", dist: "10", alt: "0 m", time: "00:54:55" },

    /* 2015 RACES */
    { name: "Run for Katerini", date: "4 Oct 2015", dist: "8", alt: "0 m", time: "00:54:10" },
  ],
};

// Yearly totals, oldest first. The page adds them up for the all-time totals.
export const progressionData = [
  { year: '2022', km: 411, elevation: 50 },
  { year: '2023', km: 606, elevation: 450 },
  { year: '2024', km: 1272, elevation: 4724 },
  { year: '2025', km: 2820, elevation: 30000 },
  { year: '2026', km: 1983, elevation: 15847 },
];
