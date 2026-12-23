      range = eval('-> { 1 }', nil, "foo", 100).source_range
      range.start_line.should == 100
