    case "foo42"
    when /oo(\d+)/
      $~.should.is_a?(MatchData)
      $1.should == "42"
    else
      flunk
    end
    $~.should.is_a?(MatchData)
    $1.should == "42"
