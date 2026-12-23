     assert_raise(SyntaxError) { eval %q("\uabc") }        # too short
     assert_raise(SyntaxError) { eval %q("\uab") }         # too short
     assert_raise(SyntaxError) { eval %q("\ua") }          # too short
     assert_raise(SyntaxError) { eval %q("\u") }           # too short
     assert_raise(SyntaxError) { eval %q("\u{110000}") }   # too high
     assert_raise(SyntaxError) { eval %q("\u{abcdeff}") }  # too long
     assert_raise(SyntaxError) { eval %q("\ughij") }       # bad hex digits
     assert_raise(SyntaxError) { eval %q("\u{ghij}") }     # bad hex digits

     assert_raise_with_message(SyntaxError, /invalid/) {
       eval %q("\u{123.}")  # bad char
     }

     # assert_raise(SyntaxError) { eval %q("\u{123 456 }")}  # extra space
     # assert_raise(SyntaxError) { eval %q("\u{ 123 456}")}  # extra space
     # assert_raise(SyntaxError) { eval %q("\u{123  456}")}  # extra space

     assert_raise(SyntaxError) { eval %q("\uD800") }       # surrogate block
     assert_raise(SyntaxError) { eval %q("\uDCBA") }       # surrogate block
     assert_raise(SyntaxError) { eval %q("\uDFFF") }       # surrogate block
     assert_raise(SyntaxError) { eval %q("\uD847\uDD9A") } # surrogate pair
