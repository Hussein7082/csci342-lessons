window.TIMINGS = {
 "intro": {
  "dur": 6.192,
  "marks": {
   "seg": 1.194,
   "sub": 3.655
  },
  "cues": [
   [
    0.1,
    "Lesson three: why networks are split into smaller pieces, and how to split them."
   ],
   [
    4.946,
    "That is subnetting."
   ]
  ]
 },
 "domains": {
  "dur": 22.752,
  "marks": {
   "arp": 2.68,
   "switch": 9.06,
   "router": 13.774,
   "domain": 16.391
  },
  "cues": [
   [
    0.1,
    "Many protocols rely on broadcasts."
   ],
   [
    2.68,
    "ARP uses them to find other devices, and hosts send DHCP discovers as broadcasts."
   ],
   [
    9.06,
    "A switch forwards a broadcast out of every port, except the one it came in on."
   ],
   [
    13.774,
    "A router does not forward broadcasts."
   ],
   [
    16.391,
    "So each router interface connects its own broadcast domain, and a broadcast stays inside its domain."
   ]
  ]
 },
 "large": {
  "dur": 33.816,
  "marks": {
   "slow": 4.254,
   "fix": 8.37,
   "split": 12.784,
   "two": 18.279,
   "stay": 29.985
  },
  "cues": [
   [
    0.1,
    "In a large broadcast domain, many hosts send many broadcasts, and every host must handle every one of them."
   ],
   [
    6.652,
    "The network slows down."
   ],
   [
    8.37,
    "The fix is to make smaller broadcast domains."
   ],
   [
    11.547,
    "That is subnetting."
   ],
   [
    12.784,
    "For example, split 172.16.0.0/16 into 172.16.0.0/24 and 172.16.1.0/24, with two hundred users each."
   ],
   [
    29.985,
    "Now each broadcast reaches only its own two hundred hosts."
   ]
  ]
 },
 "reasons": {
  "dur": 18.648,
  "marks": {
   "perf": 2.251,
   "sec": 5.271,
   "fewer": 8.904,
   "by": 12.732,
   "func": 15.519,
   "type": 17.198
  },
  "cues": [
   [
    0.1,
    "Subnetting has three benefits."
   ],
   [
    2.251,
    "It reduces traffic and improves performance."
   ],
   [
    5.271,
    "It lets you apply security policies between subnets."
   ],
   [
    8.904,
    "And fewer devices suffer from abnormal broadcast traffic."
   ],
   [
    12.732,
    "Networks are often subnetted by location, by group or function, or by device type."
   ]
  ]
 },
 "q1": {
  "dur": 2.784,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Broadcast domains."
   ]
  ]
 },
 "borrow": {
  "dur": 34.68,
  "marks": {
   "borrow": 1.639,
   "one": 5.428,
   "formula": 11.56,
   "hosts": 16.652,
   "table": 23.631,
   "end30": 30.441
  },
  "cues": [
   [
    0.1,
    "How do we make subnets?"
   ],
   [
    1.639,
    "We borrow bits from the host portion and give them to the network portion."
   ],
   [
    5.428,
    "Starting from a slash twenty-four, borrowing one bit gives a slash twenty-five: two subnets."
   ],
   [
    11.56,
    "Each borrowed bit doubles the number of subnets: two to the power of the borrowed bits."
   ],
   [
    16.652,
    "The hosts left per subnet are two to the power of the host bits, minus two, for the network and broadcast addresses."
   ],
   [
    23.631,
    "So a slash twenty-six gives four subnets of sixty-two hosts, and a slash twenty-seven eight subnets of thirty, down to a slash thirty: sixty-four subnets of two hosts."
   ]
  ]
 },
 "example": {
  "dur": 28.584,
  "marks": {
   "bits": 6.43,
   "size": 11.469,
   "s0": 14.672,
   "s64": 16.547,
   "s128": 17.654,
   "s192": 18.735,
   "first": 20.089
  },
  "cues": [
   [
    0.1,
    "Let's split 192.168.1.0/24 into four subnets."
   ],
   [
    6.43,
    "Four subnets need two borrowed bits, so the prefix becomes slash twenty-six."
   ],
   [
    11.469,
    "Each subnet is sixty-four addresses wide."
   ],
   [
    14.672,
    "The subnets start at zero, sixty-four, one twenty-eight, and one ninety-two."
   ],
   [
    20.089,
    "In the first subnet, the network address is dot zero, the hosts run from dot one to dot sixty-two, and the broadcast is dot sixty-three."
   ]
  ]
 },
 "q2": {
  "dur": 2.904,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Count subnets and hosts."
   ]
  ]
 },
 "plan": {
  "dur": 28.08,
  "marks": {
   "hosts": 2.782,
   "nets": 5.204,
   "ex": 7.107,
   "need": 15.857,
   "pick": 19.907,
   "check1": 22.797,
   "check2": 25.18
  },
  "cues": [
   [
    0.1,
    "When you plan subnets, two numbers matter: the number of hosts in the biggest subnet, and the number of subnets you need."
   ],
   [
    7.107,
    "Here is an example."
   ],
   [
    8.422,
    "Headquarters gets 172.16.0.0/22 from its provider: ten host bits."
   ],
   [
    15.857,
    "It needs ten subnets, and the largest needs forty addresses."
   ],
   [
    19.907,
    "Borrowing four bits gives a slash twenty-six: sixteen subnets, enough for ten, with sixty-two hosts each, enough for forty."
   ]
  ]
 },
 "public": {
  "dur": 19.848,
  "marks": {
   "intranet": 1.86,
   "dmz": 14.295
  },
  "cues": [
   [
    0.1,
    "One more planning choice."
   ],
   [
    1.86,
    "A company's internal network, its intranet, usually uses private addresses, such as ten dot zero dot zero dot zero slash eight, subnetted on a slash sixteen or slash twenty-four boundary."
   ],
   [
    14.295,
    "Servers that face the internet sit in a DMZ, and they need public addresses."
   ]
  ]
 },
 "q3": {
  "dur": 2.544,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Choose a prefix."
   ]
  ]
 },
 "wrap": {
  "dur": 23.52,
  "marks": {
   "w1": 1.118,
   "w2": 5.649,
   "w3": 10.61,
   "w4": 17.211,
   "end": 21.547
  },
  "cues": [
   [
    0.1,
    "To sum up."
   ],
   [
    1.118,
    "Routers stop broadcasts; each router interface is a broadcast domain."
   ],
   [
    5.649,
    "Subnetting makes smaller domains, for better performance, security and control."
   ],
   [
    10.61,
    "Borrowing n bits makes two to the n subnets; h host bits give two to the h, minus two, hosts."
   ],
   [
    17.211,
    "Pick a prefix that fits both the number of subnets and the largest subnet."
   ],
   [
    21.547,
    "Now try the lesson practice."
   ]
  ]
 },
 "final1": {
  "dur": 2.928,
  "marks": {},
  "cues": [
   [
    0.1,
    "Lesson practice."
   ],
   [
    1.547,
    "Put it all together."
   ]
  ]
 },
 "finish": {
  "dur": 4.632,
  "marks": {},
  "cues": [
   [
    0.1,
    "Well done."
   ],
   [
    1.092,
    "Next: VLSM, and structured design."
   ]
  ]
 }
};
