      range = eval('-> { 1 }', nil, "/foo").source_range
      range.path.should == "/foo"
      range.absolute_path.should == nil
