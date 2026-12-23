    match_data = "abc def ghi".match(/(?<first>\w+)\s+(?<last>\w+)\s+(\w+)/)

    match_data.inspect.should == '#<MatchData "abc def ghi" first:"abc" last:"def">'
