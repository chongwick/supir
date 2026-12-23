    str = "hello"

    matches = []
    offsets = []

    str.scan(/([aeiou])/) do
      md = $~
      md.string.should == str
      matches << md.to_a
      offsets << md.offset(0)
      str
    end

    matches.should == [["e", "e"], ["o", "o"]]
    offsets.should == [[1, 2], [4, 5]]

    matches = []
    offsets = []

    str.scan("l") do
      md = $~
      md.string.should == str
      matches << md.to_a
      offsets << md.offset(0)
      str
    end

    matches.should == [["l"], ["l"]]
    offsets.should == [[2, 3], [3, 4]]
