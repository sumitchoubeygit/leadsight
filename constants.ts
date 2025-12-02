import { SalesData, EmployeeCoaching } from './types';

// Extracted from the provided CSV data (MTD View samples)
export const SALES_DATA: SalesData[] = [
  {
    name: "Bipin Jaiswal",
    email: "bipin.jaiswal@herovired.com",
    manager: "Anshul Kumar",
    presentDays: 23,
    dials: 1514,
    uniqueAnswered: 723,
    talkTime: "32:05:00",
    counselled: 66,
    screening: 7,
    offers: 22,
    paid: 5,
    conversionRate: 22.73
  },
  {
    name: "Pratham Meena",
    email: "pratham.meena@herovired.com",
    manager: "Avinash Kumar",
    presentDays: 18,
    dials: 1124,
    uniqueAnswered: 572,
    talkTime: "22:13:58",
    counselled: 30,
    screening: 7,
    offers: 16,
    paid: 3,
    conversionRate: 18.75
  },
  {
    name: "Siddharth Gupta",
    email: "siddharth.gupta@herovired.com",
    manager: "Karan Mehta",
    presentDays: 19,
    dials: 1898,
    uniqueAnswered: 642,
    talkTime: "21:22:08",
    counselled: 28,
    screening: 0,
    offers: 6,
    paid: 0,
    conversionRate: 0
  },
  {
    name: "Suraj",
    email: "suraj@herovired.com",
    manager: "Narender Sharma",
    presentDays: 20,
    dials: 1887,
    uniqueAnswered: 892,
    talkTime: "33:24:11",
    counselled: 35,
    screening: 3,
    offers: 9,
    paid: 1,
    conversionRate: 11.11
  },
  {
    name: "Tanzim Azad",
    email: "tanzim.azad@herovired.com",
    manager: "Divya Singh",
    presentDays: 23,
    dials: 1209,
    uniqueAnswered: 600,
    talkTime: "34:25:08",
    counselled: 29,
    screening: 7,
    offers: 6,
    paid: 2,
    conversionRate: 33.33
  },
  {
    name: "Archit Singh",
    email: "archit.singh@herovired.com",
    manager: "Kartik Choula",
    presentDays: 25,
    dials: 1238,
    uniqueAnswered: 685,
    talkTime: "30:26:14",
    counselled: 39,
    screening: 5,
    offers: 16,
    paid: 2,
    conversionRate: 12.50
  },
  {
    name: "Ayush Rathore",
    email: "ayush.rathore@herovired.com",
    manager: "Rohith Philip",
    presentDays: 23,
    dials: 1180,
    uniqueAnswered: 661,
    talkTime: "58:20:03",
    counselled: 78,
    screening: 5,
    offers: 16,
    paid: 3,
    conversionRate: 18.75
  },
  {
    name: "Divyanshu Kashyap",
    email: "divyanshu.kashyap@herovired.com",
    manager: "Salony Purohit",
    presentDays: 15,
    dials: 458,
    uniqueAnswered: 255,
    talkTime: "36:34:53",
    counselled: 75,
    screening: 34,
    offers: 17,
    paid: 4,
    conversionRate: 23.53
  },
  {
    name: "Manish Sharma",
    email: "manish.sharma@herovired.com",
    manager: "Amartya Singh",
    presentDays: 22,
    dials: 957,
    uniqueAnswered: 479,
    talkTime: "31:17:39",
    counselled: 53,
    screening: 12,
    offers: 13,
    paid: 6,
    conversionRate: 46.15
  }
];

// Extracted from the provided text block
export const COACHING_DATA: EmployeeCoaching[] = [
  { name: "Shivam Srivastav", issue: "Skill Gap", team: "Avinash" },
  { name: "Priyanshu", issue: "Skill Gap", team: "Karan" },
  { name: "Rythm Gandhi", issue: "Skill Gap", team: "Avinash" },
  { name: "Prath", issue: "Will Gap", team: "Avinash" },
  { name: "Pushkar", issue: "Will Gap", team: "Narendra", note: "Slightly confused (Slight Will)" },
  { name: "Namit Agrawal", issue: "Skill + Will Gap", team: "Karan" },
  { name: "Jai Singh", issue: "Skill Gap", team: "Narendra" },
  { name: "Aditya Vatsa", issue: "Will Gap", team: "Narendra", note: "Repetitive absenteeism" },
  { name: "Sneha Yadav", issue: "Skill Gap", team: "Narendra" },
  { name: "Mrinal Mehra", issue: "Skill Gap", team: "Narendra" },
  { name: "Sayuri Jhadhav", issue: "Will Gap", team: "Narendra", note: "Currently under TB medication" },
  { name: "Shivani Singh", issue: "Skill Gap", team: "Narendra" }
];

export const FUNNEL_STAGES = [
  { stage: "Dials", fill: "#94a3b8" },
  { stage: "Answered", fill: "#60a5fa" },
  { stage: "Counselled", fill: "#818cf8" },
  { stage: "Offers", fill: "#c084fc" },
  { stage: "Paid", fill: "#34d399" }
];