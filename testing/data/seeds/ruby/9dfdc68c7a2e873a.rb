    ["blablabla", "hello cruel world...!"].each do |str|
      ["", "b", "bla", "lab", "o c", "d."].each do |needle|
        regexp = Regexp.new(Regexp.escape(needle))
        str.byterindex(regexp).should == str.byterindex(needle)

        0.upto(str.size + 1) do |start|
          str.byterindex(regexp, start).should == str.byterindex(needle, start)
        end

        (-str.size - 1).upto(-1) do |start|
          str.byterindex(regexp, start).should == str.byterindex(needle, start)
        end
      end
    end
