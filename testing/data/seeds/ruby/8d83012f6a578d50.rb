    "blablabla hello cruel world...!".split("").uniq.each do |str|
      chr = str[0]
      str.byteindex(str).should == str.byteindex(chr)

      0.upto(str.size + 1) do |start|
        str.byteindex(str, start).should == str.byteindex(chr, start)
      end

      (-str.size - 1).upto(-1) do |start|
        str.byteindex(str, start).should == str.byteindex(chr, start)
      end
    end
