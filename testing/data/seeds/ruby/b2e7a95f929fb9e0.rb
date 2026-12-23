      range = eval('proc { 1 }', nil, "foo", 100).source_range

      range.absolute_path.should == nil
      range.inspect.should == "#<Ruby::SourceRange foo:(#{range.start_line},#{range.start_column})-(#{range.end_line},#{range.end_column})>"
