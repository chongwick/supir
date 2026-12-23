    locations = [:non_empty].map { caller_locations }[0]

    locations.each do |location|
      line_number = location.to_s[/:(\d+):/, 1]
      location.lineno.should == Integer(line_number)
    end
