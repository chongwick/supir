    map = ObjectSpace::WeakKeyMap.new
    key = +"a"
    map[key] = 1

    map.getkey("a").should.equal? key
    map.getkey("a").should_not.frozen?

    key.should == "a" # keep the key alive until here to keep the map entry
