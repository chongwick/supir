        "ello".rstrip("aeiou", "^o").should == "ello"
        "hello".rstrip("^h").should == "h"
