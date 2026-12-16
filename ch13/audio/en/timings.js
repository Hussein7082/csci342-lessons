window.TIMINGS = {
 "intro": {
  "dur": 7.053,
  "marks": {
   "seg": 1.134,
   "sub": 3.936
  },
  "cues": [
   [
    0.1,
    "Lesson three: why networks are split into smaller pieces, and how to split them."
   ],
   [
    5.441,
    "That is subnetting."
   ]
  ]
 },
 "domains": {
  "dur": 25.809,
  "marks": {
   "arp": 2.771,
   "switch": 10.364,
   "router": 16.122,
   "domain": 18.653
  },
  "cues": [
   [
    0.1,
    "Many protocols rely on broadcasts."
   ],
   [
    2.771,
    "ARP uses them to find other devices, and hosts send DHCP discovers as broadcasts."
   ],
   [
    10.364,
    "A switch forwards a broadcast out of every port, except the one it came in on."
   ],
   [
    16.122,
    "A router does not forward broadcasts."
   ],
   [
    18.653,
    "So each router interface connects its own broadcast domain, and a broadcast stays inside its domain."
   ]
  ]
 },
 "large": {
  "dur": 37.277,
  "marks": {
   "slow": 4.644,
   "fix": 9.586,
   "split": 14.741,
   "two": 21.015,
   "stay": 33.352
  },
  "cues": [
   [
    0.1,
    "In a large broadcast domain, many hosts send many broadcasts, and every host must handle every one of them."
   ],
   [
    7.972,
    "The network slows down."
   ],
   [
    9.586,
    "The fix is to make smaller broadcast domains."
   ],
   [
    12.93,
    "That is subnetting."
   ],
   [
    14.741,
    "For example, split 172.16.0.0/16 into 172.16.0.0/24 and 172.16.1.0/24, with two hundred users each."
   ],
   [
    33.352,
    "Now each broadcast reaches only its own two hundred hosts."
   ]
  ]
 },
 "reasons": {
  "dur": 22.335,
  "marks": {
   "perf": 2.481,
   "sec": 6.254,
   "fewer": 10.248,
   "by": 15.356,
   "func": 18.549,
   "type": 20.557
  },
  "cues": [
   [
    0.1,
    "Subnetting has three benefits."
   ],
   [
    2.481,
    "It reduces traffic and improves performance."
   ],
   [
    6.254,
    "It lets you apply security policies between subnets."
   ],
   [
    10.248,
    "And fewer devices suffer from abnormal broadcast traffic."
   ],
   [
    15.356,
    "Networks are often subnetted by location, by group or function, or by device type."
   ]
  ]
 },
 "q1": {
  "dur": 1.985,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    0.592,
    "Broadcast domains."
   ]
  ]
 },
 "borrow": {
  "dur": 38.531,
  "marks": {
   "borrow": 1.621,
   "one": 6.254,
   "formula": 12.744,
   "hosts": 18.421,
   "table": 26.293,
   "end30": 34.315
  },
  "cues": [
   [
    0.1,
    "How do we make subnets?"
   ],
   [
    1.621,
    "We borrow bits from the host portion and give them to the network portion."
   ],
   [
    6.254,
    "Starting from a slash twenty-four, borrowing one bit gives a slash twenty-five: two subnets."
   ],
   [
    12.744,
    "Each borrowed bit doubles the number of subnets: two to the power of the borrowed bits."
   ],
   [
    18.421,
    "The hosts left per subnet are two to the power of the host bits, minus two, for the network and broadcast addresses."
   ],
   [
    26.293,
    "So a slash twenty-six gives four subnets of sixty-two hosts, and a slash twenty-seven eight subnets of thirty, down to a slash thirty: sixty-four subnets of two hosts."
   ]
  ]
 },
 "example": {
  "dur": 30.929,
  "marks": {
   "bits": 7.473,
   "size": 13.22,
   "s0": 16.18,
   "s64": 18.158,
   "s128": 19.075,
   "s192": 20.166,
   "first": 21.544
  },
  "cues": [
   [
    0.1,
    "Let's split 192.168.1.0/24 into four subnets."
   ],
   [
    7.473,
    "Four subnets need two borrowed bits, so the prefix becomes slash twenty-six."
   ],
   [
    13.22,
    "Each subnet is sixty-four addresses wide."
   ],
   [
    16.18,
    "The subnets start at zero, sixty-four, one twenty-eight, and one ninety-two."
   ],
   [
    21.544,
    "In the first subnet, the network address is dot zero, the hosts run from dot one to dot sixty-two, and the broadcast is dot sixty-three."
   ]
  ]
 },
 "q2": {
  "dur": 2.168,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    0.615,
    "Count subnets and hosts."
   ]
  ]
 },
 "plan": {
  "dur": 31.164,
  "marks": {
   "hosts": 2.701,
   "nets": 5.143,
   "ex": 7.438,
   "need": 18.282,
   "pick": 22.682,
   "check1": 25.542,
   "check2": 27.86
  },
  "cues": [
   [
    0.1,
    "When you plan subnets, two numbers matter: the number of hosts in the biggest subnet, and the number of subnets you need."
   ],
   [
    7.438,
    "Here is an example."
   ],
   [
    8.855,
    "Headquarters gets 172.16.0.0/22 from its provider: ten host bits."
   ],
   [
    18.282,
    "It needs ten subnets, and the largest needs forty addresses."
   ],
   [
    22.682,
    "Borrowing four bits gives a slash twenty-six: sixteen subnets, enough for ten, with sixty-two hosts each, enough for forty."
   ]
  ]
 },
 "public": {
  "dur": 22.57,
  "marks": {
   "intranet": 1.416,
   "dmz": 16.413
  },
  "cues": [
   [
    0.1,
    "One more planning choice."
   ],
   [
    1.416,
    "A company's internal network, its intranet, usually uses private addresses, such as ten dot zero dot zero dot zero slash eight, subnetted on a slash sixteen or slash twenty-four boundary."
   ],
   [
    16.413,
    "Servers that face the internet sit in a DMZ, and they need public addresses."
   ]
  ]
 },
 "q3": {
  "dur": 1.802,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    0.511,
    "Choose a prefix."
   ]
  ]
 },
 "wrap": {
  "dur": 26.749,
  "marks": {
   "w1": 0.755,
   "w2": 6.057,
   "w3": 11.769,
   "w4": 19.803,
   "end": 24.702
  },
  "cues": [
   [
    0.1,
    "To sum up."
   ],
   [
    0.755,
    "Routers stop broadcasts; each router interface is a broadcast domain."
   ],
   [
    6.057,
    "Subnetting makes smaller domains, for better performance, security and control."
   ],
   [
    11.769,
    "Borrowing n bits makes two to the n subnets; h host bits give two to the h, minus two, hosts."
   ],
   [
    19.803,
    "Pick a prefix that fits both the number of subnets and the largest subnet."
   ],
   [
    24.702,
    "Now try the lesson practice."
   ]
  ]
 },
 "final1": {
  "dur": 2.534,
  "marks": {},
  "cues": [
   [
    0.1,
    "Lesson practice."
   ],
   [
    1.173,
    "Put it all together."
   ]
  ]
 },
 "finish": {
  "dur": 3.344,
  "marks": {},
  "cues": [
   [
    0.1,
    "Well done."
   ],
   [
    0.639,
    "Next: VLSM, and structured design."
   ]
  ]
 }
};
