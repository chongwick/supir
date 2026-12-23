    original = (1..3)
    copy = original.clone
    copy.begin.should == 1
    copy.end.should == 3
    copy.should_not.exclude_end?
    copy.should_not.equal? original

    original = ("a"..."z")
    copy = original.clone
    copy.begin.should == "a"
    copy.end.should == "z"
    copy.should.exclude_end?
    copy.should_not.equal? original
