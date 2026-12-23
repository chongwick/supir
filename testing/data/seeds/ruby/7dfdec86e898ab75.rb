    ["blablabla", "hello cruel world...!"].each do |str|
      ["", "b", "bla", "lab", "o c", "d."].each do |needle|
        regexp = Regexp.new(Regexp.escape(needle))
        str.byteindex(regexp).should == str.byteindex(needle)

        0.upto(str.size + 1) do |start|
          str.byteindex(regexp, start).should == str.byteindex(needle, start)
        end

        (-str.size - 1).upto(-1) do |start|
          str.byteindex(regexp, start).should == str.byteindex(needle, start)
        end
      end
    end
