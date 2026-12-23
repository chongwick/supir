        "hello".encode(Encoding::UTF_16LE).tr!(
          "e".encode(Encoding::UTF_16LE) => "EH! ".encode(Encoding::UTF_16LE),
          "o".encode(Encoding::UTF_16LE) => "OH!".encode(Encoding::UTF_16LE),
          "l".encode(Encoding::UTF_16LE) => "".encode(Encoding::UTF_16LE),
        ).should == "hEH! OH!".encode(Encoding::UTF_16LE)

        "h€llø".encode(Encoding::UTF_16LE).tr!(
          "€".encode(Encoding::UTF_16LE) => "e".encode(Encoding::UTF_16LE),
          "ø".encode(Encoding::UTF_16LE) => "o".encode(Encoding::UTF_16LE),
        ).should == "hello".encode(Encoding::UTF_16LE)
