    IO.pipe(Encoding::UTF_8) do |r, w|
      w.external_encoding.should == nil
    end
