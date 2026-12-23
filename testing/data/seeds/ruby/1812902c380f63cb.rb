    input = "a\xE2"
    input.scrub!('.'.freeze)
    input.should == 'a.'
