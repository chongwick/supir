    /\X/.match("\u{1F98A}").to_a.should == ["🦊"]

    # skin tone modifier
    /\X/.match("\u{1F918}\u{1F3FD}").to_a.should == ["🤘🏽"]

    # emoji joined with ZWJ
    /\X/.match("\u{1F3F3}\u{FE0F}\u{200D}\u{1F308}").to_a.should == ["🏳️‍🌈"]
    /\X/.match("\u{1F469}\u{200D}\u{1F469}\u{200D}\u{1F467}\u{200D}\u{1F466}").to_a.should == ["👩‍👩‍👧‍👦"]

    # without the ZWJ
    /\X+/.match("\u{1F3F3}\u{FE0F}\u{1F308}").to_a.should == ["🏳️🌈"]
    /\X+/.match("\u{1F469}\u{1F469}\u{1F467}\u{1F466}").to_a.should == ["👩👩👧👦"]

    # both of the ZWJ combined
    /\X+/.match("\u{1F3F3}\u{FE0F}\u{200D}\u{1F308}\u{1F469}\u{200D}\u{1F469}\u{200D}\u{1F467}\u{200D}\u{1F466}")
      .to_a.should == ["🏳️‍🌈👩‍👩‍👧‍👦"]
