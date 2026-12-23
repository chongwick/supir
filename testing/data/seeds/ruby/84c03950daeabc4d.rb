    digits = '\d+'
    case "foo44"
    when /oo(#{digits})/
      $~.should.is_a?(MatchData)
      $1.should == "44"
    else
      flunk
    end
    $~.should.is_a?(MatchData)
    $1.should == "44"
