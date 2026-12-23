      range_exclude = Range.new(nil, 1, true)
      range_include = Range.new(nil, 1, false)

      range_exclude.should_not == range_include
