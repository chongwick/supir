    mirror = /^ (?<mirror> (?: (?<first_char>.) \g<mirror> \k<first_char-0> )? ) $/x
    mirror.match("abccba")[0].should == "abccba"
    mirror.match("abccbd").should == nil

    # OTOH, using \\k<first_char> accesses the last value captured in first_char,
    # regardless of the stack level. Therefore, it can't be used to implement
    # the mirror language.
    broken_mirror = /^ (?<mirror> (?: (?<first_char>.) \g<mirror> \k<first_char> )? ) $/x
    broken_mirror.match("abccba").should == nil
    # This matches because the 'c' is captured in first_char and that value is
    # then used for all subsequent back-references, regardless of nesting.
    broken_mirror.match("abcccc")[0].should == "abcccc"
