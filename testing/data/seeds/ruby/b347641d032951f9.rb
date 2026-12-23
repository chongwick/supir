    str = "blablabla"

    ["bl", "bla", "blab", "la", "lab", "ab", ""].each do |needle|
      (-str.length .. -1).each do |offset|
        str.byteindex(needle, offset).should ==
        str.byteindex(needle, offset + str.length)
      end
    end
