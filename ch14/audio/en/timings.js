window.TIMINGS = {
 "intro": {
  "dur": 7.176,
  "marks": {
   "vlsm": 2.366,
   "design": 4.384
  },
  "cues": [
   [
    0.1,
    "The last lesson of module eleven: variable length subnet masking, and how to plan the addresses of a whole network."
   ]
  ]
 },
 "waste": {
  "dur": 22.008,
  "marks": {
   "wans": 1.988,
   "big": 6.43,
   "mask27": 10.297,
   "links": 14.751,
   "each": 17.524,
   "total": 20.558
  },
  "cues": [
   [
    0.1,
    "Here is a network with four LANs, joined by three point-to-point WAN links."
   ],
   [
    4.607,
    "That makes seven subnets."
   ],
   [
    6.43,
    "The largest LAN, building D, needs twenty-eight hosts."
   ],
   [
    10.297,
    "A slash twenty-seven gives eight subnets of thirty hosts, so it fits."
   ],
   [
    14.751,
    "But a WAN link needs only two addresses."
   ],
   [
    17.524,
    "Each slash twenty-seven link wastes twenty-eight of them: eighty-four in total."
   ]
  ]
 },
 "vlsm": {
  "dur": 24.48,
  "marks": {
   "spare": 5.519,
   "last": 8.579,
   "split": 14.568,
   "use": 18.488,
   "left": 20.219
  },
  "cues": [
   [
    0.1,
    "VLSM, variable length subnet masking, fixes this by subnetting a subnet."
   ],
   [
    5.519,
    "Keep the four LAN subnets as slash twenty-sevens."
   ],
   [
    8.579,
    "Take a spare slash twenty-seven, 192.168.20.224, and split it into eight slash thirties, of four addresses each."
   ],
   [
    18.488,
    "Three of them serve the WAN links, and five are left for later."
   ],
   [
    21.951,
    "No big blocks are wasted on links."
   ]
  ]
 },
 "rule": {
  "dur": 11.736,
  "marks": {
   "largest": 2.092,
   "next": 4.241,
   "smallest": 5.478
  },
  "cues": [
   [
    0.1,
    "The rule for VLSM: always start with the largest subnet, then the next largest, until the smallest one is placed."
   ],
   [
    7.55,
    "Placing big blocks first keeps every subnet on a clean boundary."
   ]
  ]
 },
 "q1": {
  "dur": 2.64,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Subnet a subnet."
   ]
  ]
 },
 "example": {
  "dur": 34.2,
  "marks": {
   "s60": 12.537,
   "s28": 18.357,
   "s12": 23.54,
   "s2": 27.849,
   "free": 31.066
  },
  "cues": [
   [
    0.1,
    "Let's try one."
   ],
   [
    1.248,
    "From 192.168.1.0/24, we need four subnets: sixty hosts, twenty-eight hosts, twelve hosts, and a two-host WAN link."
   ],
   [
    12.537,
    "Sixty hosts need six host bits: a slash twenty-six, from dot zero to dot sixty-three."
   ],
   [
    18.357,
    "Twenty-eight hosts need five: a slash twenty-seven, starting at dot sixty-four."
   ],
   [
    23.54,
    "Twelve hosts need four: a slash twenty-eight at dot ninety-six."
   ],
   [
    27.849,
    "And the link takes a slash thirty at dot one twelve."
   ],
   [
    31.066,
    "Everything from dot one sixteen up is still free."
   ]
  ]
 },
 "q2": {
  "dur": 2.712,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Place the next subnet."
   ]
  ]
 },
 "plan": {
  "dur": 20.52,
  "marks": {
   "s1": 5.349,
   "s2": 9.347,
   "s3": 12.029,
   "s4": 16.339
  },
  "cues": [
   [
    0.1,
    "VLSM is one tool in a bigger job: planning the addresses of a whole network."
   ],
   [
    5.349,
    "First, study the network, and how each area will be divided."
   ],
   [
    9.347,
    "Count the subnets, and the hosts in each one."
   ],
   [
    12.029,
    "Decide which parts use private addresses, and which need public ones."
   ],
   [
    16.339,
    "And plan the DHCP address pools, and the VLAN pools."
   ]
  ]
 },
 "devices": {
  "dur": 30.216,
  "marks": {
   "clients": 3.162,
   "servers": 9.581,
   "public": 13.409,
   "inter": 17.863,
   "gw": 22.876,
   "pattern": 26.131
  },
  "cues": [
   [
    0.1,
    "Different devices get addresses in different ways."
   ],
   [
    3.162,
    "End users' computers mostly use DHCP: fewer errors, and less work for support staff."
   ],
   [
    9.581,
    "Servers and printers need predictable, static addresses."
   ],
   [
    13.409,
    "Servers reached from the internet need a public address, usually through NAT."
   ],
   [
    17.863,
    "Switches and other intermediary devices get addresses for management and monitoring."
   ],
   [
    22.876,
    "And the router is the gateway for the hosts in its network."
   ],
   [
    26.131,
    "It helps to use the same pattern in every subnet, like this example."
   ]
  ]
 },
 "q3": {
  "dur": 3.144,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Static or DHCP?"
   ]
  ]
 },
 "wrap": {
  "dur": 19.416,
  "marks": {
   "w1": 1.118,
   "w2": 4.646,
   "w3": 9.36,
   "w4": 13.084,
   "end": 17.446
  },
  "cues": [
   [
    0.1,
    "To sum up."
   ],
   [
    1.118,
    "Equal-size subnets waste addresses on small links."
   ],
   [
    4.646,
    "VLSM subnets a subnet, so each subnet gets the size it needs."
   ],
   [
    9.36,
    "Place the largest subnet first, and work down to the smallest."
   ],
   [
    13.084,
    "Plan the whole network, and give each kind of device its own addressing pattern."
   ],
   [
    17.446,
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
  "dur": 4.68,
  "marks": {},
  "cues": [
   [
    0.1,
    "Well done."
   ],
   [
    1.092,
    "That is the end of module eleven: IPv4 addressing."
   ]
  ]
 }
};
