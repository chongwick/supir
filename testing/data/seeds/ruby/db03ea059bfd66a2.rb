    from = 1
    to = 2
    # These are flip-flop, not Range instances
    (from..to ? 3 : 4).should == 3
    (from...to ? 3 : 4).should == 3
