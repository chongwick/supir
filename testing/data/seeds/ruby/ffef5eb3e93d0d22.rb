    Time.at(100, 100).should_not.eql?("100")
    Time.at(100, 100).should_not.eql?(100)
    Time.at(100, 100).should_not.eql?(100.1)
