        File.open(__FILE__, 'r') do |f|
          buffer = +''
          # FIONREAD in /usr/include/asm-generic/ioctls.h
          f.ioctl 0x541B, buffer
          buffer.unpack('I').first.should.is_a?(Integer)
        end
