window.TIMINGS = {
 "intro": {
  "dur": 11.651,
  "marks": {
   "plan": 3.259,
   "parts": 6.637
  },
  "cues": [
   [
    0.1,
    "Module eleven: IPv4 addressing."
   ],
   [
    3.259,
    "This first lesson is about the structure of an address: its network part, its host part, and the mask that tells them apart."
   ]
  ]
 },
 "parts": {
  "dur": 30.328,
  "marks": {
   "addr": 3.665,
   "bits": 13.011,
   "two": 17.004,
   "net": 20.162,
   "host": 24.609,
   "street": 27.546
  },
  "cues": [
   [
    0.1,
    "Every device on an IP network needs an address."
   ],
   [
    3.665,
    "An IPv4 address like 192.168.10.10 is written as four numbers, called octets."
   ],
   [
    13.011,
    "Underneath, it is thirty-two bits: eight bits per octet."
   ],
   [
    17.004,
    "Those bits split into two portions."
   ],
   [
    20.162,
    "The network portion is the same for every device on the same network."
   ],
   [
    24.609,
    "The host portion is unique to each device."
   ],
   [
    27.546,
    "It is like a street name and a house number."
   ]
  ]
 },
 "binary": {
  "dur": 19.722,
  "marks": {
   "cols": 3.769,
   "pick": 12.361,
   "res": 15.964
  },
  "cues": [
   [
    0.1,
    "How does 192 become eight bits?"
   ],
   [
    3.769,
    "Each bit has a place value: 128, sixty-four, thirty-two, sixteen, eight, four, two and one."
   ],
   [
    12.361,
    "192 is 128 plus sixty-four, so its bits are one, one, then six zeros."
   ]
  ]
 },
 "mask": {
  "dur": 22.152,
  "marks": {
   "mask": 4.698,
   "ones": 12.187,
   "zeros": 15.124,
   "compare": 17.527
  },
  "cues": [
   [
    0.1,
    "So where does the network portion end?"
   ],
   [
    2.574,
    "The address alone does not say."
   ],
   [
    4.698,
    "That is the job of the subnet mask, here 255.255.255.0."
   ],
   [
    12.187,
    "A one in the mask marks a network bit, and a zero marks a host bit."
   ],
   [
    17.527,
    "The mask is compared with the address bit by bit, from left to right."
   ]
  ]
 },
 "anding": {
  "dur": 26.645,
  "marks": {
   "rule": 2.492,
   "rule2": 6.614,
   "apply": 9.458,
   "o123": 13.034,
   "o4": 17.783,
   "result": 20.79
  },
  "cues": [
   [
    0.1,
    "That comparison is called anding."
   ],
   [
    2.492,
    "The logical AND gives one only when both bits are one."
   ],
   [
    6.614,
    "Anything with a zero gives zero."
   ],
   [
    9.458,
    "AND the address with the mask, one octet at a time."
   ],
   [
    13.034,
    "Where the mask is 255, the octet passes through unchanged."
   ],
   [
    17.783,
    "Where the mask is zero, the octet becomes zero."
   ],
   [
    20.79,
    "The result is the network address: 192.168.10.0."
   ]
  ]
 },
 "q1": {
  "dur": 2.273,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    0.85,
    "AND an address with its mask."
   ]
  ]
 },
 "prefix": {
  "dur": 28.082,
  "marks": {
   "count": 4.721,
   "slash": 11.188,
   "table": 14.102,
   "last": 15.797
  },
  "cues": [
   [
    0.1,
    "Writing the whole mask is long, so we usually write a prefix length instead."
   ],
   [
    4.721,
    "Count the ones in the mask: 255.255.255.0 has twenty-four."
   ],
   [
    11.188,
    "Write that after a slash: slash twenty-four."
   ],
   [
    14.102,
    "Here are the common masks."
   ],
   [
    15.797,
    "In the last octet, each extra one bit adds the next place value: 128, then 192, 224, 240, 248, and 252, which is slash thirty."
   ]
  ]
 },
 "q2": {
  "dur": 2.273,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    0.805,
    "Match masks and prefixes."
   ]
  ]
 },
 "three": {
  "dur": 33.567,
  "marks": {
   "netaddr": 3.804,
   "first": 9.865,
   "last": 13.998,
   "bc": 18.642,
   "usable": 25.294
  },
  "cues": [
   [
    0.1,
    "Inside every network there are three kinds of addresses."
   ],
   [
    3.804,
    "With all host bits set to zero, you get the network address: it names the network itself."
   ],
   [
    9.865,
    "Host bits ending in a single one give the first host address."
   ],
   [
    13.998,
    "Host bits all ones, except the last, give the last host address."
   ],
   [
    18.642,
    "And with all host bits set to one, you get the broadcast address, which reaches every host on the network."
   ],
   [
    25.294,
    "So a slash twenty-four network has two hundred fifty-six addresses, and two hundred fifty-four of them can be given to hosts."
   ]
  ]
 },
 "q3": {
  "dur": 1.698,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    0.62,
    "Find the special addresses."
   ]
  ]
 },
 "wrap": {
  "dur": 26.41,
  "marks": {
   "w1": 0.697,
   "w2": 6.916,
   "w3": 11.525,
   "w4": 19.025,
   "end": 24.447
  },
  "cues": [
   [
    0.1,
    "To sum up."
   ],
   [
    0.697,
    "An IPv4 address is thirty-two bits: a network portion and a host portion."
   ],
   [
    6.916,
    "The subnet mask marks them: ones for network, zeros for host."
   ],
   [
    11.525,
    "ANDing the address with the mask gives the network address, and the prefix length counts the mask's ones."
   ],
   [
    19.025,
    "Host bits all zeros give the network address; all ones give the broadcast address."
   ],
   [
    24.447,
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
    1.297,
    "Put it all together."
   ]
  ]
 },
 "finish": {
  "dur": 4.833,
  "marks": {},
  "cues": [
   [
    0.1,
    "Well done."
   ],
   [
    0.83,
    "Next: unicast, broadcast and multicast, and the types of addresses."
   ]
  ]
 }
};
