window.TIMINGS = {
 "intro": {
  "dur": 6.312,
  "marks": {
   "casts": 1.22,
   "types": 3.225
  },
  "cues": [
   [
    0.1,
    "Lesson two: the three ways to send a packet, and the different types of IPv4 addresses."
   ]
  ]
 },
 "unicast": {
  "dur": 17.928,
  "marks": {
   "send": 4.126,
   "only": 13.631,
   "most": 15.284
  },
  "cues": [
   [
    0.1,
    "The first way is unicast: one sender, one receiver."
   ],
   [
    4.126,
    "Here the PC at 172.16.4.1 sends a packet to the printer at 172.16.4.253."
   ],
   [
    13.631,
    "Only the printer takes it."
   ],
   [
    15.284,
    "Most traffic on a network is unicast."
   ]
  ]
 },
 "broadcast": {
  "dur": 24.288,
  "marks": {
   "send": 3.982,
   "all": 6.391,
   "addr": 9.152,
   "use": 18.774
  },
  "cues": [
   [
    0.1,
    "The second way is broadcast: one sender, every host."
   ],
   [
    3.982,
    "The same PC sends one packet, and every host on its network receives a copy."
   ],
   [
    9.152,
    "A broadcast goes to an address with all host bits set to one, such as 255.255.255.255."
   ],
   [
    18.774,
    "Protocols like ARP and DHCP use broadcasts to find other devices."
   ]
  ]
 },
 "multicast": {
  "dur": 23.952,
  "marks": {
   "send": 3.969,
   "group": 9.868,
   "skip": 12.498,
   "range": 13.787
  },
  "cues": [
   [
    0.1,
    "The third way is multicast: one sender, a group."
   ],
   [
    3.969,
    "The PC sends a packet to the group address 224.10.10.5."
   ],
   [
    9.868,
    "Only the hosts that joined that group receive it; the others ignore it."
   ],
   [
    13.787,
    "Multicast addresses run from 224.0.0.0 to 239.255.255.255."
   ]
  ]
 },
 "q1": {
  "dur": 4.272,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Unicast, broadcast or multicast?"
   ]
  ]
 },
 "private": {
  "dur": 34.488,
  "marks": {
   "public": 2.224,
   "private": 7.954,
   "rfc": 14.633,
   "b10": 18.54,
   "b172": 22.198,
   "b192": 29.62
  },
  "cues": [
   [
    0.1,
    "Now, the types of addresses."
   ],
   [
    2.224,
    "Public addresses are unique on the internet."
   ],
   [
    4.868,
    "Internet providers route them between their routers."
   ],
   [
    7.954,
    "Private addresses are not routed on the internet."
   ],
   [
    10.844,
    "Any organization can reuse them inside its own network."
   ],
   [
    14.633,
    "RFC 1918 sets aside three private blocks: ten dot zero dot zero dot zero, slash eight; 172.16.0.0, slash twelve, which runs up to 172.31.255.255; and 192.168.0.0, slash sixteen."
   ]
  ]
 },
 "nat": {
  "dur": 19.632,
  "marks": {
   "edge": 3.383,
   "out": 9.529,
   "swap": 12.615,
   "back": 14.685
  },
  "cues": [
   [
    0.1,
    "So how does a host with a private address reach the internet?"
   ],
   [
    3.383,
    "The edge router, where the network meets the internet provider, runs NAT: network address translation."
   ],
   [
    9.529,
    "As a packet leaves, NAT swaps its private source address for the router's public address."
   ],
   [
    14.685,
    "Replies come back to the public address, and NAT sends them on to the right inside host."
   ]
  ]
 },
 "special": {
  "dur": 25.296,
  "marks": {
   "loop": 1.834,
   "loopuse": 8.579,
   "link": 13.527,
   "apipa": 17.993
  },
  "cues": [
   [
    0.1,
    "Two more special ranges."
   ],
   [
    1.834,
    "Loopback addresses start with 127."
   ],
   [
    4.633,
    "The usual one is 127.0.0.1."
   ],
   [
    8.579,
    "A packet sent there never leaves the host: it tests that TCP/IP works."
   ],
   [
    13.527,
    "Link-local addresses start with 169.254."
   ],
   [
    17.993,
    "A Windows host gives itself one when it cannot reach a DHCP server."
   ],
   [
    22.797,
    "They are also called APIPA addresses."
   ]
  ]
 },
 "classful": {
  "dur": 36.0,
  "marks": {
   "classes": 1.99,
   "a": 7.902,
   "b": 12.459,
   "c": 16.717,
   "de": 21.001,
   "waste": 24.503,
   "classless": 31.586
  },
  "cues": [
   [
    0.1,
    "Finally, some history."
   ],
   [
    1.99,
    "In nineteen eighty-one, addresses were handed out in classes, decided by the first octet."
   ],
   [
    7.902,
    "Class A: zero to one twenty-seven, with a slash eight network."
   ],
   [
    12.459,
    "Class B: one twenty-eight to one ninety-one, slash sixteen."
   ],
   [
    16.717,
    "Class C: one ninety-two to two twenty-three, slash twenty-four."
   ],
   [
    21.001,
    "Class D is multicast, and class E is reserved."
   ],
   [
    24.503,
    "Classes wasted many addresses: a company needing a thousand hosts got a whole class B of sixty-five thousand."
   ],
   [
    31.586,
    "Today we use classless addressing, where any prefix length can be used."
   ]
  ]
 },
 "q2": {
  "dur": 2.736,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Sort the addresses."
   ]
  ]
 },
 "wrap": {
  "dur": 25.776,
  "marks": {
   "w1": 1.118,
   "w2": 6.43,
   "w3": 13.149,
   "w4": 16.73,
   "end": 23.813
  },
  "cues": [
   [
    0.1,
    "To sum up."
   ],
   [
    1.118,
    "Unicast goes to one host, broadcast to every host, multicast to a group."
   ],
   [
    6.43,
    "Private addresses, from RFC 1918, are not routed on the internet; public addresses are."
   ],
   [
    13.149,
    "NAT on the edge router swaps private addresses for a public one."
   ],
   [
    16.73,
    "Loopback is 127.0.0.1; link-local is 169.254."
   ],
   [
    23.813,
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
  "dur": 4.152,
  "marks": {},
  "cues": [
   [
    0.1,
    "Well done."
   ],
   [
    1.092,
    "Next: network segmentation and subnetting."
   ]
  ]
 }
};
