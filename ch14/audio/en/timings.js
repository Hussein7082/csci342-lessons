window.TIMINGS = {
 "intro": {
  "dur": 7.471,
  "marks": {
   "vlsm": 2.411,
   "design": 4.621
  },
  "cues": [
   [
    0.1,
    "The last lesson of module eleven: variable length subnet masking, and how to plan the addresses of a whole network."
   ]
  ]
 },
 "waste": {
  "dur": 21.682,
  "marks": {
   "wans": 1.846,
   "big": 5.909,
   "mask27": 9.412,
   "links": 14.346,
   "each": 16.765,
   "total": 20.198
  },
  "cues": [
   [
    0.1,
    "Here is a network with four LANs, joined by three point-to-point WAN links."
   ],
   [
    4.129,
    "That makes seven subnets."
   ],
   [
    5.909,
    "The largest LAN, building D, needs twenty-eight hosts."
   ],
   [
    9.412,
    "A slash twenty-seven gives eight subnets of thirty hosts, so it fits."
   ],
   [
    14.346,
    "But a WAN link needs only two addresses."
   ],
   [
    16.765,
    "Each slash twenty-seven link wastes twenty-eight of them: eighty-four in total."
   ]
  ]
 },
 "vlsm": {
  "dur": 28.369,
  "marks": {
   "spare": 6.44,
   "last": 9.865,
   "split": 17.515,
   "use": 21.927,
   "left": 23.881
  },
  "cues": [
   [
    0.1,
    "VLSM, variable length subnet masking, fixes this by subnetting a subnet."
   ],
   [
    6.44,
    "Keep the four LAN subnets as slash twenty-sevens."
   ],
   [
    9.865,
    "Take a spare slash twenty-seven, 192.168.20.224, and split it into eight slash thirties, of four addresses each."
   ],
   [
    21.927,
    "Three of them serve the WAN links, and five are left for later."
   ],
   [
    25.665,
    "No big blocks are wasted on links."
   ]
  ]
 },
 "rule": {
  "dur": 12.487,
  "marks": {
   "largest": 1.796,
   "next": 4.222,
   "smallest": 5.639
  },
  "cues": [
   [
    0.1,
    "The rule for VLSM: always start with the largest subnet, then the next largest, until the smallest one is placed."
   ],
   [
    8.135,
    "Placing big blocks first keeps every subnet on a clean boundary."
   ]
  ]
 },
 "q1": {
  "dur": 1.855,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    0.615,
    "Subnet a subnet."
   ]
  ]
 },
 "example": {
  "dur": 37.851,
  "marks": {
   "s60": 12.906,
   "s28": 19.617,
   "s12": 25.631,
   "s2": 30.38,
   "free": 34.153
  },
  "cues": [
   [
    0.1,
    "Let's try one."
   ],
   [
    1.157,
    "From 192.168.1.0/24, we need four subnets: sixty hosts, twenty-eight hosts, twelve hosts, and a two-host WAN link."
   ],
   [
    12.906,
    "Sixty hosts need six host bits: a slash twenty-six, from dot zero to dot sixty-three."
   ],
   [
    19.617,
    "Twenty-eight hosts need five: a slash twenty-seven, starting at dot sixty-four."
   ],
   [
    25.631,
    "Twelve hosts need four: a slash twenty-eight at dot ninety-six."
   ],
   [
    30.38,
    "And the link takes a slash thirty at dot one twelve."
   ],
   [
    34.153,
    "Everything from dot one sixteen up is still free."
   ]
  ]
 },
 "q2": {
  "dur": 2.22,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    0.685,
    "Place the next subnet."
   ]
  ]
 },
 "plan": {
  "dur": 21.551,
  "marks": {
   "s1": 5.789,
   "s2": 9.934,
   "s3": 12.674,
   "s4": 17.295
  },
  "cues": [
   [
    0.1,
    "VLSM is one tool in a bigger job: planning the addresses of a whole network."
   ],
   [
    5.789,
    "First, study the network, and how each area will be divided."
   ],
   [
    9.934,
    "Count the subnets, and the hosts in each one."
   ],
   [
    12.674,
    "Decide which parts use private addresses, and which need public ones."
   ],
   [
    17.295,
    "And plan the DHCP address pools, and the VLAN pools."
   ]
  ]
 },
 "devices": {
  "dur": 34.168,
  "marks": {
   "clients": 3.019,
   "servers": 10.201,
   "public": 13.998,
   "inter": 19.292,
   "gw": 25.329,
   "pattern": 29.23
  },
  "cues": [
   [
    0.1,
    "Different devices get addresses in different ways."
   ],
   [
    3.019,
    "End users' computers mostly use DHCP: fewer errors, and less work for support staff."
   ],
   [
    10.201,
    "Servers and printers need predictable, static addresses."
   ],
   [
    13.998,
    "Servers reached from the internet need a public address, usually through NAT."
   ],
   [
    19.292,
    "Switches and other intermediary devices get addresses for management and monitoring."
   ],
   [
    25.329,
    "And the router is the gateway for the hosts in its network."
   ],
   [
    29.23,
    "It helps to use the same pattern in every subnet, like this example."
   ]
  ]
 },
 "q3": {
  "dur": 2.22,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    0.627,
    "Static or DHCP?"
   ]
  ]
 },
 "wrap": {
  "dur": 20.428,
  "marks": {
   "w1": 0.766,
   "w2": 4.199,
   "w3": 9.783,
   "w4": 13.893,
   "end": 18.483
  },
  "cues": [
   [
    0.1,
    "To sum up."
   ],
   [
    0.766,
    "Equal-size subnets waste addresses on small links."
   ],
   [
    4.199,
    "VLSM subnets a subnet, so each subnet gets the size it needs."
   ],
   [
    9.783,
    "Place the largest subnet first, and work down to the smallest."
   ],
   [
    13.893,
    "Plan the whole network, and give each kind of device its own addressing pattern."
   ],
   [
    18.483,
    "Now try the lesson practice."
   ]
  ]
 },
 "final1": {
  "dur": 2.09,
  "marks": {},
  "cues": [
   [
    0.1,
    "Lesson practice."
   ],
   [
    0.894,
    "Put it all together."
   ]
  ]
 },
 "finish": {
  "dur": 4.963,
  "marks": {},
  "cues": [
   [
    0.1,
    "Well done."
   ],
   [
    0.925,
    "That is the end of module eleven: IPv4 addressing."
   ]
  ]
 }
};
