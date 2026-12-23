      range = proc { 1 }.source_range

      range.inspect.should == "#<Ruby::SourceRange #{range.absolute_path}:(#{range.start_line},#{range.start_column})-(#{range.end_line},#{range.end_column})>"
