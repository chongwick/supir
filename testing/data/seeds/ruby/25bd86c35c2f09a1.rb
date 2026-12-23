    locations = [:non_empty].map { caller_locations }[0]

    locations.each do |location|
      filename = location.to_s[/^(.+):\d+:/, 1]
      path = location.path

      path.should == filename
    end
