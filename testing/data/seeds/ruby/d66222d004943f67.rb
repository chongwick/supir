      range_exclude = Range.new(1, nil, true)
      range_include = Range.new(1, nil, false)

      range_exclude.should_not == range_include
