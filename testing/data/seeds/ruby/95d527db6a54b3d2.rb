    digits_regexp = /\d+/
    case "foo43"
    when /oo(#{digits_regexp})/
      $~.should.is_a?(MatchData)
      $1.should == "43"
    else
      flunk
    end
    $~.should.is_a?(MatchData)
    $1.should == "43"
