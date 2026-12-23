      ({ a: 0, b: 1 } in { a:, b: }).should == true
      ({ a: 0, b: 1 } in { a:, b:, c: }).should == false
