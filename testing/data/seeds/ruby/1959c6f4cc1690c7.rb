    source = Encoding::UTF_8
    destination = Encoding::UTF_16LE

    output = "#<Encoding::Converter: #{source.name} to #{destination.name}>"

    x = Encoding::Converter.new(source, destination)
    x.inspect.should == output
