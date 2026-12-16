window.TIMINGS = {
 "intro": {
  "dur": 11.102,
  "marks": {
   "plan": 3.27,
   "parts": 6.498
  },
  "cues": [
   [
    0.1,
    "Module eleven: IPv4 addressing."
   ],
   [
    3.27,
    "This first lesson is about the structure of an address: its network part, its host part, and the mask that tells them apart."
   ]
  ]
 },
 "parts": {
  "dur": 28.865,
  "marks": {
   "addr": 3.433,
   "bits": 12.036,
   "two": 15.821,
   "net": 18.251,
   "host": 22.845,
   "street": 25.98
  },
  "cues": [
   [
    0.1,
    "Every device on an IP network needs an address."
   ],
   [
    3.433,
    "An IPv4 address like 192.168.10.10 is written as four numbers, called octets."
   ],
   [
    12.036,
    "Underneath, it is thirty-two bits: eight bits per octet."
   ],
   [
    15.821,
    "Those bits split into two portions."
   ],
   [
    18.251,
    "The network portion is the same for every device on the same network."
   ],
   [
    22.845,
    "The host portion is unique to each device."
   ],
   [
    25.98,
    "It is like a street name and a house number."
   ]
  ]
 },
 "binary": {
  "dur": 16.248,
  "marks": {
   "cols": 3.015,
   "pick": 9.795,
   "res": 13.15
  },
  "cues": [
   [
    0.1,
    "How does 192 become eight bits?"
   ],
   [
    3.015,
    "Each bit has a place value: 128, sixty-four, thirty-two, sixteen, eight, four, two and one."
   ],
   [
    9.795,
    "192 is 128 plus sixty-four, so its bits are one, one, then six zeros."
   ]
  ]
 },
 "mask": {
  "dur": 22.152,
  "marks": {
   "mask": 4.896,
   "ones": 12.883,
   "zeros": 15.658,
   "compare": 17.863
  },
  "cues": [
   [
    0.1,
    "So where does the network portion end?"
   ],
   [
    2.365,
    "The address alone does not say."
   ],
   [
    4.896,
    "That is the job of the subnet mask, here 255.255.255.0."
   ],
   [
    12.883,
    "A one in the mask marks a network bit, and a zero marks a host bit."
   ],
   [
    17.863,
    "The mask is compared with the address bit by bit, from left to right."
   ]
  ]
 },
 "anding": {
  "dur": 26.697,
  "marks": {
   "rule": 2.388,
   "rule2": 6.556,
   "apply": 8.994,
   "o123": 12.639,
   "o4": 17.446,
   "result": 20.778
  },
  "cues": [
   [
    0.1,
    "That comparison is called anding."
   ],
   [
    2.388,
    "The logical AND gives one only when both bits are one."
   ],
   [
    6.556,
    "Anything with a zero gives zero."
   ],
   [
    8.994,
    "AND the address with the mask, one octet at a time."
   ],
   [
    12.639,
    "Where the mask is 255, the octet passes through unchanged."
   ],
   [
    17.446,
    "Where the mask is zero, the octet becomes zero."
   ],
   [
    20.778,
    "The result is the network address: 192.168.10.0."
   ]
  ]
 },
 "q1": {
  "dur": 2.691,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    0.813,
    "AND an address with its mask."
   ]
  ]
 },
 "prefix": {
  "dur": 31.713,
  "marks": {
   "count": 5.174,
   "slash": 13.51,
   "table": 17.55,
   "last": 19.419
  },
  "cues": [
   [
    0.1,
    "Writing the whole mask is long, so we usually write a prefix length instead."
   ],
   [
    5.174,
    "Count the ones in the mask: 255.255.255.0 has twenty-four."
   ],
   [
    13.51,
    "Write that after a slash: slash twenty-four."
   ],
   [
    17.55,
    "Here are the common masks."
   ],
   [
    19.419,
    "In the last octet, each extra one bit adds the next place value: 128, then 192, 224, 240, 248, and 252, which is slash thirty."
   ]
  ]
 },
 "q2": {
  "dur": 2.351,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    0.627,
    "Match masks and prefixes."
   ]
  ]
 },
 "three": {
  "dur": 33.019,
  "marks": {
   "netaddr": 3.758,
   "first": 9.853,
   "last": 14.195,
   "bc": 18.827,
   "usable": 25.782
  },
  "cues": [
   [
    0.1,
    "Inside every network there are three kinds of addresses."
   ],
   [
    3.758,
    "With all host bits set to zero, you get the network address: it names the network itself."
   ],
   [
    9.853,
    "Host bits ending in a single one give the first host address."
   ],
   [
    14.195,
    "Host bits all ones, except the last, give the last host address."
   ],
   [
    18.827,
    "And with all host bits set to one, you get the broadcast address, which reaches every host on the network."
   ],
   [
    25.782,
    "So a slash twenty-four network has two hundred fifty-six addresses, and two hundred fifty-four of them can be given to hosts."
   ]
  ]
 },
 "q3": {
  "dur": 2.325,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    0.673,
    "Find the special addresses."
   ]
  ]
 },
 "wrap": {
  "dur": 27.193,
  "marks": {
   "w1": 1.064,
   "w2": 7.299,
   "w3": 12.465,
   "w4": 19.164,
   "end": 25.166
  },
  "cues": [
   [
    0.1,
    "To sum up."
   ],
   [
    1.064,
    "An IPv4 address is thirty-two bits: a network portion and a host portion."
   ],
   [
    7.299,
    "The subnet mask marks them: ones for network, zeros for host."
   ],
   [
    12.465,
    "ANDing the address with the mask gives the network address, and the prefix length counts the mask's ones."
   ],
   [
    19.164,
    "Host bits all zeros give the network address; all ones give the broadcast address."
   ],
   [
    25.166,
    "Now try the lesson practice."
   ]
  ]
 },
 "final1": {
  "dur": 2.456,
  "marks": {},
  "cues": [
   [
    0.1,
    "Lesson practice."
   ],
   [
    1.126,
    "Put it all together."
   ]
  ]
 },
 "finish": {
  "dur": 5.251,
  "marks": {},
  "cues": [
   [
    0.1,
    "Well done."
   ],
   [
    0.639,
    "Next: unicast, broadcast and multicast, and the types of addresses."
   ]
  ]
 }
};
