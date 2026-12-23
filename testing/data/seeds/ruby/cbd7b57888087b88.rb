    hash = { 'key' => 'value' }

    clone = hash.clone

    clone.should == hash
    clone.should_not.equal? hash
