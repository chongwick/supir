    str = "blablabla"

    ["bl", "bla", "blab", "la", "lab", "ab", ""].each do |needle|
      (-str.length .. -1).each do |offset|
        str.byterindex(needle, offset).should ==
        str.byterindex(needle, offset + str.length)
      end
    end
