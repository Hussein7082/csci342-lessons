window.TIMINGS = {
 "intro": {
  "dur": 6.504,
  "marks": {
   "casts": 0.948,
   "types": 2.821
  },
  "cues": [
   [
    0.1,
    "Lesson two: the three ways to send a packet, and the different types of IPv4 addresses."
   ]
  ]
 },
 "unicast": {
  "dur": 17.789,
  "marks": {
   "send": 3.491,
   "only": 13.712,
   "most": 15.151
  },
  "cues": [
   [
    0.1,
    "The first way is unicast: one sender, one receiver."
   ],
   [
    3.491,
    "Here the PC at 172.16.4.1 sends a packet to the printer at 172.16.4.253."
   ],
   [
    13.712,
    "Only the printer takes it."
   ],
   [
    15.151,
    "Most traffic on a network is unicast."
   ]
  ]
 },
 "broadcast": {
  "dur": 26.358,
  "marks": {
   "send": 3.688,
   "all": 6.138,
   "addr": 9.098,
   "use": 19.199
  },
  "cues": [
   [
    0.1,
    "The second way is broadcast: one sender, every host."
   ],
   [
    3.688,
    "The same PC sends one packet, and every host on its network receives a copy."
   ],
   [
    9.098,
    "A broadcast goes to an address with all host bits set to one, such as 255.255.255.255."
   ],
   [
    19.199,
    "Protocols like ARP and DHCP use broadcasts to find other devices."
   ]
  ]
 },
 "multicast": {
  "dur": 27.664,
  "marks": {
   "send": 4.094,
   "group": 11.084,
   "skip": 14.369,
   "range": 16.378
  },
  "cues": [
   [
    0.1,
    "The third way is multicast: one sender, a group."
   ],
   [
    4.094,
    "The PC sends a packet to the group address 224.10.10.5."
   ],
   [
    11.084,
    "Only the hosts that joined that group receive it; the others ignore it."
   ],
   [
    16.378,
    "Multicast addresses run from 224.0.0.0 to 239.255.255.255."
   ]
  ]
 },
 "q1": {
  "dur": 2.769,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    0.65,
    "Unicast, broadcast or multicast?"
   ]
  ]
 },
 "private": {
  "dur": 38.113,
  "marks": {
   "public": 2.016,
   "private": 8.564,
   "rfc": 16.865,
   "b10": 21.393,
   "b172": 25.085,
   "b192": 32.655
  },
  "cues": [
   [
    0.1,
    "Now, the types of addresses."
   ],
   [
    2.016,
    "Public addresses are unique on the internet."
   ],
   [
    4.861,
    "Internet providers route them between their routers."
   ],
   [
    8.564,
    "Private addresses are not routed on the internet."
   ],
   [
    12.001,
    "Any organization can reuse them inside its own network."
   ],
   [
    16.865,
    "RFC 1918 sets aside three private blocks: ten dot zero dot zero dot zero, slash eight; 172.16.0.0, slash twelve, which runs up to 172.31.255.255; and 192.168.0.0, slash sixteen."
   ]
  ]
 },
 "nat": {
  "dur": 21.081,
  "marks": {
   "edge": 3.618,
   "out": 10.283,
   "swap": 13.723,
   "back": 15.612
  },
  "cues": [
   [
    0.1,
    "So how does a host with a private address reach the internet?"
   ],
   [
    3.618,
    "The edge router, where the network meets the internet provider, runs NAT: network address translation."
   ],
   [
    10.283,
    "As a packet leaves, NAT swaps its private source address for the router's public address."
   ],
   [
    15.612,
    "Replies come back to the public address, and NAT sends them on to the right inside host."
   ]
  ]
 },
 "special": {
  "dur": 29.492,
  "marks": {
   "loop": 1.741,
   "loopuse": 10.259,
   "link": 16.401,
   "apipa": 21.335
  },
  "cues": [
   [
    0.1,
    "Two more special ranges."
   ],
   [
    1.741,
    "Loopback addresses start with 127."
   ],
   [
    5.104,
    "The usual one is 127.0.0.1."
   ],
   [
    10.259,
    "A packet sent there never leaves the host: it tests that TCP/IP works."
   ],
   [
    16.401,
    "Link-local addresses start with 169.254."
   ],
   [
    21.335,
    "A Windows host gives itself one when it cannot reach a DHCP server."
   ],
   [
    26.687,
    "They are also called APIPA addresses."
   ]
  ]
 },
 "classful": {
  "dur": 38.113,
  "marks": {
   "classes": 1.854,
   "a": 8.158,
   "b": 13.115,
   "c": 17.794,
   "de": 22.856,
   "waste": 26.389,
   "classless": 33.584
  },
  "cues": [
   [
    0.1,
    "Finally, some history."
   ],
   [
    1.854,
    "In nineteen eighty-one, addresses were handed out in classes, decided by the first octet."
   ],
   [
    8.158,
    "Class A: zero to one twenty-seven, with a slash eight network."
   ],
   [
    13.115,
    "Class B: one twenty-eight to one ninety-one, slash sixteen."
   ],
   [
    17.794,
    "Class C: one ninety-two to two twenty-three, slash twenty-four."
   ],
   [
    22.856,
    "Class D is multicast, and class E is reserved."
   ],
   [
    26.389,
    "Classes wasted many addresses: a company needing a thousand hosts got a whole class B of sixty-five thousand."
   ],
   [
    33.584,
    "Today we use classless addressing, where any prefix length can be used."
   ]
  ]
 },
 "q2": {
  "dur": 1.855,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    0.615,
    "Sort the addresses."
   ]
  ]
 },
 "wrap": {
  "dur": 28.735,
  "marks": {
   "w1": 1.192,
   "w2": 6.916,
   "w3": 14.532,
   "w4": 18.978,
   "end": 26.826
  },
  "cues": [
   [
    0.1,
    "To sum up."
   ],
   [
    1.192,
    "Unicast goes to one host, broadcast to every host, multicast to a group."
   ],
   [
    6.916,
    "Private addresses, from RFC 1918, are not routed on the internet; public addresses are."
   ],
   [
    14.532,
    "NAT on the edge router swaps private addresses for a public one."
   ],
   [
    18.978,
    "Loopback is 127.0.0.1; link-local is 169.254."
   ],
   [
    26.826,
    "Now try the lesson practice."
   ]
  ]
 },
 "final1": {
  "dur": 2.325,
  "marks": {},
  "cues": [
   [
    0.1,
    "Lesson practice."
   ],
   [
    1.022,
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
    1.057,
    "Next: network segmentation and subnetting."
   ]
  ]
 }
};
