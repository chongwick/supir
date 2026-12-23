    "helloYOU.".byteindex(/\GYOU/, 5).should == 5
    "helloYOU.".byteindex(/\GYOU/).should == nil

    re = /\G.+YOU/
    # The # marks where \G will match.
    [
      ["#hi!YOUall.", 0],
      ["h#i!YOUall.", 1],
      ["hi#!YOUall.", 2],
      ["hi!#YOUall.", nil]
    ].each do |spec|

      start = spec[0].byteindex("#")
      str = spec[0].delete("#")

      str.byteindex(re, start).should == spec[1]
    end
