      begin
        zero = File.open('/dev/zero')
        offset = 2**33
        zero.seek(offset, File::SEEK_SET)
        pos = zero.pos

        pos.should == offset
      ensure
        zero.close rescue nil
      end
