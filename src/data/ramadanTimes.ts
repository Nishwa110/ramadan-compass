export interface RamadanDay {
  day: number;
  date: string;
  sehri: string;
  iftar: string;
}

// Ramadan 2026 approximate times for Karachi, Pakistan
// Ramadan expected: ~Feb 18 - Mar 19, 2026
export const ramadanTimes: RamadanDay[] = [
  { day: 1, date: "Feb 18", sehri: "5:42 AM", iftar: "6:18 PM" },
  { day: 2, date: "Feb 19", sehri: "5:41 AM", iftar: "6:19 PM" },
  { day: 3, date: "Feb 20", sehri: "5:40 AM", iftar: "6:19 PM" },
  { day: 4, date: "Feb 21", sehri: "5:39 AM", iftar: "6:20 PM" },
  { day: 5, date: "Feb 22", sehri: "5:38 AM", iftar: "6:20 PM" },
  { day: 6, date: "Feb 23", sehri: "5:37 AM", iftar: "6:21 PM" },
  { day: 7, date: "Feb 24", sehri: "5:36 AM", iftar: "6:21 PM" },
  { day: 8, date: "Feb 25", sehri: "5:35 AM", iftar: "6:22 PM" },
  { day: 9, date: "Feb 26", sehri: "5:34 AM", iftar: "6:22 PM" },
  { day: 10, date: "Feb 27", sehri: "5:33 AM", iftar: "6:23 PM" },
  { day: 11, date: "Feb 28", sehri: "5:32 AM", iftar: "6:23 PM" },
  { day: 12, date: "Mar 1", sehri: "5:31 AM", iftar: "6:24 PM" },
  { day: 13, date: "Mar 2", sehri: "5:30 AM", iftar: "6:24 PM" },
  { day: 14, date: "Mar 3", sehri: "5:29 AM", iftar: "6:25 PM" },
  { day: 15, date: "Mar 4", sehri: "5:28 AM", iftar: "6:25 PM" },
  { day: 16, date: "Mar 5", sehri: "5:27 AM", iftar: "6:26 PM" },
  { day: 17, date: "Mar 6", sehri: "5:26 AM", iftar: "6:26 PM" },
  { day: 18, date: "Mar 7", sehri: "5:25 AM", iftar: "6:27 PM" },
  { day: 19, date: "Mar 8", sehri: "5:24 AM", iftar: "6:27 PM" },
  { day: 20, date: "Mar 9", sehri: "5:23 AM", iftar: "6:28 PM" },
  { day: 21, date: "Mar 10", sehri: "5:22 AM", iftar: "6:28 PM" },
  { day: 22, date: "Mar 11", sehri: "5:21 AM", iftar: "6:29 PM" },
  { day: 23, date: "Mar 12", sehri: "5:20 AM", iftar: "6:29 PM" },
  { day: 24, date: "Mar 13", sehri: "5:19 AM", iftar: "6:30 PM" },
  { day: 25, date: "Mar 14", sehri: "5:18 AM", iftar: "6:30 PM" },
  { day: 26, date: "Mar 15", sehri: "5:17 AM", iftar: "6:31 PM" },
  { day: 27, date: "Mar 16", sehri: "5:16 AM", iftar: "6:31 PM" },
  { day: 28, date: "Mar 17", sehri: "5:15 AM", iftar: "6:32 PM" },
  { day: 29, date: "Mar 18", sehri: "5:14 AM", iftar: "6:32 PM" },
  { day: 30, date: "Mar 19", sehri: "5:13 AM", iftar: "6:33 PM" },
];
