    "blablabla hello cruel world...!".split("").uniq.each do |str|
      chr = str[0] =~ / / ? str[0] : eval("?#{str[0]}")
      str.byterindex(str).should == str.byterindex(chr)

      0.upto(str.size + 1) do |start|
        str.byterindex(str, start).should == str.byterindex(chr, start)
      end

      (-str.size - 1).upto(-1) do |start|
        str.byterindex(str, start).should == str.byterindex(chr, start)
      end
    end
