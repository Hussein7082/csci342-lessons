window.TIMINGS = {
 "intro": {
  "dur": 10.397,
  "marks": {
   "plan": 3.015,
   "parts": 6.13
  },
  "cues": [
   [
    0.1,
    "Module eleven: IPv4 addressing."
   ],
   [
    3.015,
    "This first lesson is about the structure of an address: its network part, its host part, and the mask that tells them apart."
   ]
  ]
 },
 "parts": {
  "dur": 29.91,
  "marks": {
   "addr": 3.17,
   "bits": 12.674,
   "two": 17.341,
   "net": 19.725,
   "host": 24.226,
   "street": 26.97
  },
  "cues": [
   [
    0.1,
    "Every device on an IP network needs an address."
   ],
   [
    3.17,
    "An IPv4 address like 192.168.10.10 is written as four numbers, called octets."
   ],
   [
    12.674,
    "Underneath, it is thirty-two bits: eight bits per octet."
   ],
   [
    17.341,
    "Those bits split into two portions."
   ],
   [
    19.725,
    "The network portion is the same for every device on the same network."
   ],
   [
    24.226,
    "The host portion is unique to each device."
   ],
   [
    26.97,
    "It is like a street name and a house number."
   ]
  ]
 },
 "binary": {
  "dur": 17.136,
  "marks": {
   "cols": 2.887,
   "pick": 9.981,
   "res": 13.591
  },
  "cues": [
   [
    0.1,
    "How does 192 become eight bits?"
   ],
   [
    2.887,
    "Each bit has a place value: 128, sixty-four, thirty-two, sixteen, eight, four, two and one."
   ],
   [
    9.981,
    "192 is 128 plus sixty-four, so its bits are one, one, then six zeros."
   ]
  ]
 },
 "mask": {
  "dur": 22.57,
  "marks": {
   "mask": 4.872,
   "ones": 13.115,
   "zeros": 15.902,
   "compare": 18.34
  },
  "cues": [
   [
    0.1,
    "So where does the network portion end?"
   ],
   [
    2.423,
    "The address alone does not say."
   ],
   [
    4.872,
    "That is the job of the subnet mask, here 255.255.255.0."
   ],
   [
    13.115,
    "A one in the mask marks a network bit, and a zero marks a host bit."
   ],
   [
    18.34,
    "The mask is compared with the address bit by bit, from left to right."
   ]
  ]
 },
 "anding": {
  "dur": 26.593,
  "marks": {
   "rule": 2.248,
   "rule2": 6.614,
   "apply": 8.982,
   "o123": 12.744,
   "o4": 17.574,
   "result": 20.801
  },
  "cues": [
   [
    0.1,
    "That comparison is called anding."
   ],
   [
    2.248,
    "The logical AND gives one only when both bits are one."
   ],
   [
    6.614,
    "Anything with a zero gives zero."
   ],
   [
    8.982,
    "AND the address with the mask, one octet at a time."
   ],
   [
    12.744,
    "Where the mask is 255, the octet passes through unchanged."
   ],
   [
    17.574,
    "Where the mask is zero, the octet becomes zero."
   ],
   [
    20.801,
    "The result is the network address: 192.168.10.0."
   ]
  ]
 },
 "q1": {
  "dur": 2.325,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    0.662,
    "AND an address with its mask."
   ]
  ]
 },
 "prefix": {
  "dur": 30.772,
  "marks": {
   "count": 4.837,
   "slash": 11.618,
   "table": 14.729,
   "last": 16.76
  },
  "cues": [
   [
    0.1,
    "Writing the whole mask is long, so we usually write a prefix length instead."
   ],
   [
    4.837,
    "Count the ones in the mask: 255.255.255.0 has twenty-four."
   ],
   [
    11.618,
    "Write that after a slash: slash twenty-four."
   ],
   [
    14.729,
    "Here are the common masks."
   ],
   [
    16.76,
    "In the last octet, each extra one bit adds the next place value: 128, then 192, 224, 240, 248, and 252, which is slash thirty."
   ]
  ]
 },
 "q2": {
  "dur": 2.508,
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
  "dur": 32.862,
  "marks": {
   "netaddr": 3.526,
   "first": 9.702,
   "last": 13.812,
   "bc": 18.236,
   "usable": 25.422
  },
  "cues": [
   [
    0.1,
    "Inside every network there are three kinds of addresses."
   ],
   [
    3.526,
    "With all host bits set to zero, you get the network address: it names the network itself."
   ],
   [
    9.702,
    "Host bits ending in a single one give the first host address."
   ],
   [
    13.812,
    "Host bits all ones, except the last, give the last host address."
   ],
   [
    18.236,
    "And with all host bits set to one, you get the broadcast address, which reaches every host on the network."
   ],
   [
    25.422,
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
    0.662,
    "Find the special addresses."
   ]
  ]
 },
 "wrap": {
  "dur": 28.003,
  "marks": {
   "w1": 0.913,
   "w2": 7.125,
   "w3": 12.546,
   "w4": 19.188,
   "end": 26.003
  },
  "cues": [
   [
    0.1,
    "To sum up."
   ],
   [
    0.913,
    "An IPv4 address is thirty-two bits: a network portion and a host portion."
   ],
   [
    7.125,
    "The subnet mask marks them: ones for network, zeros for host."
   ],
   [
    12.546,
    "ANDing the address with the mask gives the network address, and the prefix length counts the mask's ones."
   ],
   [
    19.188,
    "Host bits all zeros give the network address; all ones give the broadcast address."
   ],
   [
    26.003,
    "Now try the lesson practice."
   ]
  ]
 },
 "final1": {
  "dur": 2.22,
  "marks": {},
  "cues": [
   [
    0.1,
    "Lesson practice."
   ],
   [
    0.952,
    "Put it all together."
   ]
  ]
 },
 "finish": {
  "dur": 5.381,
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
