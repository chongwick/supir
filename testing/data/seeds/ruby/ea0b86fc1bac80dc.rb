    marshal_data = +'\xff\xff'
    marshal_data[0] = (Marshal::MAJOR_VERSION).chr
    marshal_data[1] = (Marshal::MINOR_VERSION + 1).chr

    -> { Marshal.load(marshal_data) }.should.raise(TypeError)

    marshal_data = +'\xff\xff'
    marshal_data[0] = (Marshal::MAJOR_VERSION - 1).chr
    marshal_data[1] = (Marshal::MINOR_VERSION).chr

    -> { Marshal.load(marshal_data) }.should.raise(TypeError)
